import { ZEMZAMI_CATALOG_PRODUCTS } from '../data/catalogProducts.js';

export const SITE_URL = 'https://maison-zemzami.netlify.app';
export const BRAND_NAME = 'ZEMZAMI';
export const BRAND_ARABIC = 'الزمزامي';
export const DEFAULT_OG_IMAGE = `${SITE_URL}/og-share.jpg`;

export const DEFAULT_TITLE = 'ZEMZAMI';
export const DEFAULT_SOCIAL_TITLE =
  'ZEMZAMI — Le vrai goût du miel marocain depuis 1960 | عسل الزمزامي';

export const DEFAULT_DESCRIPTION =
  "ZEMZAMI (الزمزامي), la marque marocaine de miel 100 % pur et naturel depuis 1960 : miel de fleur d'oranger, thym, eucalyptus, toutes fleurs, gingembre, Petit Abi, portion 20 g et thé vert 4011. Disponible chez Marjane, Carrefour, Aswak Assalam, Kazyon, BIM, Supeco et Atacadão.";

export const PRODUCT_ID_ALIASES = {
  'tea-4011': 'the-4011',
  'toutes-fleurs-tin': 'boite'
};

export function resolveProductId(rawId) {
  if (typeof rawId !== 'string' || !rawId.trim()) return null;
  const cleaned = rawId.trim().toLowerCase();
  const normalized = PRODUCT_ID_ALIASES[cleaned] || cleaned;
  return ZEMZAMI_CATALOG_PRODUCTS.some((p) => p.id === normalized) ? normalized : null;
}

export function getProductIdFromPath(pathname) {
  if (typeof pathname !== 'string') return null;
  const match = pathname.match(/^\/produit\/([^/?#]+?)(?:\.html)?\/?$/i);
  if (!match) return null;
  try {
    return resolveProductId(decodeURIComponent(match[1]));
  } catch {
    return null;
  }
}

export function getProductCanonicalUrl(productId) {
  return `${SITE_URL}/produit/${productId}`;
}

export function getProductSocialImage(product) {
  // Social crawlers (WhatsApp, Facebook, X, LinkedIn) have widest compatibility with PNG/JPG
  const raw = (product?.image || '').split('?')[0];
  if (!raw) return DEFAULT_OG_IMAGE;
  const pngPath = raw.replace(/\.webp$/i, '.png');
  return `${SITE_URL}${pngPath.startsWith('/') ? pngPath : `/${pngPath}`}`;
}

export function getProductSeo(product) {
  if (!product) {
    return {
      title: DEFAULT_TITLE,
      socialTitle: DEFAULT_SOCIAL_TITLE,
      description: DEFAULT_DESCRIPTION,
      canonical: `${SITE_URL}/`,
      ogImage: DEFAULT_OG_IMAGE,
      ogType: 'website'
    };
  }

  const formatList = product.formats.map((f) => f.weight.replace(' · PET', ' PET')).join(', ');
  const isTea = product.id === 'the-4011';
  const socialTitle = isTea
    ? `${product.name} (${product.arabic}) — ZEMZAMI | Thé Vert Marocain`
    : `${product.name} (${product.arabic}) — ZEMZAMI | Miel Pur du Maroc`;

  const description = isTea
    ? `${product.name} ZEMZAMI (${product.arabic}) : ${product.description} Formats disponibles : ${formatList}. Disponible dans les grandes surfaces au Maroc.`
    : `${product.name} ZEMZAMI (${product.arabic}) : ${product.description} Formats : ${formatList}. Miel 100 % pur du Maroc depuis 1960, disponible chez Marjane, Carrefour, Aswak Assalam, Kazyon et BIM.`;

  return {
    title: DEFAULT_TITLE,
    socialTitle,
    description,
    canonical: getProductCanonicalUrl(product.id),
    ogImage: getProductSocialImage(product),
    ogType: 'product'
  };
}

function setMetaTag(selector, attrName, attrValue, content) {
  if (typeof document === 'undefined') return;
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function setCanonicalLink(href) {
  if (typeof document === 'undefined') return;
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

export function syncDocumentSeo(product) {
  if (typeof document === 'undefined') return;
  const seo = getProductSeo(product);
  document.title = seo.title;
  setCanonicalLink(seo.canonical);
  setMetaTag('meta[name="description"]', 'name', 'description', seo.description);
  setMetaTag('meta[property="og:type"]', 'property', 'og:type', seo.ogType);
  setMetaTag('meta[property="og:title"]', 'property', 'og:title', seo.socialTitle);
  setMetaTag('meta[property="og:description"]', 'property', 'og:description', seo.description);
  setMetaTag('meta[property="og:url"]', 'property', 'og:url', seo.canonical);
  setMetaTag('meta[property="og:image"]', 'property', 'og:image', seo.ogImage);
  setMetaTag('meta[property="og:image:secure_url"]', 'property', 'og:image:secure_url', seo.ogImage);
  setMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', seo.socialTitle);
  setMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', seo.description);
  setMetaTag('meta[name="twitter:image"]', 'name', 'twitter:image', seo.ogImage);
}
