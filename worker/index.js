/**
 * Oryvex CRX Proxy — Protected Cloudflare Worker Relay
 * Exclusive backend for Oryvex CRX Viewer (https://ternuxpj.github.io/OryvexCRX/)
 * Requires a matching 32-character `LICENSE` secret via `X-Oryvex-License` header.
 */

const ALLOWED_HOSTS = new Set([
  'clients2.google.com',
  'clients2.googleusercontent.com',
  'chromewebstore.google.com',
  'chrome.google.com',
  'addons.mozilla.org',
  'edge.microsoft.com',
  'addons.opera.com',
  'addons-extensions.operacdn.com',
  'github.com',
  'raw.githubusercontent.com',
  'objects.githubusercontent.com',
  'codeload.github.com',
]);

const ALLOWED_ORIGINS = [
  'https://ternuxpj.github.io',
  'http://localhost',
  'http://127.0.0.1',
];

function isAllowedOrigin(origin) {
  if (!origin) return false;
  const o = origin.toLowerCase();
  if (o.startsWith('chrome-extension://') || o.startsWith('moz-extension://')) return true;
  return ALLOWED_ORIGINS.some((prefix) => o === prefix || o.startsWith(prefix + ':'));
}

function corsHeaders(request, extra = {}) {
  const origin = request.headers.get('Origin') || '';
  const allowOrigin = isAllowedOrigin(origin) ? origin : 'https://ternuxpj.github.io';
  return {
    'Access-Control-Allow-Origin': allowOrigin,
    'Access-Control-Allow-Methods': 'GET, HEAD, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type, Range, X-Oryvex-License',
    'Access-Control-Expose-Headers': 'Content-Length, Content-Type, Content-Disposition',
    'Vary': 'Origin',
    ...extra,
  };
}

function timingSafeEqual(a, b) {
  if (typeof a !== 'string' || typeof b !== 'string') return false;
  if (a.length !== b.length || a.length === 0) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) {
    diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return diff === 0;
}

function renderBrandedHtml(statusTitle, statusBadge, message, badgeColor = '#378eff') {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Oryvex CRX · Protected Edge Relay</title>
<style>
  :root { color-scheme: dark; }
  * { box-sizing: border-box; }
  body {
    margin: 0; min-height: 100vh; display: grid; place-items: center; padding: 24px;
    background: #04060a; color: #f4f5f8;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif;
    -webkit-font-smoothing: antialiased;
  }
  .card {
    width: 100%; max-width: 520px; padding: 32px; border-radius: 20px;
    background: #0b0d13; border: 1px solid #20232a;
    box-shadow: inset 0 1px 0 rgba(255,255,255,.07), 0 26px 50px -24px rgba(0,0,0,.9);
    text-align: center;
  }
  .badge {
    display: inline-flex; align-items: center; gap: 8px; height: 28px; padding: 0 12px;
    border-radius: 999px; background: #12151c; border: 1px solid #20232a;
    font-size: 12px; font-weight: 600; color: #abaeb6; margin-bottom: 18px;
  }
  .dot { width: 8px; height: 8px; border-radius: 50%; background: ${badgeColor}; }
  h1 { margin: 0 0 10px; font-size: 26px; font-weight: 600; letter-spacing: -.03em; }
  h1 span { color: #378eff; }
  p { margin: 0 auto 22px; color: #abaeb6; font-size: 14.5px; line-height: 1.6; max-width: 42ch; }
  .btn {
    display: inline-flex; align-items: center; justify-content: center;
    height: 40px; padding: 0 20px; border-radius: 999px; text-decoration: none;
    background: #378eff; color: #fff; font-weight: 600; font-size: 13.5px;
  }
  .btn:hover { background: #4ca1ff; }
  .foot { margin-top: 22px; padding-top: 16px; border-top: 1px solid #20232a; font-size: 12px; color: #777a83; }
</style>
</head>
<body>
  <main class="card">
    <div class="badge"><span class="dot"></span>${statusBadge}</div>
    <h1>Oryvex <span>CRX</span> Edge Relay</h1>
    <p><strong>${statusTitle}</strong><br>${message}</p>
    <a class="btn" href="https://ternuxpj.github.io/OryvexCRX/">Open Oryvex CRX Viewer</a>
    <div class="foot">Official Private Proxy · Created by Muvixo · License-Protected</div>
  </main>
</body>
</html>`;
}

export default {
  async fetch(request, env) {
    if (request.method === 'OPTIONS') {
      return new Response(null, { status: 204, headers: corsHeaders(request) });
    }

    const reqUrl = new URL(request.url);
    const target = reqUrl.searchParams.get('url');

    if (reqUrl.pathname === '/health') {
      return new Response(
        JSON.stringify({
          ok: true,
          service: 'oryvex-crx-proxy',
          owner: 'Oryvex CRX by Muvixo',
          license_configured: Boolean(env && env.LICENSE && String(env.LICENSE).trim().length >= 32),
        }),
        { status: 200, headers: corsHeaders(request, { 'Content-Type': 'application/json; charset=utf-8' }) }
      );
    }

    // Root visit without ?url= -> Branded Oryvex CRX HTML page
    if (!target) {
      return new Response(
        renderBrandedHtml(
          'This endpoint belongs exclusively to Oryvex CRX Viewer.',
          'Protected Relay · Active',
          'Direct proxy usage is restricted. Requests without a valid 32-character Oryvex CRX license key and authorized origin are automatically rejected.',
          '#51c672'
        ),
        { status: 200, headers: { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store' } }
      );
    }

    // Enforce 32-character LICENSE secret
    const expectedLicense = env && env.LICENSE ? String(env.LICENSE).trim() : '';
    const providedLicense = (request.headers.get('X-Oryvex-License') || '').trim();
    const origin = request.headers.get('Origin') || '';

    if (!expectedLicense || expectedLicense.length < 32) {
      return new Response(
        JSON.stringify({ ok: false, error: 'Relay license secret is not configured on Worker.' }),
        { status: 503, headers: corsHeaders(request, { 'Content-Type': 'application/json' }) }
      );
    }

    if (!timingSafeEqual(providedLicense, expectedLicense) || (origin && !isAllowedOrigin(origin))) {
      const wantsHtml = (request.headers.get('Accept') || '').includes('text/html');
      if (wantsHtml) {
        return new Response(
          renderBrandedHtml(
            'Unauthorized Proxy Request (403).',
            'Access Denied · License Required',
            'This relay belongs exclusively to Oryvex CRX Viewer. A valid 32-character X-Oryvex-License header is required.',
            '#f85452'
          ),
          { status: 403, headers: { 'Content-Type': 'text/html; charset=utf-8' } }
        );
      }
      return new Response(
        JSON.stringify({ ok: false, error: 'Forbidden: Valid Oryvex CRX LICENSE required.' }),
        { status: 403, headers: corsHeaders(request, { 'Content-Type': 'application/json' }) }
      );
    }

    let parsed;
    try {
      parsed = new URL(target);
    } catch {
      return new Response(JSON.stringify({ ok: false, error: 'Invalid target URL' }), {
        status: 400,
        headers: corsHeaders(request, { 'Content-Type': 'application/json' }),
      });
    }

    if (parsed.protocol !== 'https:' && parsed.protocol !== 'http:') {
      return new Response(JSON.stringify({ ok: false, error: 'Unsupported protocol' }), {
        status: 400,
        headers: corsHeaders(request, { 'Content-Type': 'application/json' }),
      });
    }

    const host = parsed.hostname.toLowerCase();
    const allowed =
      ALLOWED_HOSTS.has(host) ||
      host.endsWith('.googleusercontent.com') ||
      host.endsWith('.mozilla.org') ||
      host.endsWith('.mozilla.net');

    if (!allowed) {
      return new Response(JSON.stringify({ ok: false, error: 'Host not allowlisted: ' + host }), {
        status: 403,
        headers: corsHeaders(request, { 'Content-Type': 'application/json' }),
      });
    }

    if (host === 'clients2.google.com' && parsed.pathname.includes('/service/update2/crx')) {
      if (parsed.searchParams.get('prod') === 'chromecrx') {
        parsed.searchParams.set('prod', 'chromiumcrx');
      }
    }

    try {
      const upstream = await fetch(parsed.toString(), {
        method: request.method === 'HEAD' ? 'HEAD' : 'GET',
        redirect: 'follow',
        headers: {
          'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.36',
          'Accept': '*/*',
        },
      });

      const outHeaders = corsHeaders(request, {
        'Content-Type': upstream.headers.get('Content-Type') || 'application/octet-stream',
        'Cache-Control': 'public, max-age=300',
      });
      const len = upstream.headers.get('Content-Length');
      if (len) outHeaders['Content-Length'] = len;
      const disp = upstream.headers.get('Content-Disposition');
      if (disp) outHeaders['Content-Disposition'] = disp;

      return new Response(upstream.body, {
        status: upstream.status,
        statusText: upstream.statusText,
        headers: outHeaders,
      });
    } catch (err) {
      return new Response(JSON.stringify({ ok: false, error: String(err) }), {
        status: 502,
        headers: corsHeaders(request, { 'Content-Type': 'application/json' }),
      });
    }
  },
};
