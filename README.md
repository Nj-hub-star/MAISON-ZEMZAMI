# Maison ZEMZAMI — Site Vitrine Officiel

Site vitrine officiel de **Maison ZEMZAMI (الزمزامي)**, maître apiculteur marocain depuis 1960.

- **Site en ligne** : https://maison-zemzami.netlify.app/
- **Catalogue 2026** : `/catalogue.html` & `/catalogue/Catalogue_ZEMZAMI_2026.pdf`

## Stack Technique

- **React 19** + **Vite 6** + **Tailwind CSS v4**
- **Three.js** (scènes 3D optimisées avec rendu à la demande et pause hors écran)
- **Framer Motion** & **Lenis** (animations fluides et navigation responsive)
- **SEO Complet (`fr-MA` / Arabe)** : JSON-LD (`Organization`, `WebSite`, `ItemList` de 9 produits, `FAQPage`), `sitemap.xml` (Google Images), `robots.txt`, Open Graph (`og-share.jpg`) et cache CDN (`_headers`)

## Structure du Projet

```text
├── index.html                        # Point d'entrée HTML + SEO & JSON-LD
├── netlify.toml                      # Configuration build & redirections Netlify
├── package.json                      # Dépendances & scripts npm
├── vite.config.js                    # Configuration Vite + Tailwind v4
├── server.js                         # Serveur Node léger pour aperçu local de dist/
├── public/
│   ├── _headers                      # En-têtes sécurité & cache CDN Netlify
│   ├── robots.txt                    # Règles d'indexation Google
│   ├── sitemap.xml                   # Plan du site + Google Image Sitemap
│   ├── manifest.webmanifest          # Manifeste Web App
│   ├── favicon.png & og-share.jpg    # Icône et aperçu partage réseaux sociaux
│   ├── catalogue.html                # Page catalogue web
│   ├── catalogue/                    # PDF officiel Catalogue ZEMZAMI 2026
│   └── assets/
│       ├── botanicals/               # Éléments botaniques 3D
│       ├── catalog_formats/          # Packshots individuels par format
│       ├── catalog_studio/           # Packshots studio Nos Produits
│       ├── partners/                 # Logos officiels des grandes surfaces (Marjane, Carrefour, Aswak Assalam, Kazyon, BIM, Supeco, Atacadão)
│       └── products/                 # Gamme complète (9 produits incluant la portion 20 g)
└── src/
    ├── main.jsx                      # Montage React
    ├── App.jsx                       # Assemblage des sections
    ├── index.css                     # Styles globaux & animations CSS
    ├── data/
    │   └── catalogProducts.js        # Données des 9 produits, formats & thèmes
    ├── hooks/
    │   └── useLenisSmoothScroll.js   # Smooth scroll desktop (natif sur mobile)
    └── components/
        ├── Navbar.jsx                # Navigation principale & menu mobile
        ├── ScrollProgressBar.jsx     # Barre de progression de lecture
        ├── LivingBee3D.jsx           # Abeille 3D animée (suivi du scroll)
        ├── HeroSection.jsx           # Section d'accueil
        ├── HeroJar3D.jsx             # Pot Miel d'Oranger 3D sur souche
        ├── ZemzamiLineupSection.jsx  # Présentation + gamme (3D desktop / boucle mobile)
        ├── ZemzamiLineup3D.jsx       # Vitrine 3D téléobjectif des 9 produits
        ├── OrangerBloomSection.jsx   # Histoire Maison ZEMZAMI
        ├── OrangeBlossom3D.jsx       # Fleur d'oranger 3D interactive
        ├── ReserveSection.jsx        # Galerie Nos Produits & fiches formats
        ├── GrandesSurfacesSection.jsx# Points de vente & itinéraires Google Maps
        └── Footer.jsx                # Contact direct & pied de page
```

## Démarrage Local

```bash
npm install
npm run dev
```

## Build Production

```bash
npm run build
```
