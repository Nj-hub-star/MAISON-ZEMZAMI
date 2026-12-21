import fs from 'node:fs';
import http from 'node:http';
import path from 'node:path';
import zlib from 'node:zlib';
import { describe, expect, it } from 'vitest';
import { createStaticServer } from '../../server.js';
import { ZEMZAMI_CATALOG_PRODUCTS } from '../../src/data/catalogProducts';
import { SITE_URL } from '../../src/utils/seo';

const ROOT = process.cwd();
const PUBLIC_DIR = path.join(ROOT, 'public');
const DIST_DIR = path.join(ROOT, 'dist');

// Decode top-left pixel alpha from an RGBA PNG to prove ZERO white-square background!
function getPngTopLeftAlpha(pngPath) {
  const buf = fs.readFileSync(pngPath);
  expect(buf.subarray(0, 8)).toEqual(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]));
  const colorType = buf[25]; // 6 = RGBA
  expect(colorType).toBe(6);

  const idatChunks = [];
  let offset = 8;
  while (offset < buf.length) {
    const len = buf.readUInt32BE(offset);
    const type = buf.subarray(offset + 4, offset + 8).toString('ascii');
    if (type === 'IDAT') {
      idatChunks.push(buf.subarray(offset + 8, offset + 8 + len));
    }
    offset += 12 + len;
    if (type === 'IEND') break;
  }
  const raw = zlib.inflateSync(Buffer.concat(idatChunks));
  // Byte 0 is scanline filter type (0), bytes 1..4 are first pixel R,G,B,A
  return raw[4];
}

function extractJsonLd(html) {
  const match = html.match(/<script\s+type="application\/ld\+json">([\s\S]*?)<\/script>/i);
  expect(match, 'Expected JSON-LD script block').toBeTruthy();
  return JSON.parse(match[1]);
}

describe('Final Production Verification — Favicons, Brand Cleanliness, SEO & Pre-Rendered Build', () => {
  it('has complete transparent HD favicon suite (zero white square background)', () => {
    const required = [
      'favicon.ico',
      'favicon-32x32.png',
      'favicon-48x48.png',
      'favicon.png',
      'favicon-512x512.png',
      'apple-touch-icon.png'
    ];
    for (const file of required) {
      const p = path.join(PUBLIC_DIR, file);
      expect(fs.existsSync(p), `Missing favicon ${file}`).toBe(true);
      expect(fs.statSync(p).size).toBeGreaterThan(1000);
    }

    // Confirm transparent corners (alpha === 0) on browser tab favicons
    expect(getPngTopLeftAlpha(path.join(PUBLIC_DIR, 'favicon.png'))).toBe(0);
    expect(getPngTopLeftAlpha(path.join(PUBLIC_DIR, 'favicon-32x32.png'))).toBe(0);
    expect(getPngTopLeftAlpha(path.join(PUBLIC_DIR, 'favicon-48x48.png'))).toBe(0);
  });

  it('has zero "Maison ZEMZAMI" brand regressions across index, manifest, sitemap, catalogue, and llms.txt', () => {
    const files = [
      path.join(ROOT, 'index.html'),
      path.join(PUBLIC_DIR, 'manifest.webmanifest'),
      path.join(PUBLIC_DIR, 'sitemap.xml'),
      path.join(PUBLIC_DIR, 'catalogue.html'),
      path.join(PUBLIC_DIR, 'llms.txt'),
      path.join(PUBLIC_DIR, 'robots.txt')
    ];

    for (const file of files) {
      const text = fs.readFileSync(file, 'utf8');
      expect(text, `Found old "Maison ZEMZAMI" branding in ${file}`).not.toMatch(/maison\s+zemzami/i);
    }
  });

  it('ships complete sitemap.xml, robots.txt, and llms.txt covering all 9 ZEMZAMI products', () => {
    const sitemap = fs.readFileSync(path.join(PUBLIC_DIR, 'sitemap.xml'), 'utf8');
    const robots = fs.readFileSync(path.join(PUBLIC_DIR, 'robots.txt'), 'utf8');
    const llms = fs.readFileSync(path.join(PUBLIC_DIR, 'llms.txt'), 'utf8');

    expect(robots).toContain(`Sitemap: ${SITE_URL}/sitemap.xml`);
    expect(sitemap).toContain(`<loc>${SITE_URL}/</loc>`);
    expect(sitemap).toContain(`<loc>${SITE_URL}/catalogue.html</loc>`);

    for (const p of ZEMZAMI_CATALOG_PRODUCTS) {
      const prodUrl = `${SITE_URL}/produit/${p.id}`;
      expect(sitemap).toContain(`<loc>${prodUrl}</loc>`);
      expect(llms).toContain(prodUrl);
      expect(llms).toContain(p.arabic);
    }
  });

  it('produces valid production dist/index.html and 9 pre-rendered static dist/produit/<id>.html SEO pages', () => {
    const homeHtmlPath = path.join(DIST_DIR, 'index.html');
    expect(fs.existsSync(homeHtmlPath)).toBe(true);
    const homeHtml = fs.readFileSync(homeHtmlPath, 'utf8');
    expect(homeHtml).toContain('<title>ZEMZAMI — Miel Pur &amp; Naturel du Maroc depuis 1960 | عسل الزمزامي</title>');
    expect(homeHtml).toContain(`rel="canonical" href="${SITE_URL}/"`);

    const homeLd = extractJsonLd(homeHtml);
    const graphTypes = homeLd['@graph'].map((n) => n['@type']);
    expect(graphTypes).toEqual(
      expect.arrayContaining(['Organization', 'Brand', 'WebSite', 'BreadcrumbList', 'ItemList', 'FAQPage'])
    );

    for (const p of ZEMZAMI_CATALOG_PRODUCTS) {
      const pagePath = path.join(DIST_DIR, 'produit', `${p.id}.html`);
      expect(fs.existsSync(pagePath), `Missing pre-rendered page dist/produit/${p.id}.html`).toBe(true);

      const html = fs.readFileSync(pagePath, 'utf8');
      const expectedCanonical = `${SITE_URL}/produit/${p.id}`;
      expect(html).toContain(`<link rel="canonical" href="${expectedCanonical}" />`);
      expect(html).toContain(`property="og:url" content="${expectedCanonical}"`);
      expect(html).toContain(`property="og:type" content="product"`);
      expect(html).toContain(p.name);
      expect(html).toContain(p.arabic);
      expect(html).not.toMatch(/maison\s+zemzami/i);

      const ld = extractJsonLd(html);
      const productNode = ld['@graph'].find((n) => n['@type'] === 'Product');
      expect(productNode).toBeTruthy();
      expect(productNode.url).toBe(expectedCanonical);
      // Non-ecommerce brand showcase best practice: no fake price:0 offers
      expect(productNode.offers).toBeUndefined();
      expect(productNode.sku).toBe(`ZEM-${p.id.toUpperCase()}`);
    }
  });

  it('serves live HTTP production responses with pre-rendered SEO HTML, security headers, and blocked traversal', async () => {
    const server = createStaticServer(DIST_DIR);
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();

    const requestRaw = (method, reqPath) =>
      new Promise((resolve, reject) => {
        const req = http.request({ hostname: '127.0.0.1', port, path: reqPath, method }, (res) => {
          const chunks = [];
          res.on('data', (c) => chunks.push(c));
          res.on('end', () =>
            resolve({
              status: res.statusCode,
              headers: res.headers,
              body: Buffer.concat(chunks).toString('utf8')
            })
          );
        });
        req.on('error', reject);
        req.end();
      });

    try {
      const home = await requestRaw('GET', '/');
      expect(home.status).toBe(200);
      expect(home.headers['x-content-type-options']).toBe('nosniff');
      expect(home.headers['x-frame-options']).toBe('SAMEORIGIN');
      expect(home.body).toContain('ZEMZAMI');

      const thym = await requestRaw('GET', '/produit/thym');
      expect(thym.status).toBe(200);
      expect(thym.body).toContain('Miel de Thym');
      expect(thym.body).toContain(`rel="canonical" href="${SITE_URL}/produit/thym"`);

      const favicon = await requestRaw('GET', '/favicon.png');
      expect(favicon.status).toBe(200);
      expect(favicon.headers['content-type']).toBe('image/png');

      const traversal = await requestRaw('GET', '/%2e%2e/%2e%2e/package.json');
      expect(traversal.status).toBe(400);

      const postBlocked = await requestRaw('POST', '/');
      expect(postBlocked.status).toBe(405);
    } finally {
      await new Promise((resolve) => server.close(resolve));
    }
  });
});
