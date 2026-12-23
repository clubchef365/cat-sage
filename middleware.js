/**
 * Cat Sage — Vercel Routing Middleware: server-side SEO / Open Graph meta injection.
 *
 * Why: KakaoTalk / Instagram / Threads / X / Discord share bots never run JavaScript,
 * so `og:title` / `og:description` / `og:image` have to be in the raw HTML response.
 *
 * Scope: runs ONLY for `/` and `/index.html` (see `config.matcher`).
 *        `/admin`, `/assets/*` and every other static file pass straight through.
 *
 * Flow:
 *   1. In parallel:
 *      - fetch the static HTML from this deployment (a private query param marks the
 *        sub-request so it passes straight through to the static file — no recursion),
 *      - read the live SEO row from Supabase `catsage_settings` (public anon key, 1.5s timeout).
 *   2. Rewrite <title>, meta description / keywords, og:* and twitter:* (HTML-escaped).
 *   3. Return the patched HTML with a short CDN cache (`s-maxage=60`).
 *   4. ANY error / timeout / non-200 → original HTML untouched (or plain pass-through).
 *      The site can never break because of this middleware.
 */

export const config = {
  matcher: ['/', '/index.html'],
};

const SB_URL = 'https://mfhmkhgnzpmahyinwpmy.supabase.co';
const SB_KEY = 'sb_publishable_hm4i_PeBQcEnNPBovcZYeA_AvI4xVm-';
const SETTINGS_URL =
  SB_URL +
  '/rest/v1/catsage_settings?id=eq.main&select=seo_title,seo_description,seo_keywords,og_title,og_description,og_image_url';

const DEFAULT_OG_IMAGE_PATH = '/assets/og-default.jpg';
const RAW_PARAM = '__catsage_seo_raw';
const RAW_HEADER = 'x-catsage-seo-raw';
const SETTINGS_TIMEOUT_MS = 1500;

const DEFAULTS = {
  seo_title: 'Cat Sage — Daily K-Saju & Zodiac Cat Oracle',
  seo_description:
    'Free daily Korean Four Pillars (K-Saju) & Zodiac readings by two mystical Korean fortune-telling cats. No signup needed.',
  seo_keywords: 'K-Saju, Korean astrology, daily horoscope, Four Pillars, tarot cat, free fortune',
  og_title: 'Cat Sage — Your stars, with claws.',
  og_description: 'Two Korean fortune-telling cats read your day for free. 5-second K-Saju + Daily Zodiac.',
  og_image_url: '',
};

/* ------------------------------------------------------------------ helpers */

function passThrough() {
  // Same signal NextResponse.next() / @vercel/functions next() send: continue to the static origin.
  return new Response(null, { headers: { 'x-middleware-next': '1' } });
}

function escapeHtml(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanText(value, max) {
  if (value == null) return '';
  return String(value)
    .replace(/[\u0000-\u001f]+/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, max);
}

function safeImageUrl(value) {
  if (typeof value !== 'string') return '';
  const u = value.trim();
  if (!u || u.length > 2000) return '';
  try {
    const p = new URL(u);
    if (p.protocol !== 'https:' && p.protocol !== 'http:') return '';
    return p.href;
  } catch (e) {
    return /^https?:\/\/[^\s]+$/i.test(u) ? u : '';
  }
}

function escapeRegExp(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function insertInHead(html, tag) {
  const i = html.search(/<\/head\s*>/i);
  if (i === -1) return html;
  return html.slice(0, i) + tag + '\n' + html.slice(i);
}

function replaceMeta(html, attr, key, value) {
  const tag = '<meta ' + attr + '="' + key + '" content="' + escapeHtml(value) + '">';
  const re = new RegExp(
    '<meta\\b[^>]*?\\b' + attr + '\\s*=\\s*(?:"' + escapeRegExp(key) + '"|\'' + escapeRegExp(key) + '\')[^>]*>',
    'i'
  );
  if (re.test(html)) return html.replace(re, () => tag);
  return insertInHead(html, tag);
}

function resolveSeo(row, origin) {
  const r = row && typeof row === 'object' ? row : {};
  let ogImage = safeImageUrl(r.og_image_url);
  if (!ogImage) {
    try {
      ogImage = new URL(DEFAULT_OG_IMAGE_PATH, origin).toString();
    } catch (e) {
      ogImage = 'https://cat-sage-tau.vercel.app' + DEFAULT_OG_IMAGE_PATH;
    }
  }
  return {
    seo_title: cleanText(r.seo_title, 120) || DEFAULTS.seo_title,
    seo_description: cleanText(r.seo_description, 320) || DEFAULTS.seo_description,
    seo_keywords: cleanText(r.seo_keywords, 300) || DEFAULTS.seo_keywords,
    og_title: cleanText(r.og_title, 120) || DEFAULTS.og_title,
    og_description: cleanText(r.og_description, 300) || DEFAULTS.og_description,
    og_image: ogImage,
  };
}

function patchHtml(html, seo) {
  let out = html;
  if (/<title>[\s\S]*?<\/title>/i.test(out)) {
    out = out.replace(/<title>[\s\S]*?<\/title>/i, () => '<title>' + escapeHtml(seo.seo_title) + '</title>');
  } else {
    out = insertInHead(out, '<title>' + escapeHtml(seo.seo_title) + '</title>');
  }
  out = replaceMeta(out, 'name', 'description', seo.seo_description);
  out = replaceMeta(out, 'name', 'keywords', seo.seo_keywords);
  out = replaceMeta(out, 'property', 'og:title', seo.og_title);
  out = replaceMeta(out, 'property', 'og:description', seo.og_description);
  out = replaceMeta(out, 'property', 'og:image', seo.og_image);
  out = replaceMeta(out, 'name', 'twitter:card', 'summary_large_image');
  out = replaceMeta(out, 'name', 'twitter:title', seo.og_title);
  out = replaceMeta(out, 'name', 'twitter:description', seo.og_description);
  out = replaceMeta(out, 'name', 'twitter:image', seo.og_image);
  return out;
}

function htmlResponse(html, mode) {
  return new Response(html, {
    status: 200,
    headers: {
      'content-type': 'text/html; charset=utf-8',
      'cache-control': 'public, max-age=0, s-maxage=60, stale-while-revalidate=300',
      'x-content-type-options': 'nosniff',
      'x-frame-options': 'SAMEORIGIN',
      'referrer-policy': 'strict-origin-when-cross-origin',
      'permissions-policy': 'camera=(), microphone=(), geolocation=()',
      'strict-transport-security': 'max-age=63072000; includeSubDomains; preload',
      'x-catsage-seo': mode,
    },
  });
}

/* ------------------------------------------------------------------ fetches */

async function getSeoRow() {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), SETTINGS_TIMEOUT_MS);
  try {
    const res = await fetch(SETTINGS_URL, {
      headers: {
        apikey: SB_KEY,
        Authorization: 'Bearer ' + SB_KEY,
        Accept: 'application/json',
      },
      signal: ctrl.signal,
      cache: 'no-store',
    });
    if (!res || !res.ok) return null;
    const rows = await res.json();
    return Array.isArray(rows) && rows[0] ? rows[0] : null;
  } catch (e) {
    return null;
  } finally {
    clearTimeout(timer);
  }
}

async function getOriginHtml(url) {
  const rawUrl = new URL(url.origin + url.pathname);
  rawUrl.searchParams.set(RAW_PARAM, '1');
  const res = await fetch(rawUrl.toString(), {
    method: 'GET',
    headers: {
      accept: 'text/html',
      [RAW_HEADER]: '1',
    },
    redirect: 'manual',
    cache: 'no-store',
  });
  if (!res || !res.ok) return null;
  const ct = res.headers.get('content-type') || '';
  if (ct && !/text\/html/i.test(ct)) return null;
  const html = await res.text();
  return html && html.length > 100 ? html : null;
}

/* ------------------------------------------------------------------ handler */

export default async function middleware(request) {
  try {
    const url = new URL(request.url);

    // 1. Internal origin sub-request or any path outside the matcher → continue to the static file.
    if (url.searchParams.has(RAW_PARAM) || request.headers.get(RAW_HEADER) === '1') return passThrough();
    if (request.method !== 'GET') return passThrough();
    const path = url.pathname;
    if (path !== '/' && path !== '/index.html') return passThrough();

    // 2. Origin HTML + live SEO settings in parallel (each failure-tolerant).
    const [originHtml, row] = await Promise.all([
      getOriginHtml(url).catch(() => null),
      getSeoRow().catch(() => null),
    ]);

    // 3. Could not obtain the HTML → let Vercel serve the static file directly.
    if (!originHtml) return passThrough();

    // 4. Patch the head tags; any error → original HTML untouched.
    try {
      const seo = resolveSeo(row, url.origin);
      const patched = patchHtml(originHtml, seo);
      return htmlResponse(patched, row ? 'injected' : 'defaults');
    } catch (e) {
      return htmlResponse(originHtml, 'fallback');
    }
  } catch (e) {
    return passThrough();
  }
}
