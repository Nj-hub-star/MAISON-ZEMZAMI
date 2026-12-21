import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import { ZEMZAMI_CATALOG_PRODUCTS } from '../../src/data/catalogProducts';
import {
  BRAND_NAME,
  DEFAULT_DESCRIPTION,
  DEFAULT_TITLE,
  SITE_URL,
  getProductCanonicalUrl,
  getProductIdFromPath,
  getProductSeo,
  getProductSocialImage,
  resolveProductId
} from '../../src/utils/seo';

const PUBLIC_DIR = path.resolve(process.cwd(), 'public');

function assertValidImageOnDisk(assetUrl) {
  const clean = assetUrl.split('?')[0].replace(/^\//, '');
  const fullPath = path.join(PUBLIC_DIR, clean);
  expect(fs.existsSync(fullPath), `Missing public asset: ${assetUrl}`).toBe(true);
  const buf = fs.readFileSync(fullPath);
  if (clean.endsWith('.webp')) {
    expect(buf.subarray(0, 4).toString('ascii')).toBe('RIFF');
    expect(buf.subarray(8, 12).toString('ascii')).toBe('WEBP');
  } else if (clean.endsWith('.png')) {
    expect(buf.subarray(0, 4)).toEqual(Buffer.from([0x89, 0x50, 0x4e, 0x47]));
  }
}

describe('Unit Tests — ZEMZAMI Catalog Data & SEO Helpers', () => {
  it('defines exactly 9 unique ZEMZAMI products with complete metadata and valid assets', () => {
    expect(ZEMZAMI_CATALOG_PRODUCTS).toHaveLength(9);

    const ids = new Set();
    for (const p of ZEMZAMI_CATALOG_PRODUCTS) {
      expect(ids.has(p.id)).toBe(false);
      ids.add(p.id);

      expect(p.name.length).toBeGreaterThan(2);
      expect(p.arabic.length).toBeGreaterThan(2);
      expect(p.description.length).toBeGreaterThan(20);
      expect(p.tip.length).toBeGreaterThan(10);
      expect(p.specs.length).toBeGreaterThanOrEqual(3);
      expect(p.formats.length).toBeGreaterThanOrEqual(1);
      expect(p.defaultFormatIndex).toBeGreaterThanOrEqual(0);
      expect(p.defaultFormatIndex).toBeLessThan(p.formats.length);
      expect(p.imageWidth).toBeGreaterThan(100);
      expect(p.imageHeight).toBeGreaterThan(100);

      // Theme integrity
      expect(p.theme.bg).toMatch(/^#/);
      expect(p.theme.ink).toMatch(/^#/);
      expect(p.theme.accent).toMatch(/^#/);

      // Studio & format images must exist on disk with valid WEBP headers
      assertValidImageOnDisk(p.image);
      for (const f of p.formats) {
        expect(f.weight.length).toBeGreaterThan(1);
        expect(f.container.length).toBeGreaterThan(1);
        expect(f.width).toBeGreaterThan(100);
        expect(f.height).toBeGreaterThan(100);
        expect(f.relH).toBeGreaterThan(0.4);
        expect(f.relH).toBeLessThanOrEqual(1);
        assertValidImageOnDisk(f.image);
      }
      for (const b of p.botanicals) {
        assertValidImageOnDisk(b.src);
      }
    }
  });

  it('uses clean ZEMZAMI tab title and rich social/SEO metadata without "Maison ZEMZAMI"', () => {
    expect(BRAND_NAME).toBe('ZEMZAMI');
    expect(DEFAULT_TITLE).toBe('ZEMZAMI');
    expect(DEFAULT_DESCRIPTION).toContain('ZEMZAMI');
    expect(DEFAULT_DESCRIPTION).not.toMatch(/maison\s+zemzami/i);
  });

  it('resolves canonical product IDs, aliases, and clean paths safely', () => {
    expect(resolveProductId('oranger')).toBe('oranger');
    expect(resolveProductId('THYM')).toBe('thym');
    expect(resolveProductId('tea-4011')).toBe('the-4011');
    expect(resolveProductId('toutes-fleurs-tin')).toBe('boite');
    expect(resolveProductId('unknown-product')).toBeNull();
    expect(resolveProductId('')).toBeNull();

    expect(getProductIdFromPath('/produit/thym')).toBe('thym');
    expect(getProductIdFromPath('/produit/thym/')).toBe('thym');
    expect(getProductIdFromPath('/produit/thym.html')).toBe('thym');
    expect(getProductIdFromPath('/produit/tea-4011')).toBe('the-4011');
    expect(getProductIdFromPath('/')).toBeNull();
    expect(getProductIdFromPath('/produit/%E0%A4%A')).toBeNull();
  });

  it('generates valid per-product SEO metadata with PNG social preview image', () => {
    for (const product of ZEMZAMI_CATALOG_PRODUCTS) {
      const seo = getProductSeo(product);
      expect(seo.title).toBe('ZEMZAMI');
      expect(seo.socialTitle).toContain(product.name);
      expect(seo.socialTitle).toContain(product.arabic);
      expect(seo.socialTitle).toContain('ZEMZAMI');
      expect(seo.socialTitle).not.toMatch(/maison\s+zemzami/i);
      expect(seo.canonical).toBe(getProductCanonicalUrl(product.id));
      expect(seo.canonical.startsWith(`${SITE_URL}/produit/`)).toBe(true);
      expect(seo.ogType).toBe('product');

      const socialImg = getProductSocialImage(product);
      expect(socialImg).toMatch(/\.png$/i);
      assertValidImageOnDisk(socialImg.replace(SITE_URL, ''));
    }
  });
});
