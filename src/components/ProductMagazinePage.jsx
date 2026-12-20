import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Leaf,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles
} from 'lucide-react';
import { ZEMZAMI_CATALOG_PRODUCTS } from '../data/catalogProducts';

export default function ProductMagazinePage({ product, onBack, onSelectProduct }) {
  const products = ZEMZAMI_CATALOG_PRODUCTS;
  const currentIndex = useMemo(
    () => Math.max(0, products.findIndex((p) => p.id === product.id)),
    [products, product.id]
  );

  const [formatIdx, setFormatIdx] = useState(product.defaultFormatIndex || 0);

  // Reset selected format & scroll smoothly to top whenever product changes
  useEffect(() => {
    setFormatIdx(product.defaultFormatIndex || 0);
    if (window.__lenis && typeof window.__lenis.scrollTo === 'function') {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [product]);

  // Keyboard navigation: Escape goes back, ArrowLeft/ArrowRight flips magazine pages
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onBack();
      } else if (e.key === 'ArrowRight') {
        const next = products[(currentIndex + 1) % products.length];
        onSelectProduct(next.id);
      } else if (e.key === 'ArrowLeft') {
        const prev = products[(currentIndex - 1 + products.length) % products.length];
        onSelectProduct(prev.id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, onBack, onSelectProduct, products]);

  const fmt = product.formats[formatIdx] || product.formats[0];
  const prevProduct = products[(currentIndex - 1 + products.length) % products.length];
  const nextProduct = products[(currentIndex + 1) % products.length];

  // Pick 4 companion products to display in the magazine bottom index
  const companionProducts = useMemo(() => {
    const list = [];
    for (let step = 1; step <= 4; step += 1) {
      list.push(products[(currentIndex + step) % products.length]);
    }
    return list;
  }, [currentIndex, products]);

  const isTea = product.id === 'the-4011';
  const isPetitAbi = product.id === 'petit-abi';
  const isTin = product.id === 'boite';

  const tipHeading = isTea
    ? 'Art de la préparation'
    : isPetitAbi
      ? 'Idée goûter'
      : 'Conseil de dégustation';

  const issueNumber = String(currentIndex + 1).padStart(2, '0');
  const totalCount = String(products.length).padStart(2, '0');

  const maxHeroPx = 370;
  const heroImgPx = Math.round(maxHeroPx * (fmt.relH || 1));

  // Decorative steady botanicals for the studio portrait arch
  const primaryBotanical = product.modalBotanical || product.botanicals?.[0]?.src;
  const secondaryBotanical =
    product.botanicals?.find((b) => b.src && b.src !== primaryBotanical)?.src || primaryBotanical;

  return (
    <div className="min-h-screen bg-[#fffdf7] text-[#29221d] selection:bg-amber-200/70">
      {/* ================= STICKY EDITORIAL MAGAZINE MASTHEAD ================= */}
      <header
        className="sticky top-0 z-40 bg-[#fffdf7]/92 backdrop-blur-md border-b"
        style={{ borderColor: `${product.theme.ink}18` }}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-12 h-16 sm:h-[72px] flex items-center justify-between gap-3">
          {/* Left: Return Button + Brand Emblem */}
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <button
              type="button"
              onClick={() => onBack()}
              style={{
                color: product.theme.ink,
                borderColor: `${product.theme.ink}28`
              }}
              className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full border bg-white/90 hover:bg-white text-xs sm:text-[13px] font-semibold transition-colors shadow-2xs cursor-pointer shrink-0"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Retour</span>
            </button>

            <button
              type="button"
              onClick={() => onBack()}
              aria-label="Maison ZEMZAMI Accueil"
              className="hidden sm:inline-flex items-center cursor-pointer shrink-0"
            >
              <img
                src="/assets/zemzami_logo.png"
                alt="Maison ZEMZAMI"
                className="h-8 w-auto object-contain"
                draggable={false}
              />
            </button>
          </div>

          {/* Center: Editorial Folio Masthead */}
          <div className="hidden md:flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.24em] text-stone-500">
            <span>Maison Zemzami</span>
            <span className="w-1 h-1 rounded-full bg-amber-500/70" />
            <span>Édition 2026</span>
            <span className="w-1 h-1 rounded-full bg-amber-500/70" />
            <span style={{ color: product.theme.accent }}>{product.page}</span>
          </div>

          {/* Right: Magazine Page-Turn Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <span className="text-[11px] font-bold tracking-[0.18em] text-stone-400 mr-1 hidden xs:inline">
              {issueNumber} / {totalCount}
            </span>
            <button
              type="button"
              onClick={() => onSelectProduct(prevProduct.id)}
              aria-label={`Produit précédent : ${prevProduct.name}`}
              title={prevProduct.name}
              style={{ borderColor: `${product.theme.ink}24`, color: product.theme.ink }}
              className="w-9 h-9 rounded-full border bg-white/90 hover:bg-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectProduct(nextProduct.id)}
              aria-label={`Produit suivant : ${nextProduct.name}`}
              title={nextProduct.name}
              style={{ borderColor: `${product.theme.ink}24`, color: product.theme.ink }}
              className="w-9 h-9 rounded-full border bg-white/90 hover:bg-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* ================= HERO MAGAZINE COVER SPREAD ================= */}
      <section
        className="relative overflow-hidden pt-8 pb-16 sm:pt-12 sm:pb-24 lg:pt-16 lg:pb-28"
        style={{
          backgroundColor: product.theme.bg,
          backgroundImage: `
            radial-gradient(ellipse 88% 72% at 68% 46%, ${product.theme.spotlight} 0%, transparent 72%),
            radial-gradient(ellipse 56% 52% at 12% 24%, ${product.theme.orbA} 0%, transparent 74%),
            radial-gradient(ellipse 54% 48% at 90% 74%, ${product.theme.orbB} 0%, transparent 74%),
            linear-gradient(180deg, ${product.theme.bg} 0%, ${product.theme.bgBottom}88 86%, #fffdf7 100%)
          `
        }}
      >
        <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8 lg:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT COLUMN: Editorial Magazine Feature Copy */}
            <motion.div
              key={`copy-${product.id}`}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 order-2 lg:order-1 space-y-6"
            >
              {/* Issue Kicker */}
              <div className="flex flex-wrap items-center gap-3">
                <span
                  style={{
                    color: product.theme.accent,
                    borderColor: `${product.theme.accent}35`
                  }}
                  className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/75 border text-[10.5px] font-bold uppercase tracking-[0.22em]"
                >
                  <span>N° {issueNumber}</span>
                  <span>&bull;</span>
                  <span>{product.category}</span>
                </span>
                <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-stone-500">
                  Depuis 1960
                </span>
              </div>

              {/* Editorial Title + Arabic Signature */}
              <div>
                <h1
                  style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
                  className="text-4xl sm:text-5xl lg:text-[3.9rem] font-semibold leading-[1.03] tracking-tight"
                >
                  {product.name}
                </h1>
                <p
                  dir="rtl"
                  style={{ color: product.theme.accent }}
                  className="text-2xl sm:text-[1.75rem] font-bold mt-2 tracking-wide"
                >
                  {product.arabic}
                </p>
              </div>

              {/* Editorial Lead Paragraph */}
              <p
                style={{ borderColor: `${product.theme.accent}66` }}
                className="text-[15.5px] sm:text-[17px] text-stone-700 leading-[1.82] pl-4 sm:pl-5 border-l-2 max-w-xl"
              >
                {product.description}
              </p>

              {/* Interactive Real-Format Selector */}
              <div className="pt-2 space-y-3">
                <div className="flex items-center justify-between max-w-md">
                  <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-stone-500">
                    Formats disponibles
                  </span>
                  <span
                    style={{ color: product.theme.ink }}
                    className="text-xs font-semibold opacity-75"
                  >
                    {fmt.container}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2.5">
                  {product.formats.map((f, i) => {
                    const selected = i === formatIdx;
                    return (
                      <button
                        key={`${product.id}-${f.weight}-${f.container}`}
                        type="button"
                        onClick={() => setFormatIdx(i)}
                        style={
                          selected
                            ? {
                                backgroundColor: product.theme.ink,
                                color: '#fffdf7',
                                borderColor: product.theme.ink
                              }
                            : {
                                color: product.theme.ink,
                                borderColor: `${product.theme.ink}2e`
                              }
                        }
                        className={`px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-[13px] font-bold border transition-all cursor-pointer ${
                          selected
                            ? 'shadow-md'
                            : 'bg-white/80 hover:bg-white'
                        }`}
                      >
                        {f.weight}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quiet Editorial Links (Pure Vitrine — Zero e-commerce clutter!) */}
              <div className="pt-3 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onBack('#points-de-vente')}
                  style={{ backgroundColor: product.theme.ink }}
                  className="inline-flex items-center gap-2 px-5 py-3 rounded-full text-xs sm:text-[13px] font-semibold text-[#fffdf7] hover:opacity-92 transition-opacity shadow-md cursor-pointer"
                >
                  <MapPin className="w-3.5 h-3.5 text-amber-300" />
                  <span>Trouver en grandes surfaces</span>
                </button>
                <a
                  href="/catalogue/Catalogue_ZEMZAMI_2026.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    color: product.theme.ink,
                    borderColor: `${product.theme.ink}30`
                  }}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full border bg-white/80 hover:bg-white text-xs sm:text-[13px] font-semibold transition-colors"
                >
                  <span>Catalogue 2026 (PDF)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>

            {/* RIGHT COLUMN: Luxury Magazine Studio Arch Portrait (100% Steady / Tabet!) */}
            <div className="lg:col-span-6 order-1 lg:order-2 flex justify-center">
              <div
                className="relative w-full max-w-[490px] rounded-[34px] sm:rounded-[44px] border border-white/85 px-6 pt-8 pb-7 sm:px-10 sm:pt-12 sm:pb-9 flex flex-col items-center justify-end shadow-[0_26px_64px_rgba(48,20,8,0.09)] overflow-hidden"
                style={{
                  background: `radial-gradient(circle 340px at 50% 46%, rgba(255,255,255,0.92) 0%, ${product.theme.bg}d8 68%, ${product.theme.bgBottom}80 100%)`
                }}
              >
                {/* Subtle Editorial Folio Watermark */}
                <span
                  aria-hidden="true"
                  style={{ fontFamily: 'var(--font-editorial)', color: `${product.theme.ink}10` }}
                  className="absolute top-4 left-6 text-6xl sm:text-7xl font-semibold leading-none select-none pointer-events-none"
                >
                  {issueNumber}
                </span>

                {/* Steady Framed Botanical Accents */}
                {primaryBotanical && (
                  <img
                    src={primaryBotanical}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="absolute bottom-14 -left-3 sm:left-2 w-28 sm:w-36 h-auto object-contain opacity-88 pointer-events-none select-none -rotate-12 z-0"
                    style={{ filter: 'drop-shadow(0 14px 18px rgba(38, 18, 6, 0.14))' }}
                  />
                )}
                {secondaryBotanical && (
                  <img
                    src={secondaryBotanical}
                    alt=""
                    aria-hidden="true"
                    draggable={false}
                    className="absolute top-8 -right-2 sm:right-3 w-20 sm:w-28 h-auto object-contain opacity-75 pointer-events-none select-none rotate-18 z-0"
                    style={{ filter: 'drop-shadow(0 12px 16px rgba(38, 18, 6, 0.12))' }}
                  />
                )}

                {/* Real Photographed Product Packshot */}
                <div className="relative z-10 h-[285px] sm:h-[375px] w-full flex items-end justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`${product.id}-${fmt.weight}-${fmt.container}`}
                      initial={{ opacity: 0, y: 12, scale: 0.94 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -10, scale: 0.95 }}
                      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                      className="flex items-end justify-center"
                    >
                      <img
                        src={fmt.image}
                        alt={`${product.name} — ${fmt.weight} (${fmt.container})`}
                        draggable={false}
                        style={{
                          height: `${heroImgPx}px`,
                          maxHeight: '360px',
                          filter:
                            'drop-shadow(0 26px 28px rgba(48, 20, 6, 0.24)) drop-shadow(0 6px 10px rgba(48, 20, 6, 0.12))'
                        }}
                        className="w-auto max-w-[270px] sm:max-w-[320px] object-contain select-none"
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Soft Studio Pedestal Shadow */}
                <div
                  aria-hidden="true"
                  className="w-44 h-5 rounded-full mt-1 pointer-events-none opacity-45"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(45,18,6,0.58) 0%, rgba(45,18,6,0.16) 50%, transparent 76%)'
                  }}
                />

                {/* Clean Active Format Caption */}
                <div className="relative z-10 mt-3 text-center">
                  <span
                    style={{ color: product.theme.ink }}
                    className="inline-block px-4 py-1 rounded-full bg-white/75 text-[11px] font-bold uppercase tracking-[0.18em]"
                  >
                    {fmt.container} &bull; {fmt.weight.replace(' · PET', '')}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SENSORY PROFILE & SPECS (MAGAZINE 3-COLUMN STRIP) ================= */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
        <div
          className="border-y py-8 sm:py-10 grid grid-cols-1 sm:grid-cols-3 gap-8 sm:gap-0 sm:divide-x"
          style={{
            borderColor: `${product.theme.ink}1c`,
            '--tw-divide-opacity': 1
          }}
        >
          {product.specs.map((spec, idx) => (
            <div
              key={`${product.id}-spec-${spec.label}`}
              className="sm:px-8 first:sm:pl-0 last:sm:pr-0 space-y-2"
              style={{ borderColor: `${product.theme.ink}18` }}
            >
              <div className="flex items-center gap-2.5">
                <span
                  style={{ color: product.theme.accent }}
                  className="text-[11px] font-bold tracking-[0.2em]"
                >
                  0{idx + 1}
                </span>
                <span className="text-[11px] font-bold uppercase tracking-[0.22em] text-stone-400">
                  {spec.label}
                </span>
              </div>
              <p
                style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
                className="text-2xl sm:text-[1.75rem] font-semibold leading-snug"
              >
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= COMPLETE FORMATS FAMILY LINEUP (CATALOGUE SPREAD) ================= */}
      {product.formats.length > 1 && (
        <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-8 sm:py-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span
                style={{ color: product.theme.accent }}
                className="block text-[11px] font-bold uppercase tracking-[0.24em] mb-1.5"
              >
                La Famille de Formats
              </span>
              <h2
                style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
                className="text-3xl sm:text-4xl font-semibold tracking-tight"
              >
                Choisissez votre format
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-stone-500 max-w-sm">
              Cliquez sur un format pour l&apos;observer en détail dans le portrait ci-dessus.
            </p>
          </div>

          <div
            className="rounded-[30px] border p-6 sm:p-10"
            style={{
              backgroundColor: `${product.theme.bg}aa`,
              borderColor: `${product.theme.ink}16`
            }}
          >
            <div className="grid grid-cols-2 md:grid-cols-4 gap-5 sm:gap-8 items-end justify-items-center">
              {product.formats.map((f, idx) => {
                const isSelected = idx === formatIdx;
                const thumbPx = Math.round(185 * (f.relH || 1));
                return (
                  <button
                    key={`lineup-${product.id}-${f.weight}-${f.container}`}
                    type="button"
                    onClick={() => setFormatIdx(idx)}
                    style={{
                      borderColor: isSelected ? product.theme.ink : 'transparent',
                      backgroundColor: isSelected ? 'rgba(255,255,255,0.92)' : 'rgba(255,255,255,0.45)'
                    }}
                    className="w-full rounded-3xl border-2 px-4 pt-6 pb-5 flex flex-col items-center justify-end transition-all hover:bg-white/85 cursor-pointer"
                  >
                    <div className="h-[190px] flex items-end justify-center w-full">
                      <img
                        src={f.image}
                        alt={`${product.name} ${f.weight}`}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        style={{
                          height: `${thumbPx}px`,
                          maxHeight: '185px',
                          filter: 'drop-shadow(0 14px 16px rgba(48, 20, 6, 0.18))'
                        }}
                        className="w-auto object-contain select-none"
                      />
                    </div>
                    <span
                      style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
                      className="text-xl sm:text-2xl font-bold mt-4 leading-none"
                    >
                      {f.weight.replace(' · PET', '')}
                    </span>
                    <span className="text-[11px] font-medium text-stone-500 mt-1 text-center">
                      {f.container}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ================= EDITORIAL FEATURE SPREAD: TASTING NOTE & SAVOIR-FAIRE ================= */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 py-10 sm:py-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
          {/* LEFT: Editorial Pull-Quote Card (Tasting Tip / Ritual) */}
          <div
            className="lg:col-span-7 rounded-[30px] sm:rounded-[36px] p-7 sm:p-11 text-[#fffaf0] relative overflow-hidden flex flex-col justify-between gap-8 shadow-[0_22px_54px_rgba(44,12,14,0.18)]"
            style={{
              background: 'linear-gradient(142deg, #431013 0%, #631b1f 54%, #310a0d 100%)'
            }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full opacity-25"
              style={{
                background: 'radial-gradient(circle, rgba(246, 185, 59, 0.72) 0%, transparent 70%)'
              }}
            />

            <div className="relative z-10 space-y-5">
              <div className="inline-flex items-center gap-2 text-amber-300 text-[11px] font-bold uppercase tracking-[0.24em]">
                <Sparkles className="w-3.5 h-3.5" />
                <span>{tipHeading}</span>
              </div>

              <blockquote
                style={{ fontFamily: 'var(--font-editorial)' }}
                className="text-2xl sm:text-3xl lg:text-[2.15rem] italic font-medium leading-[1.32] text-[#fffaf0]"
              >
                &laquo;&nbsp;{product.tip}&nbsp;&raquo;
              </blockquote>
            </div>

            <div className="relative z-10 pt-5 border-t border-amber-200/18 flex flex-wrap items-center justify-between gap-3 text-xs text-amber-100/75">
              <span>Maison ZEMZAMI · Savoir-faire marocain depuis 1960</span>
              <span dir="rtl" className="font-bold text-amber-300 text-sm">
                الزمزامي
              </span>
            </div>
          </div>

          {/* RIGHT: Authentic Quality & Conservation Editorial Card (Catalogue p. 02) */}
          <div
            className="lg:col-span-5 rounded-[30px] sm:rounded-[36px] p-7 sm:p-9 border flex flex-col justify-between gap-6"
            style={{
              backgroundColor: `${product.theme.bg}cc`,
              borderColor: `${product.theme.ink}18`
            }}
          >
            {isTea ? (
              <div className="space-y-3.5">
                <div
                  style={{ color: product.theme.accent }}
                  className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em]"
                >
                  <Leaf className="w-4 h-4" />
                  <span>Sélection Chaâra Supérieure</span>
                </div>
                <h3
                  style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
                  className="text-2xl sm:text-[1.75rem] font-semibold leading-tight"
                >
                  L&apos;art du thé à la menthe marocain
                </h3>
                <p className="text-sm text-stone-700 leading-relaxed">
                  Un thé vert de Chine finement sélectionné pour offrir une liqueur claire, une
                  mousse généreuse et un parfum authentique qui accompagne naturellement nos miels.
                </p>
                <p dir="rtl" style={{ color: product.theme.accent }} className="text-sm font-bold">
                  شاي الصين الأخضر شعرة جودة رفيعة
                </p>
              </div>
            ) : (
              <div className="space-y-3.5">
                <div
                  style={{ color: product.theme.accent }}
                  className="inline-flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.22em]"
                >
                  <Droplets className="w-4 h-4" />
                  <span>Bon à savoir</span>
                </div>
                <h3
                  style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
                  className="text-2xl sm:text-[1.75rem] font-semibold leading-tight"
                >
                  Votre miel cristallise ?
                </h3>
                <p className="text-sm text-stone-700 leading-relaxed">
                  C&apos;est un phénomène 100 % naturel et un véritable signe d&apos;authenticité.
                  Pour le retrouver liquide, chauffez délicatement le pot au bain-marie sans dépasser
                  40&nbsp;°C.
                </p>
                {isTin && (
                  <p className="text-xs text-stone-600 leading-relaxed">
                    Refermez bien la boîte métal après usage et conservez-la à l&apos;abri de
                    l&apos;humidité et de la chaleur.
                  </p>
                )}
                {isPetitAbi && (
                  <p className="text-xs font-semibold text-stone-700 leading-relaxed">
                    Note : le miel ne convient pas aux enfants de moins d&apos;un an.
                  </p>
                )}
                <p dir="rtl" style={{ color: product.theme.accent }} className="text-sm font-bold">
                  تبلور العسل ظاهرة طبيعية
                </p>
              </div>
            )}

            <ul className="space-y-2.5 pt-4 border-t border-stone-900/10 text-xs sm:text-[13px] font-semibold text-stone-700">
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="w-4 h-4 shrink-0" style={{ color: product.theme.accent }} />
                <span>Conditionné sous autorisation sanitaire</span>
              </li>
              <li className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 shrink-0" style={{ color: product.theme.accent }} />
                <span>{isTea ? 'Origine Chine · Qualité Chaâra' : '100 % pur, naturel et authentique'}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 shrink-0" style={{ color: product.theme.accent }} />
                <span>Disponible dans les grandes surfaces au Maroc</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* ================= MAGAZINE BOTTOM INDEX: DÉCOUVRIR AUSSI ================= */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 lg:px-12 pt-8 pb-16 sm:pt-12 sm:pb-20">
        <div className="flex items-end justify-between gap-4 mb-8">
          <div>
            <span className="block text-[11px] font-bold uppercase tracking-[0.24em] text-amber-700 mb-1">
              Poursuivre la découverte
            </span>
            <h2
              style={{ fontFamily: 'var(--font-editorial)' }}
              className="text-3xl sm:text-4xl font-semibold text-[#4a1414]"
            >
              Aussi dans la gamme Zemzami
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onBack()}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-[#6b1d1d] hover:opacity-75 transition-opacity cursor-pointer"
          >
            <span>Voir toute la gamme</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {companionProducts.map((item) => (
            <button
              key={`more-${item.id}`}
              type="button"
              onClick={() => onSelectProduct(item.id)}
              style={{
                backgroundColor: item.theme.bg,
                borderColor: `${item.theme.ink}16`
              }}
              className="group rounded-[26px] border p-4 sm:p-6 text-left flex flex-col justify-between gap-4 transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="h-[150px] sm:h-[185px] w-full flex items-center justify-center">
                <img
                  src={item.image}
                  alt={item.name}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  style={{ filter: 'drop-shadow(0 14px 16px rgba(48, 20, 6, 0.16))' }}
                  className="max-h-[145px] sm:max-h-[175px] w-auto object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div>
                <span
                  style={{ color: item.theme.accent }}
                  className="block text-[10px] font-bold uppercase tracking-[0.18em] mb-1"
                >
                  {item.page}
                </span>
                <h3
                  style={{ fontFamily: 'var(--font-editorial)', color: item.theme.ink }}
                  className="text-lg sm:text-xl font-semibold leading-tight"
                >
                  {item.name}
                </h3>
                <span
                  dir="rtl"
                  style={{ color: item.theme.accent }}
                  className="block text-xs sm:text-sm font-bold mt-0.5"
                >
                  {item.arabic}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ================= COMPACT EDITORIAL COLOPHON FOOTER ================= */}
      <footer className="bg-[#140708] text-amber-100/80 py-10 sm:py-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <img
              src="/assets/zemzami_logo.png"
              alt="Maison ZEMZAMI"
              className="h-10 w-auto object-contain"
              draggable={false}
            />
            <div className="text-xs text-amber-100/65">
              <p className="font-semibold text-amber-50">Maison ZEMZAMI · Depuis 1960</p>
              <p>Miels authentiques du Maroc &amp; Thé vert 4011</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6 text-xs font-medium">
            <a
              href="tel:+212661998674"
              className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>06 61 99 86 74</span>
            </a>
            <a
              href="tel:+212661236973"
              className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-amber-400" />
              <span>06 61 23 69 73</span>
            </a>
            <a
              href="mailto:Foodprocess.zemzami@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-amber-300 transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-amber-400" />
              <span>Foodprocess.zemzami@gmail.com</span>
            </a>
          </div>

          <button
            type="button"
            onClick={() => onBack()}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 hover:bg-amber-400 hover:text-[#2a080a] text-xs font-semibold text-amber-100 transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Retour au site</span>
          </button>
        </div>
      </footer>
    </div>
  );
}
