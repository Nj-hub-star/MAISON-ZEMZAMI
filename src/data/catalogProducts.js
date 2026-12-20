// 100% Authentic Product Data, All 22 Official Individual Format Packshots (Catalogue ZEMZAMI 2026),
// Randomized Editorial Order, Glossy Theme Drip Palettes & Rich Multi-Depth 3D Botanical Constellations

export const ZEMZAMI_CATALOG_PRODUCTS = [
  // 1. Tall Golden Glass Jar — Citrus Gold
  {
    id: 'oranger',
    page: 'p. 06',
    name: "Miel de Fleur d'Oranger",
    arabic: 'عسل الليمون',
    category: 'Monofloral · Pot en verre',
    image: '/assets/catalog_studio/studio_oranger.png',
    description:
      "Clair et délicatement parfumé, le miel de fleur d'oranger offre des notes fraîches d'agrumes. Un classique de la table marocaine.",
    specs: [
      { label: 'Couleur', value: 'Claire, dorée' },
      { label: 'Saveur', value: "Florale, notes d'agrumes" },
      { label: 'Idéal pour', value: 'Msemen, baghrir, desserts' }
    ],
    tip: 'Délicieux avec les msemen et les baghrir, ou en filet sur une salade de fruits frais.',
    formats: [
      { weight: '250 g', container: 'Pot verre', image: '/assets/catalog_formats/oranger_250g.png?v=2', relH: 0.78 },
      { weight: '450 g', container: 'Pot verre', image: '/assets/catalog_formats/oranger_450g.png?v=2', relH: 0.90 },
      { weight: '900 g', container: 'Pot verre', image: '/assets/catalog_formats/oranger_900g.png', relH: 1.00 }
    ],
    defaultFormatIndex: 2,
    theme: {
      bg: '#fff8e5',
      bgBottom: '#fae2a6',
      spotlight: 'rgba(255, 253, 242, 0.94)',
      orbA: 'rgba(250, 198, 72, 0.40)',
      orbB: 'rgba(246, 158, 48, 0.25)',
      moteColor: 'rgba(232, 156, 16, 0.34)',
      waveColor: 'rgba(245, 186, 48, 0.14)',
      accent: '#d97706',
      ink: '#4d2008',
      drip: { top: '#ffe464', mid: '#f6bc18', deep: '#d68200', shadow: 'rgba(156, 86, 0, 0.26)' }
    },
    modalBotanical: '/assets/botanicals/botanical_citrus_neroli.png',
    botanicals: [
      { src: '/assets/botanicals/botanical_citrus_neroli.png', pos: 'top-[18%] left-[3%]', size: 'w-28 sm:w-38 lg:w-46', rot: -14, depth: 1.5, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_neroli_blossom.png', pos: 'top-[32%] left-[19%]', size: 'w-11 sm:w-14', rot: 28, depth: 0.8, blur: true },
      { src: '/assets/botanicals/botanical_neroli_blossom.png', pos: 'top-[54%] left-[9%]', size: 'w-16 sm:w-20', rot: -18, depth: 1.1, blur: false },
      { src: '/assets/botanicals/botanical_citrus_neroli.png', pos: 'bottom-[11%] left-[3%]', size: 'w-22 sm:w-28 lg:w-32', rot: 22, depth: 1.9, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_neroli_blossom.png', pos: 'bottom-[6%] left-[24%]', size: 'w-13 sm:w-17', rot: -34, depth: 1.3, blur: false },
      { src: '/assets/botanicals/botanical_neroli_blossom.png', pos: 'top-[19%] right-[16%]', size: 'w-16 sm:w-22', rot: -20, depth: 1.0, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_citrus_neroli.png', pos: 'top-[34%] right-[2%]', size: 'w-28 sm:w-36 lg:w-42', rot: 18, depth: 1.7, blur: false },
      { src: '/assets/botanicals/botanical_neroli_blossom.png', pos: 'top-[62%] right-[14%]', size: 'w-11 sm:w-15', rot: 42, depth: 0.9, blur: true },
      { src: '/assets/botanicals/botanical_neroli_blossom.png', pos: 'bottom-[10%] right-[5%]', size: 'w-24 sm:w-32', rot: 30, depth: 1.8, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_citrus_neroli.png', pos: 'bottom-[5%] right-[26%]', size: 'w-14 sm:w-18', rot: -24, depth: 1.2, blur: true }
    ]
  },

  // 2. Hexagonal Faceted Glass Jar — Spiced Golden Ginger
  {
    id: 'gingembre',
    page: 'p. 09',
    name: 'Miel au Gingembre',
    arabic: 'عسل حر بالزنجبيل',
    category: 'Spécialité · Pot hexagonal',
    image: '/assets/catalog_studio/studio_gingembre.png',
    description:
      "L'alliance du miel et du gingembre : une douceur relevée d'une pointe épicée et chaleureuse, dans un élégant pot hexagonal.",
    specs: [
      { label: 'Couleur', value: 'Dorée' },
      { label: 'Saveur', value: 'Douce et épicée' },
      { label: 'Idéal pour', value: 'Thé, infusions, marinades' }
    ],
    tip: 'Dans un thé chaud, un jus de citron, ou pour laquer une volaille en fin de cuisson.',
    formats: [
      { weight: '250 g', container: 'Pot hexagonal', image: '/assets/catalog_formats/gingembre_250g.png', relH: 0.84 },
      { weight: '450 g', container: 'Pot hexagonal', image: '/assets/catalog_formats/gingembre_450g.png', relH: 1.00 }
    ],
    defaultFormatIndex: 1,
    theme: {
      bg: '#fcf4e1',
      bgBottom: '#f0d594',
      spotlight: 'rgba(255, 250, 236, 0.94)',
      orbA: 'rgba(232, 180, 68, 0.38)',
      orbB: 'rgba(196, 124, 30, 0.24)',
      moteColor: 'rgba(186, 114, 18, 0.32)',
      waveColor: 'rgba(216, 152, 42, 0.14)',
      accent: '#b45d0e',
      ink: '#4a2108',
      drip: { top: '#f6d668', mid: '#dda128', deep: '#a8640a', shadow: 'rgba(128, 72, 8, 0.26)' }
    },
    modalBotanical: '/assets/botanicals/botanical_ginger.png',
    botanicals: [
      { src: '/assets/botanicals/botanical_ginger.png', pos: 'top-[20%] left-[4%]', size: 'w-28 sm:w-38 lg:w-44', rot: -14, depth: 1.5, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_ginger.png', pos: 'top-[36%] left-[21%]', size: 'w-12 sm:w-15', rot: 36, depth: 0.8, blur: true },
      { src: '/assets/botanicals/botanical_ginger.png', pos: 'top-[58%] left-[11%]', size: 'w-16 sm:w-20', rot: -28, depth: 1.1, blur: false },
      { src: '/assets/botanicals/botanical_ginger.png', pos: 'bottom-[9%] left-[3%]', size: 'w-24 sm:w-32', rot: 22, depth: 1.8, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_ginger.png', pos: 'bottom-[6%] left-[25%]', size: 'w-13 sm:w-16', rot: -16, depth: 1.2, blur: true },
      { src: '/assets/botanicals/botanical_ginger.png', pos: 'top-[18%] right-[13%]', size: 'w-18 sm:w-24', rot: 24, depth: 1.2, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_ginger.png', pos: 'top-[42%] right-[3%]', size: 'w-28 sm:w-36', rot: -18, depth: 1.7, blur: false },
      { src: '/assets/botanicals/botanical_ginger.png', pos: 'bottom-[12%] right-[8%]', size: 'w-22 sm:w-28', rot: 34, depth: 1.6, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_ginger.png', pos: 'bottom-[6%] right-[26%]', size: 'w-12 sm:w-16', rot: -40, depth: 1.0, blur: true }
    ]
  },

  // 3. Tall Dark Glass Jar — Botanical Silver-Sage Eucalyptus
  {
    id: 'eucalyptus',
    page: 'p. 08',
    name: "Miel d'Eucalyptus",
    arabic: 'عسل الأوكاليبتوس',
    category: 'Monofloral · Boisé',
    image: '/assets/catalog_studio/studio_eucalyptus.png?v=2',
    description:
      "Ambré et puissant, le miel d'eucalyptus se distingue par ses notes boisées et légèrement mentholées.",
    specs: [
      { label: 'Couleur', value: 'Ambrée foncée' },
      { label: 'Saveur', value: 'Boisée, légèrement mentholée' },
      { label: 'Idéal pour', value: "Infusions, soirées d'hiver" }
    ],
    tip: "Une cuillère dans une infusion chaude au citron, les soirs d'hiver.",
    formats: [
      { weight: '250 g', container: 'Pot verre', image: '/assets/catalog_formats/eucalyptus_250g.png?v=2', relH: 0.78 },
      { weight: '450 g', container: 'Pot verre', image: '/assets/catalog_formats/eucalyptus_450g.png?v=2', relH: 0.90 },
      { weight: '900 g', container: 'Pot verre', image: '/assets/catalog_formats/eucalyptus_900g.png?v=2', relH: 1.00 }
    ],
    defaultFormatIndex: 2,
    theme: {
      bg: '#eff8f2',
      bgBottom: '#cbe5d4',
      spotlight: 'rgba(248, 254, 250, 0.94)',
      orbA: 'rgba(110, 184, 144, 0.38)',
      orbB: 'rgba(62, 136, 102, 0.22)',
      moteColor: 'rgba(42, 128, 90, 0.30)',
      waveColor: 'rgba(64, 148, 108, 0.13)',
      accent: '#1f6448',
      ink: '#173a2b',
      drip: { top: '#80c8a4', mid: '#3f966e', deep: '#1e5b40', shadow: 'rgba(24, 78, 54, 0.26)' }
    },
    modalBotanical: '/assets/botanicals/botanical_eucalyptus.png',
    botanicals: [
      { src: '/assets/botanicals/botanical_eucalyptus.png', pos: 'top-[17%] left-[3%]', size: 'w-26 sm:w-36 lg:w-44', rot: -16, depth: 1.5, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_eucalyptus_leaves.png', pos: 'top-[32%] left-[19%]', size: 'w-11 sm:w-14', rot: 30, depth: 0.9, blur: true },
      { src: '/assets/botanicals/botanical_eucalyptus_leaves.png', pos: 'top-[54%] left-[10%]', size: 'w-16 sm:w-20', rot: -22, depth: 1.1, blur: false },
      { src: '/assets/botanicals/botanical_eucalyptus_leaves.png', pos: 'bottom-[11%] left-[3%]', size: 'w-22 sm:w-28', rot: -36, depth: 1.8, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_eucalyptus_leaves.png', pos: 'bottom-[6%] left-[25%]', size: 'w-12 sm:w-16', rot: 16, depth: 1.2, blur: false },
      { src: '/assets/botanicals/botanical_eucalyptus_leaves.png', pos: 'top-[20%] right-[16%]', size: 'w-14 sm:w-18', rot: -24, depth: 1.0, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_eucalyptus.png', pos: 'top-[30%] right-[2%]', size: 'w-26 sm:w-34 lg:w-40', rot: 20, depth: 1.7, blur: false },
      { src: '/assets/botanicals/botanical_eucalyptus_leaves.png', pos: 'top-[62%] right-[14%]', size: 'w-12 sm:w-16', rot: 44, depth: 0.9, blur: true },
      { src: '/assets/botanicals/botanical_eucalyptus_leaves.png', pos: 'bottom-[12%] right-[7%]', size: 'w-20 sm:w-26', rot: 32, depth: 1.6, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_eucalyptus_leaves.png', pos: 'bottom-[5%] right-[26%]', size: 'w-13 sm:w-16', rot: -18, depth: 1.3, blur: true }
    ]
  },

  // 4. Sculpted Beehive Squeeze Bottle — Sunny Sky Azure
  {
    id: 'petit-abi',
    page: 'p. 10',
    name: 'Petit Abi',
    arabic: 'بتي أبي – عسل الأزهار المختلفة',
    category: 'Pour les Petits · Flacon souple',
    image: '/assets/catalog_studio/studio_petit_abi.png',
    description:
      "Le miel multifleurs des petits gourmands, avec Abi l'abeille. Son flacon souple se presse facilement pour doser juste ce qu'il faut.",
    specs: [
      { label: 'Miel', value: 'Multifleurs' },
      { label: 'Format', value: 'Flacon doseur 350 g' },
      { label: 'Idéal pour', value: 'Goûter, tartines, crêpes' }
    ],
    tip: "Un filet sur une crêpe, une tartine ou un bol de lait chaud. (Ne convient pas aux enfants de moins d'un an.)",
    formats: [
      { weight: '350 g', container: 'Flacon souple', image: '/assets/catalog_formats/petit_abi_350g.png', relH: 1.00 }
    ],
    defaultFormatIndex: 0,
    theme: {
      bg: '#eef7ff',
      bgBottom: '#c2e3fc',
      spotlight: 'rgba(250, 253, 255, 0.95)',
      orbA: 'rgba(104, 194, 246, 0.36)',
      orbB: 'rgba(250, 212, 92, 0.26)',
      moteColor: 'rgba(24, 146, 216, 0.30)',
      waveColor: 'rgba(54, 166, 232, 0.13)',
      accent: '#0c77b8',
      ink: '#0d3958',
      drip: { top: '#78ccf7', mid: '#2da2e0', deep: '#0e6ca6', shadow: 'rgba(14, 92, 148, 0.26)' }
    },
    modalBotanical: '/assets/botanicals/botanical_chamomile.png',
    botanicals: [
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'top-[19%] left-[4%]', size: 'w-26 sm:w-36 lg:w-42', rot: -16, depth: 1.5, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'top-[34%] left-[20%]', size: 'w-12 sm:w-15', rot: 26, depth: 0.9, blur: true },
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'top-[56%] left-[11%]', size: 'w-16 sm:w-20', rot: -20, depth: 1.1, blur: false },
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'bottom-[10%] left-[3%]', size: 'w-22 sm:w-28', rot: 30, depth: 1.8, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'bottom-[6%] left-[25%]', size: 'w-12 sm:w-16', rot: -28, depth: 1.2, blur: false },
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'top-[19%] right-[14%]', size: 'w-16 sm:w-22', rot: -22, depth: 1.1, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'top-[38%] right-[3%]', size: 'w-26 sm:w-34', rot: 16, depth: 1.7, blur: false },
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'top-[64%] right-[14%]', size: 'w-11 sm:w-15', rot: 38, depth: 0.9, blur: true },
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'bottom-[11%] right-[6%]', size: 'w-22 sm:w-28', rot: -16, depth: 1.7, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'bottom-[5%] right-[27%]', size: 'w-13 sm:w-16', rot: 28, depth: 1.3, blur: true }
    ]
  },

  // 5. Tall Ruby Glass Jar — Wild Atlas Lavender Thyme
  {
    id: 'thym',
    page: 'p. 07',
    name: 'Miel de Thym',
    arabic: 'عسل الزعتر',
    category: 'Monofloral · Caractère',
    image: '/assets/catalog_studio/studio_thym.png?v=2',
    description:
      'Un miel de caractère, à la saveur aromatique et persistante. Apprécié pur, à la cuillère, ou dans une boisson chaude.',
    specs: [
      { label: 'Couleur', value: 'Ambrée' },
      { label: 'Saveur', value: 'Intense, herbacée' },
      { label: 'Idéal pour', value: 'Cuillère, boissons chaudes' }
    ],
    tip: 'À savourer pur, ou à fondre dans une boisson tiède plutôt que bouillante pour garder tous ses arômes.',
    formats: [
      { weight: '250 g', container: 'Pot verre', image: '/assets/catalog_formats/thym_250g.png?v=2', relH: 0.78 },
      { weight: '450 g', container: 'Pot verre', image: '/assets/catalog_formats/thym_450g.png?v=2', relH: 0.90 },
      { weight: '900 g', container: 'Pot verre', image: '/assets/catalog_formats/thym_900g.png?v=2', relH: 1.00 }
    ],
    defaultFormatIndex: 2,
    theme: {
      bg: '#f8f1fc',
      bgBottom: '#dfc6ec',
      spotlight: 'rgba(253, 249, 255, 0.94)',
      orbA: 'rgba(186, 134, 212, 0.36)',
      orbB: 'rgba(138, 82, 168, 0.22)',
      moteColor: 'rgba(142, 74, 164, 0.30)',
      waveColor: 'rgba(156, 92, 180, 0.13)',
      accent: '#753184',
      ink: '#3d1547',
      drip: { top: '#d29ce2', mid: '#9c58b2', deep: '#632874', shadow: 'rgba(84, 30, 102, 0.26)' }
    },
    modalBotanical: '/assets/botanicals/botanical_thyme.png',
    botanicals: [
      { src: '/assets/botanicals/botanical_thyme.png', pos: 'top-[18%] left-[3%]', size: 'w-28 sm:w-38 lg:w-44', rot: -12, depth: 1.5, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_thyme_sprig.png', pos: 'top-[33%] left-[20%]', size: 'w-12 sm:w-16', rot: 30, depth: 0.9, blur: true },
      { src: '/assets/botanicals/botanical_thyme_sprig.png', pos: 'top-[54%] left-[10%]', size: 'w-16 sm:w-22', rot: -20, depth: 1.1, blur: false },
      { src: '/assets/botanicals/botanical_thyme_sprig.png', pos: 'bottom-[11%] left-[4%]', size: 'w-24 sm:w-30', rot: -36, depth: 1.8, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_thyme_sprig.png', pos: 'bottom-[6%] left-[25%]', size: 'w-14 sm:w-17', rot: 16, depth: 1.2, blur: false },
      { src: '/assets/botanicals/botanical_thyme_sprig.png', pos: 'top-[19%] right-[15%]', size: 'w-16 sm:w-22', rot: -18, depth: 1.1, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_thyme.png', pos: 'top-[36%] right-[2%]', size: 'w-28 sm:w-36 lg:w-40', rot: 18, depth: 1.7, blur: false },
      { src: '/assets/botanicals/botanical_thyme_sprig.png', pos: 'top-[63%] right-[14%]', size: 'w-12 sm:w-16', rot: 42, depth: 0.9, blur: true },
      { src: '/assets/botanicals/botanical_thyme_sprig.png', pos: 'bottom-[11%] right-[8%]', size: 'w-22 sm:w-28', rot: 34, depth: 1.6, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_thyme_sprig.png', pos: 'bottom-[5%] right-[26%]', size: 'w-13 sm:w-16', rot: -24, depth: 1.2, blur: true }
    ]
  },

  // 6. Corrugated Metal Tin + Red-Cap 250g Pot PET — Warm Moroccan Tangerine Reserve
  {
    id: 'boite',
    page: 'p. 05',
    name: 'Toutes Fleurs en boîte',
    arabic: 'عسل الأزهار المختلفة – علب',
    category: 'Boîtes métal & Pot PET',
    image: '/assets/catalog_studio/studio_boite.png',
    description:
      'Le même miel toutes fleurs, protégé dans une boîte métal robuste ou un pot PET léger : pratique à transporter, à stocker et à offrir.',
    specs: [
      { label: 'Couleur', value: 'Ambrée, dorée' },
      { label: 'Saveur', value: 'Douce et florale' },
      { label: 'Idéal pour', value: 'Familles, cuisine, réserve' }
    ],
    tip: "Refermez bien la boîte après usage et conservez-la à l'abri de l'humidité et de la chaleur.",
    formats: [
      { weight: '225 g', container: 'Boîte métal', image: '/assets/catalog_formats/boite_225g.png?v=2', relH: 0.68 },
      { weight: '450 g', container: 'Boîte métal', image: '/assets/catalog_formats/boite_450g.png', relH: 0.88 },
      { weight: '850 g', container: 'Boîte métal', image: '/assets/catalog_formats/boite_850g.png', relH: 1.00 },
      { weight: '250 g · PET', container: 'Pot PET couvercle rouge', image: '/assets/catalog_formats/boite_250g_pet.png?v=2', relH: 0.84 }
    ],
    defaultFormatIndex: 2,
    theme: {
      bg: '#fff3e6',
      bgBottom: '#f8cca0',
      spotlight: 'rgba(255, 250, 242, 0.94)',
      orbA: 'rgba(246, 154, 72, 0.38)',
      orbB: 'rgba(232, 108, 42, 0.24)',
      moteColor: 'rgba(218, 98, 20, 0.32)',
      waveColor: 'rgba(236, 128, 46, 0.14)',
      accent: '#d25b10',
      ink: '#4d180e',
      drip: { top: '#ffb86c', mid: '#ef7f22', deep: '#bf4c0a', shadow: 'rgba(154, 62, 10, 0.26)' }
    },
    modalBotanical: '/assets/botanicals/botanical_marigold_accent.png',
    botanicals: [
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'top-[19%] left-[4%]', size: 'w-26 sm:w-36 lg:w-40', rot: -14, depth: 1.5, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'top-[34%] left-[20%]', size: 'w-12 sm:w-15', rot: 26, depth: 0.9, blur: true },
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'top-[56%] left-[10%]', size: 'w-15 sm:w-19', rot: -20, depth: 1.1, blur: false },
      { src: '/assets/botanicals/botanical_wildflowers.png', pos: 'bottom-[10%] left-[3%]', size: 'w-26 sm:w-34', rot: -22, depth: 1.8, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'bottom-[6%] left-[25%]', size: 'w-13 sm:w-16', rot: 18, depth: 1.2, blur: false },
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'top-[18%] right-[15%]', size: 'w-15 sm:w-20', rot: -22, depth: 1.1, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_wildflowers.png', pos: 'top-[35%] right-[2%]', size: 'w-28 sm:w-38', rot: 16, depth: 1.6, blur: false },
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'top-[64%] right-[14%]', size: 'w-12 sm:w-15', rot: 40, depth: 0.9, blur: true },
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'bottom-[11%] right-[8%]', size: 'w-20 sm:w-26', rot: 32, depth: 1.7, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'bottom-[5%] right-[26%]', size: 'w-13 sm:w-16', rot: -26, depth: 1.2, blur: true }
    ]
  },

  // 7. 3D Sahara Box — Moroccan Mint & Chaâra Green Tea 4011
  {
    id: 'the-4011',
    page: 'p. 11',
    name: 'Thé vert 4011',
    arabic: 'شاي الصين الأخضر 4011',
    category: 'Aussi chez Zemzami · Chaâra supérieure',
    image: '/assets/catalog_studio/studio_the_4011.png',
    description:
      'Un thé vert de Chine de qualité « Chaâra » supérieure, sélectionné pour préparer un thé à la menthe généreux et parfumé.',
    specs: [
      { label: 'Origine', value: 'Chine' },
      { label: 'Qualité', value: 'Chaâra supérieure' },
      { label: 'Idéal pour', value: 'Thé à la menthe' }
    ],
    tip: "Rincez le thé à l'eau bouillante, ajoutez la menthe fraîche et le sucre, puis laissez infuser 3 à 4 minutes.",
    formats: [
      { weight: '200 g', container: 'Boîte carton', image: '/assets/catalog_formats/the_4011_200g.png', relH: 0.86 },
      { weight: '500 g', container: 'Boîte carton', image: '/assets/catalog_formats/the_4011_500g.png', relH: 1.00 }
    ],
    defaultFormatIndex: 1,
    theme: {
      bg: '#f7f3e6',
      bgBottom: '#e2cea6',
      spotlight: 'rgba(254, 251, 242, 0.94)',
      orbA: 'rgba(124, 182, 124, 0.32)',
      orbB: 'rgba(222, 146, 60, 0.26)',
      moteColor: 'rgba(156, 78, 28, 0.30)',
      waveColor: 'rgba(182, 118, 52, 0.13)',
      accent: '#9c361a',
      ink: '#451a0d',
      drip: { top: '#e8a258', mid: '#ba5e24', deep: '#7d2614', shadow: 'rgba(104, 34, 16, 0.26)' }
    },
    modalBotanical: '/assets/botanicals/botanical_mint_tea.png',
    botanicals: [
      { src: '/assets/botanicals/botanical_mint_tea.png', pos: 'top-[19%] left-[3%]', size: 'w-28 sm:w-38 lg:w-44', rot: -16, depth: 1.5, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_mint_tea.png', pos: 'top-[35%] left-[20%]', size: 'w-12 sm:w-15', rot: 34, depth: 0.9, blur: true },
      { src: '/assets/botanicals/botanical_mint_tea.png', pos: 'top-[56%] left-[11%]', size: 'w-16 sm:w-20', rot: -22, depth: 1.1, blur: false },
      { src: '/assets/botanicals/botanical_mint_tea.png', pos: 'bottom-[10%] left-[3%]', size: 'w-24 sm:w-30', rot: -28, depth: 1.8, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_mint_tea.png', pos: 'bottom-[6%] left-[25%]', size: 'w-13 sm:w-16', rot: 20, depth: 1.2, blur: false },
      { src: '/assets/botanicals/botanical_mint_tea.png', pos: 'top-[20%] right-[14%]', size: 'w-16 sm:w-22', rot: -18, depth: 1.1, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_mint_tea.png', pos: 'top-[38%] right-[2%]', size: 'w-28 sm:w-36', rot: 22, depth: 1.6, blur: false },
      { src: '/assets/botanicals/botanical_mint_tea.png', pos: 'bottom-[11%] right-[9%]', size: 'w-22 sm:w-28', rot: 38, depth: 1.6, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_mint_tea.png', pos: 'bottom-[5%] right-[26%]', size: 'w-12 sm:w-16', rot: -30, depth: 1.1, blur: true }
    ]
  },

  // 8. Tall Amber Glass Jar — Wildflower Nectar Signature
  {
    id: 'toutes-fleurs',
    page: 'p. 04',
    name: 'Miel Toutes Fleurs',
    arabic: 'عسل الأزهار المختلفة',
    category: 'Pots en verre · Signature',
    image: '/assets/catalog_studio/studio_toutes_fleurs.png?v=2',
    description:
      'Un miel doux et équilibré, issu du butinage de fleurs variées. Le compagnon de tous les jours, du petit-déjeuner au goûter.',
    specs: [
      { label: 'Couleur', value: 'Ambrée, dorée' },
      { label: 'Saveur', value: 'Douce et florale' },
      { label: 'Idéal pour', value: 'Tartines, thé, pâtisseries' }
    ],
    tip: 'Sur une tranche de pain, dans un bol de yaourt, ou pour adoucir naturellement le thé à la menthe.',
    formats: [
      { weight: '125 g', container: 'Pot verre', image: '/assets/catalog_formats/toutes_fleurs_125g.png?v=2', relH: 0.64 },
      { weight: '250 g', container: 'Pot verre', image: '/assets/catalog_formats/toutes_fleurs_250g.png?v=2', relH: 0.78 },
      { weight: '450 g', container: 'Pot verre', image: '/assets/catalog_formats/toutes_fleurs_450g.png?v=2', relH: 0.90 },
      { weight: '900 g', container: 'Pot verre', image: '/assets/catalog_formats/toutes_fleurs_900g.png?v=2', relH: 1.00 }
    ],
    defaultFormatIndex: 3,
    theme: {
      bg: '#fff4e4',
      bgBottom: '#f7d1a4',
      spotlight: 'rgba(255, 250, 240, 0.94)',
      orbA: 'rgba(246, 172, 88, 0.38)',
      orbB: 'rgba(232, 124, 62, 0.24)',
      moteColor: 'rgba(208, 98, 22, 0.32)',
      waveColor: 'rgba(236, 138, 52, 0.14)',
      accent: '#c85a14',
      ink: '#4d190f',
      drip: { top: '#ffc66e', mid: '#f08e28', deep: '#c45210', shadow: 'rgba(156, 68, 12, 0.26)' }
    },
    modalBotanical: '/assets/botanicals/botanical_wildflowers.png',
    botanicals: [
      { src: '/assets/botanicals/botanical_wildflowers.png', pos: 'top-[18%] left-[3%]', size: 'w-30 sm:w-40 lg:w-46', rot: -12, depth: 1.5, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'top-[33%] left-[20%]', size: 'w-12 sm:w-15', rot: 28, depth: 0.9, blur: true },
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'top-[55%] left-[10%]', size: 'w-16 sm:w-20', rot: -20, depth: 1.1, blur: false },
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'bottom-[11%] left-[4%]', size: 'w-22 sm:w-28', rot: -28, depth: 1.8, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'bottom-[6%] left-[25%]', size: 'w-13 sm:w-16', rot: 14, depth: 1.2, blur: false },
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'top-[20%] right-[15%]', size: 'w-16 sm:w-20', rot: -20, depth: 1.1, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_wildflowers.png', pos: 'top-[36%] right-[2%]', size: 'w-28 sm:w-36 lg:w-42', rot: 20, depth: 1.7, blur: false },
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'top-[63%] right-[14%]', size: 'w-12 sm:w-15', rot: 40, depth: 0.9, blur: true },
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'bottom-[11%] right-[7%]', size: 'w-20 sm:w-26', rot: 32, depth: 1.6, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'bottom-[5%] right-[26%]', size: 'w-13 sm:w-16', rot: -22, depth: 1.2, blur: true }
    ]
  },

  // 9. Single-Serve 20g Honey Barquette — Sunlit Apricot-Honey & Royal Burgundy Theme
  {
    id: 'portion-20g',
    page: 'p. 12',
    name: 'Miel Toutes Fleurs 20 g',
    arabic: 'عسل الأزهار المختلفة – 20 غ',
    category: 'Format Individuel · Barquette 20 g',
    image: '/assets/products/hd_9_portion_20g.png',
    description:
      'Le miel pur toutes fleurs Zemzami en barquette individuelle de 20 g, pratique et hygiénique, idéal pour le petit-déjeuner, les hôtels, les cafés et les voyages.',
    specs: [
      { label: 'Poids net', value: '20 g' },
      { label: 'Miel', value: 'Miel pur 100 % toutes fleurs' },
      { label: 'Idéal pour', value: 'Petit-déjeuner, hôtels, voyage' }
    ],
    tip: 'Tirez simplement la languette OPEN pour savourer votre dose de miel pur sur une tartine chaude ou avec un thé à la menthe.',
    formats: [
      { weight: '20 g', container: 'Barquette individuelle', image: '/assets/products/hd_9_portion_20g.png', relH: 0.56 }
    ],
    defaultFormatIndex: 0,
    theme: {
      bg: '#fff5e4',
      bgBottom: '#ffd69e',
      spotlight: 'rgba(255, 251, 242, 0.95)',
      orbA: 'rgba(255, 162, 46, 0.42)',
      orbB: 'rgba(146, 30, 34, 0.22)',
      moteColor: 'rgba(226, 114, 18, 0.34)',
      waveColor: 'rgba(245, 146, 38, 0.15)',
      accent: '#b42c1a',
      ink: '#541412',
      drip: { top: '#ffcb69', mid: '#f2841a', deep: '#8e1d1c', shadow: 'rgba(138, 28, 22, 0.28)' }
    },
    modalBotanical: '/assets/botanicals/botanical_marigold_accent.png',
    botanicals: [
      { src: '/assets/honeycomb_luxury.png', pos: 'top-[19%] left-[4%]', size: 'w-22 sm:w-30 lg:w-36', rot: -10, depth: 1.5, blur: false, mobile: true },
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'top-[35%] left-[20%]', size: 'w-12 sm:w-15', rot: 26, depth: 0.9, blur: true },
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'top-[56%] left-[10%]', size: 'w-16 sm:w-20', rot: -18, depth: 1.1, blur: false },
      { src: '/assets/botanicals/botanical_wildflowers.png', pos: 'bottom-[10%] left-[3%]', size: 'w-24 sm:w-32', rot: -20, depth: 1.8, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'bottom-[6%] left-[25%]', size: 'w-13 sm:w-16', rot: 16, depth: 1.2, blur: false },
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'top-[19%] right-[15%]', size: 'w-15 sm:w-20', rot: -22, depth: 1.1, blur: false, mobile: true },
      { src: '/assets/honeycomb_luxury.png', pos: 'top-[37%] right-[3%]', size: 'w-20 sm:w-28 lg:w-34', rot: 14, depth: 1.7, blur: false },
      { src: '/assets/botanicals/botanical_marigold_accent.png', pos: 'top-[64%] right-[14%]', size: 'w-12 sm:w-15', rot: 38, depth: 0.9, blur: true },
      { src: '/assets/botanicals/botanical_wildflowers.png', pos: 'bottom-[11%] right-[6%]', size: 'w-22 sm:w-28', rot: 28, depth: 1.6, blur: true, mobile: true },
      { src: '/assets/botanicals/botanical_chamomile.png', pos: 'bottom-[5%] right-[26%]', size: 'w-13 sm:w-16', rot: -24, depth: 1.2, blur: true }
    ]
  }
];
