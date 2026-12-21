import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { ZEMZAMI_CATALOG_PRODUCTS } from '../src/data/catalogProducts.js';
import {
  BRAND_NAME,
  SITE_URL,
  getProductCanonicalUrl,
  getProductSeo,
  getProductSocialImage
} from '../src/utils/seo.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DIST_DIR = path.resolve(__dirname, '../dist');
const BASE_HTML_PATH = path.join(DIST_DIR, 'index.html');

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function escapeJsonLd(obj) {
  return JSON.stringify(obj, null, 2).replace(/</g, '\\u003c');
}

function buildProductJsonLd(product, seo) {
  const isTea = product.id === 'the-4011';
  const formatImages = Array.from(
    new Set(
      [
        seo.ogImage,
        ...product.formats.map((f) => {
          const clean = (f.image || '').split('?')[0].replace(/\.webp$/i, '.png');
          return clean ? `${SITE_URL}${clean.startsWith('/') ? clean : `/${clean}`}` : null;
        })
      ].filter(Boolean)
    )
  );

  const additionalProperty = [
    ...product.specs.map((s) => ({
      '@type': 'PropertyValue',
      name: s.label,
      value: s.value
    })),
    {
      '@type': 'PropertyValue',
      name: 'Formats disponibles',
      value: product.formats.map((f) => `${f.weight} (${f.container})`).join(', ')
    },
    {
      '@type': 'PropertyValue',
      name: 'Points de vente au Maroc',
      value: 'Marjane, Marjane Market, Carrefour, Carrefour Market, Aswak Assalam, Kazyon, BIM, Supeco, Atacadão'
    }
  ];

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: BRAND_NAME,
        alternateName: ['Zemzami', 'الزمزامي', 'Miel ZEMZAMI', 'عسل الزمزامي'],
        url: `${SITE_URL}/`,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/assets/zemzami_logo.png`,
          width: 801,
          height: 530
        },
        foundingDate: '1960',
        sameAs: ['https://www.instagram.com/zemzami.officiel'],
        telephone: ['+212661998674', '+212661236973'],
        email: 'Foodprocess.zemzami@gmail.com'
      },
      {
        '@type': 'Brand',
        '@id': `${SITE_URL}/#brand`,
        name: BRAND_NAME,
        alternateName: ['الزمزامي'],
        url: `${SITE_URL}/`,
        logo: `${SITE_URL}/assets/zemzami_logo.png`
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${seo.canonical}#breadcrumb`,
        itemListElement: [
          {
            '@type': 'ListItem',
            position: 1,
            name: 'Accueil ZEMZAMI',
            item: `${SITE_URL}/`
          },
          {
            '@type': 'ListItem',
            position: 2,
            name: `${product.name} (${product.arabic})`,
            item: seo.canonical
          }
        ]
      },
      {
        '@type': 'Product',
        '@id': `${seo.canonical}#product`,
        name: `${product.name} ${BRAND_NAME}`,
        alternateName: product.arabic,
        sku: `ZEM-${product.id.toUpperCase()}`,
        url: seo.canonical,
        description: product.description,
        category: product.category,
        image: formatImages,
        brand: { '@id': `${SITE_URL}/#brand` },
        manufacturer: { '@id': `${SITE_URL}/#organization` },
        countryOfOrigin: {
          '@type': 'Country',
          name: isTea ? 'Chine' : 'Maroc'
        },
        additionalProperty
      }
    ]
  };
}

function buildProductNoscript(product) {
  const otherLinks = ZEMZAMI_CATALOG_PRODUCTS.filter((p) => p.id !== product.id)
    .map(
      (p) =>
        `<li><a href="/produit/${p.id}">${escapeHtml(p.name)} (${escapeHtml(p.arabic)})</a></li>`
    )
    .join('\n        ');

  const specsHtml = product.specs
    .map((s) => `<li><strong>${escapeHtml(s.label)} :</strong> ${escapeHtml(s.value)}</li>`)
    .join('\n        ');

  const formatsHtml = product.formats
    .map((f) => `<li>${escapeHtml(f.weight)} — ${escapeHtml(f.container)}</li>`)
    .join('\n        ');

  return `<noscript>
    <main style="max-width:900px;margin:40px auto;padding:20px;font-family:sans-serif;color:#2a1710;">
      <p><a href="/">← Retour à ZEMZAMI</a></p>
      <h1>${escapeHtml(product.name)} — ${escapeHtml(product.arabic)} | ${BRAND_NAME}</h1>
      <p>${escapeHtml(product.description)}</p>
      <h2>Caractéristiques</h2>
      <ul>
        ${specsHtml}
      </ul>
      <h2>Formats disponibles</h2>
      <ul>
        ${formatsHtml}
      </ul>
      <p><strong>Conseil de dégustation :</strong> ${escapeHtml(product.tip)}</p>
      <h2>Où trouver ${escapeHtml(product.name)} ZEMZAMI au Maroc</h2>
      <p>Disponible chez Marjane, Marjane Market, Carrefour, Carrefour Market, Aswak Assalam, Kazyon, BIM, Supeco et Atacadão.</p>
      <h2>Autres produits ZEMZAMI</h2>
      <ul>
        ${otherLinks}
      </ul>
    </main>
  </noscript>`;
}

function generateProductPages() {
  if (!fs.existsSync(BASE_HTML_PATH)) {
    throw new Error(`Missing ${BASE_HTML_PATH}. Run "vite build" first.`);
  }

  const baseHtml = fs.readFileSync(BASE_HTML_PATH, 'utf8');
  const outDir = path.join(DIST_DIR, 'produit');
  fs.mkdirSync(outDir, { recursive: true });

  for (const product of ZEMZAMI_CATALOG_PRODUCTS) {
    const seo = getProductSeo(product);
    const jsonLd = buildProductJsonLd(product, seo);
    const noscriptBlock = buildProductNoscript(product);
    const socialImg = getProductSocialImage(product);

    let html = baseHtml;

    html = html.replace(/<title>[\s\S]*?<\/title>/i, `<title>${escapeHtml(seo.title)}</title>`);
    html = html.replace(
      /<meta\s+name="description"[\s\S]*?\/>/i,
      `<meta name="description" content="${escapeHtml(seo.description)}" />`
    );
    html = html.replace(
      /<link\s+rel="canonical"[\s\S]*?\/>/i,
      `<link rel="canonical" href="${escapeHtml(seo.canonical)}" />`
    );
    html = html.replace(
      /<link\s+rel="alternate"\s+hreflang="fr-MA"[\s\S]*?\/>/i,
      `<link rel="alternate" hreflang="fr-MA" href="${escapeHtml(seo.canonical)}" />`
    );
    html = html.replace(
      /<link\s+rel="alternate"\s+hreflang="x-default"[\s\S]*?\/>/i,
      `<link rel="alternate" hreflang="x-default" href="${escapeHtml(seo.canonical)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:type"[\s\S]*?\/>/i,
      `<meta property="og:type" content="${escapeHtml(seo.ogType)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:url"[\s\S]*?\/>/i,
      `<meta property="og:url" content="${escapeHtml(seo.canonical)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:title"[\s\S]*?\/>/i,
      `<meta property="og:title" content="${escapeHtml(seo.socialTitle)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:description"[\s\S]*?\/>/i,
      `<meta property="og:description" content="${escapeHtml(seo.description)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:image"[\s\S]*?\/>/i,
      `<meta property="og:image" content="${escapeHtml(socialImg)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:image:secure_url"[\s\S]*?\/>/i,
      `<meta property="og:image:secure_url" content="${escapeHtml(socialImg)}" />`
    );
    html = html.replace(
      /<meta\s+property="og:image:type"[\s\S]*?\/>/i,
      `<meta property="og:image:type" content="image/png" />`
    );
    html = html.replace(
      /<meta\s+property="og:image:width"[\s\S]*?\/>/i,
      `<meta property="og:image:width" content="${product.imageWidth || 600}" />`
    );
    html = html.replace(
      /<meta\s+property="og:image:height"[\s\S]*?\/>/i,
      `<meta property="og:image:height" content="${product.imageHeight || 860}" />`
    );
    html = html.replace(
      /<meta\s+property="og:image:alt"[\s\S]*?\/>/i,
      `<meta property="og:image:alt" content="${escapeHtml(`${product.name} (${product.arabic}) — ${BRAND_NAME}`)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:title"[\s\S]*?\/>/i,
      `<meta name="twitter:title" content="${escapeHtml(seo.socialTitle)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:description"[\s\S]*?\/>/i,
      `<meta name="twitter:description" content="${escapeHtml(seo.description)}" />`
    );
    html = html.replace(
      /<meta\s+name="twitter:image"[\s\S]*?\/>/i,
      `<meta name="twitter:image" content="${escapeHtml(socialImg)}" />`
    );
    html = html.replace(
      /<script\s+type="application\/ld\+json">[\s\S]*?<\/script>/i,
      `<script type="application/ld+json">\n${escapeJsonLd(jsonLd)}\n  </script>`
    );
    html = html.replace(/<noscript>[\s\S]*?<\/noscript>/i, noscriptBlock);

    // Emit flat /produit/<id>.html so Netlify serves /produit/<id> at HTTP 200 with zero trailing-slash 301!
    const filePath = path.join(outDir, `${product.id}.html`);
    fs.writeFileSync(filePath, html, 'utf8');
  }

  console.log(
    `[SEO] Pre-rendered ${ZEMZAMI_CATALOG_PRODUCTS.length} static product pages into dist/produit/*.html`
  );
}

generateProductPages();
