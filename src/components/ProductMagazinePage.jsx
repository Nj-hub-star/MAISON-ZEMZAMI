import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowLeft, ChevronLeft, ChevronRight, Mail, Phone } from 'lucide-react';
import { ZEMZAMI_CATALOG_PRODUCTS } from '../data/catalogProducts';

export default function ProductMagazinePage({ product, onBack, onSelectProduct }) {
  const products = ZEMZAMI_CATALOG_PRODUCTS;
  const currentIndex = useMemo(
    () => Math.max(0, products.findIndex((p) => p.id === product.id)),
    [products, product.id]
  );

  const [formatIdx, setFormatIdx] = useState(product.defaultFormatIndex || 0);

  // Reset format & scroll cleanly to top whenever switching product pages
  useEffect(() => {
    setFormatIdx(product.defaultFormatIndex || 0);
    if (window.__lenis && typeof window.__lenis.scrollTo === 'function') {
      window.__lenis.scrollTo(0, { immediate: true });
    } else {
      window.scrollTo(0, 0);
    }
  }, [product]);

  // Preload alternate format packshots of the current product for instant switching
  useEffect(() => {
    product.formats.forEach((f) => {
      if (!f.image) return;
      const img = new window.Image();
      img.decoding = 'async';
      img.src = f.image;
    });
  }, [product]);

  // Keyboard support: Escape returns home, arrows flip magazine pages
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        onBack();
      } else if (e.key === 'ArrowRight') {
        onSelectProduct(products[(currentIndex + 1) % products.length].id);
      } else if (e.key === 'ArrowLeft') {
        onSelectProduct(products[(currentIndex - 1 + products.length) % products.length].id);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [currentIndex, onBack, onSelectProduct, products]);

  // Clicking a size photo in the bottom gallery selects it AND smoothly scrolls back up to showcase it
  const handleSelectFormatFromGallery = useCallback((idx) => {
    setFormatIdx(idx);
    if (window.__lenis && typeof window.__lenis.scrollTo === 'function') {
      window.__lenis.scrollTo(0, { duration: 0.62 });
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, []);

  const fmt = product.formats[formatIdx] || product.formats[0];
  const prevProduct = products[(currentIndex - 1 + products.length) % products.length];
  const nextProduct = products[(currentIndex + 1) % products.length];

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

  // Relative percentage height inside the unclipped studio stage (NEVER clips the lid!)
  const relHeightPct = Math.max(52, Math.min(100, Math.round((fmt.relH || 1) * 100)));
  const accentBotanical = product.modalBotanical || product.botanicals?.[0]?.src;
  const eyebrowColor = product.theme.eyebrow || product.theme.accent;

  return (
    <article className="min-h-screen bg-[#fcf9f2] text-[#2a1710] selection:bg-amber-200/70">
      {/* ================= MINIMALIST MAGAZINE MASTHEAD ================= */}
      <header
        className="sticky top-0 z-40 bg-[#fcf9f2]/96 border-b"
        style={{ borderColor: `${product.theme.ink}18` }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-8 h-14 sm:h-16 grid grid-cols-3 items-center">
          {/* Left: Clean editorial back link */}
          <div className="flex items-center justify-start">
            <button
              type="button"
              onClick={() => onBack()}
              style={{ color: product.theme.ink }}
              className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-semibold tracking-wide hover:opacity-70 transition-opacity cursor-pointer py-1.5 pr-2"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Retour</span>
            </button>
          </div>

          {/* Center: Clean ZEMZAMI emblem */}
          <div className="flex items-center justify-center">
            <button
              type="button"
              onClick={() => onBack()}
              aria-label="ZEMZAMI"
              className="cursor-pointer"
            >
              <img
                src="/assets/zemzami_logo.webp"
                alt="ZEMZAMI"
                width={801}
                height={530}
                className="h-7 sm:h-8 w-auto object-contain"
                draggable={false}
              />
            </button>
          </div>

          {/* Right: Clean Prev / Next Product Arrows */}
          <div className="flex items-center justify-end gap-1.5 sm:gap-2">
            <button
              type="button"
              onClick={() => onSelectProduct(prevProduct.id)}
              aria-label={`Produit précédent : ${prevProduct.name}`}
              title={prevProduct.name}
              style={{ color: product.theme.ink, borderColor: `${product.theme.ink}26` }}
              className="w-8 h-8 rounded-full border bg-white/85 hover:bg-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onSelectProduct(nextProduct.id)}
              aria-label={`Produit suivant : ${nextProduct.name}`}
              title={nextProduct.name}
              style={{ color: product.theme.ink, borderColor: `${product.theme.ink}26` }}
              className="w-8 h-8 rounded-full border bg-white/85 hover:bg-white flex items-center justify-center transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* ================= EDITORIAL COVER SPREAD (UNCLIPPED & LUMINOUS) ================= */}
      <section
        className="relative pt-7 pb-12 sm:pt-12 sm:pb-16 lg:pt-16 lg:pb-24"
        style={{
          backgroundColor: product.theme.bg,
          backgroundImage: `
            radial-gradient(ellipse 80% 66% at 64% 42%, ${product.theme.spotlight} 0%, transparent 72%),
            radial-gradient(ellipse 54% 48% at 10% 18%, ${product.theme.orbA} 0%, transparent 75%),
            radial-gradient(ellipse 54% 46% at 92% 72%, ${product.theme.orbB} 0%, transparent 75%),
            radial-gradient(ellipse 46% 36% at 54% 82%, ${product.theme.orbC || product.theme.orbA} 0%, transparent 74%),
            linear-gradient(180deg, ${product.theme.bg} 0%, ${product.theme.bgBottom}68 78%, #fcf9f2 100%)
          `
        }}
      >
        <div className="max-w-6xl mx-auto px-5 sm:px-8">
          {/* Mobile-only clean centered Magazine Header ABOVE the product */}
          <div className="lg:hidden text-center mb-6 space-y-1.5">
            <p
              style={{ color: eyebrowColor }}
              className="text-[10.5px] font-bold uppercase tracking-[0.26em]"
            >
              {product.category}
            </p>
            <h1
              style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
              className="text-[2.2rem] sm:text-5xl font-semibold leading-[1.06] tracking-tight"
            >
              {product.name}
            </h1>
            <p
              dir="rtl"
              style={{ color: product.theme.accent }}
              className="text-lg sm:text-xl font-bold tracking-wide"
            >
              {product.arabic}
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center">
            {/* STUDIO PRODUCT STAGE — Frameless, airy, 100% UNCLIPPED with real 3D physical studio grounding */}
            <div className="lg:col-span-6 lg:order-2 flex flex-col items-center">
              <div className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[460px] h-[265px] sm:h-[335px] lg:h-[435px] flex items-end justify-center px-6 pt-3 pb-0">
                {/* Soft sunlit studio backlight directly behind the glass jar */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-6 inset-y-4 rounded-full opacity-85"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 52%, rgba(255,255,255,0.95) 0%, rgba(255,252,244,0.45) 45%, transparent 72%)'
                  }}
                />

                {/* Single tasteful botanical sprig tucked gently beside the jar base */}
                {accentBotanical && (
                  <img
                    src={accentBotanical}
                    alt=""
                    aria-hidden="true"
                    decoding="async"
                    draggable={false}
                    className="pointer-events-none select-none absolute bottom-1 left-3 sm:left-6 w-20 sm:w-28 lg:w-32 h-auto object-contain opacity-92 -rotate-12 z-0"
                  />
                )}

                {/* Real Studio-Mastered Product Packshot — guaranteed 100% visible, zero top clipping */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${product.id}-${fmt.weight}-${fmt.container}`}
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -6, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                    className="relative z-10 h-full w-full flex items-end justify-center"
                  >
                    <img
                      src={fmt.image}
                      alt={`${product.name} — ${fmt.weight} (${fmt.container})`}
                      width={fmt.width}
                      height={fmt.height}
                      decoding="async"
                      draggable={false}
                      style={{
                        height: `${relHeightPct}%`,
                        maxHeight: '100%'
                      }}
                      className="w-auto max-w-[82%] object-contain object-bottom select-none zemzami-jar-studio"
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* 3-Layer Physical Studio Counter Grounding (Contact Crease + Honey Caustic Glow + Subtle Mirror Reflection) */}
              <div
                aria-hidden="true"
                className="relative w-full max-w-[360px] sm:max-w-[420px] lg:max-w-[460px] flex flex-col items-center pointer-events-none -mt-1.5"
              >
                {/* Layer 1: Tight dark ambient-occlusion contact crease hugging the glass base */}
                <div
                  className="w-36 sm:w-44 h-2.5 rounded-full relative z-20"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(26,9,2,0.62) 0%, rgba(48,18,4,0.24) 48%, transparent 76%)'
                  }}
                />
                {/* Layer 2: Soft directional studio cast shadow + warm honey caustic bounce */}
                <div
                  className="w-56 sm:w-68 h-6 -mt-2 rounded-full relative z-10 opacity-80"
                  style={{
                    background: `radial-gradient(ellipse at center, ${product.theme.halo || 'rgba(45,18,6,0.42)'} 0%, rgba(45,18,6,0.16) 46%, transparent 76%)`
                  }}
                />
                {/* Layer 3: Subtle polished marble/studio surface reflection aligned pixel-for-pixel with jar base */}
                <div className="relative z-0 -mt-3.5 h-10 sm:h-12 lg:h-16 w-full overflow-hidden flex items-start justify-center">
                  <div className="w-full h-[265px] sm:h-[335px] lg:h-[435px] px-6 flex items-start justify-center">
                    <img
                      src={fmt.image}
                      alt=""
                      width={fmt.width}
                      height={fmt.height}
                      decoding="async"
                      draggable={false}
                      style={{
                        height: `${relHeightPct}%`,
                        maxHeight: '100%'
                      }}
                      className="w-auto max-w-[82%] object-contain object-bottom zemzami-jar-reflection"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* EDITORIAL COPY & FORMATS COLUMN */}
            <motion.div
              key={`copy-${product.id}`}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
              className="lg:col-span-6 lg:order-1 space-y-6 text-center lg:text-left"
            >
              {/* Desktop Editorial Masthead + Title */}
              <div className="hidden lg:block space-y-3">
                <div className="flex items-center gap-3 text-[11px] font-bold uppercase tracking-[0.26em]">
                  <span style={{ color: eyebrowColor }}>{product.category}</span>
                  <span className="text-stone-400">&bull;</span>
                  <span className="text-[#5e483c]">ZEMZAMI · 1960</span>
                </div>

                <h1
                  style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
                  className="text-5xl xl:text-[3.85rem] font-semibold leading-[1.04] tracking-tight"
                >
                  {product.name}
                </h1>

                <p
                  dir="rtl"
                  style={{ color: product.theme.accent }}
                  className="text-2xl font-bold tracking-wide"
                >
                  {product.arabic}
                </p>
              </div>

              {/* Thin Hairline Divider */}
              <div
                className="w-14 h-[1.5px] mx-auto lg:mx-0 opacity-55"
                style={{ backgroundColor: product.theme.accent }}
              />

              {/* Editorial Description */}
              <p className="text-[15.5px] sm:text-[17px] text-[#3c2d23] leading-[1.82] max-w-lg mx-auto lg:mx-0">
                {product.description}
              </p>

              {/* Format Selector */}
              <div className="space-y-3 pt-1">
                <p className="text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#6d5748]">
                  Formats disponibles
                </p>
                <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5">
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
                                color: '#fcf9f2',
                                borderColor: product.theme.ink
                              }
                            : {
                                color: product.theme.ink,
                                borderColor: `${product.theme.ink}2e`
                              }
                        }
                        className={`px-4 sm:px-5 py-2 rounded-full text-xs sm:text-[13px] font-semibold border transition-colors cursor-pointer ${
                          selected ? 'shadow-sm' : 'bg-white/80 hover:bg-white'
                        }`}
                      >
                        {f.weight}
                      </button>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================= SENSORY PROFILE — CLEAN PRINT EDITORIAL STRIP ================= */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-6 sm:py-10">
        <div
          className="border-y py-7 sm:py-9 grid grid-cols-1 sm:grid-cols-3 gap-6 sm:gap-8 text-center sm:text-left"
          style={{ borderColor: `${product.theme.ink}1f` }}
        >
          {product.specs.map((spec) => (
            <div key={`${product.id}-spec-${spec.label}`} className="space-y-1.5">
              <span className="block text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#7a6456]">
                {spec.label}
              </span>
              <p
                style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
                className="text-xl sm:text-2xl font-semibold leading-snug"
              >
                {spec.value}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ================= LA FAMILLE DE FORMATS (CLICK PHOTO -> SCROLLS BACK TO TOP!) ================= */}
      {product.formats.length > 1 && (
        <section className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
          <div className="text-center sm:text-left mb-7">
            <span
              style={{ color: eyebrowColor }}
              className="block text-[10.5px] font-bold uppercase tracking-[0.26em] mb-1"
            >
              Échelle des formats
            </span>
            <h2
              style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
              className="text-2xl sm:text-3xl font-semibold"
            >
              Tous les conditionnements
            </h2>
          </div>

          <div
            className="rounded-3xl px-4 py-8 sm:px-10 sm:py-10 border"
            style={{
              background: `linear-gradient(180deg, ${product.theme.bg}d0 0%, ${product.theme.bgBottom}45 100%)`,
              borderColor: `${product.theme.ink}14`
            }}
          >
            <div
              className={`grid gap-6 sm:gap-8 items-end justify-items-center ${
                product.formats.length === 2
                  ? 'grid-cols-2 max-w-lg mx-auto'
                  : product.formats.length === 3
                    ? 'grid-cols-3 max-w-2xl mx-auto'
                    : 'grid-cols-2 sm:grid-cols-4'
              }`}
            >
              {product.formats.map((f, idx) => {
                const isSelected = idx === formatIdx;
                const pct = Math.max(54, Math.min(100, Math.round((f.relH || 1) * 100)));
                return (
                  <button
                    key={`family-${product.id}-${f.weight}-${f.container}`}
                    type="button"
                    onClick={() => handleSelectFormatFromGallery(idx)}
                    aria-label={`Voir le format ${f.weight} (${f.container})`}
                    className="group w-full flex flex-col items-center cursor-pointer focus:outline-none"
                  >
                    <div className="h-[135px] sm:h-[175px] w-full flex items-end justify-center px-2">
                      <img
                        src={f.image}
                        alt={`${product.name} ${f.weight}`}
                        width={f.width}
                        height={f.height}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        style={{
                          height: `${pct}%`,
                          maxHeight: '100%'
                        }}
                        className="w-auto max-w-full object-contain object-bottom transition-transform duration-300 group-hover:-translate-y-1.5 select-none zemzami-jar-studio-sm relative z-10"
                      />
                    </div>

                    {/* Crisp 2-layer physical shelf contact crease + soft studio cast shadow */}
                    <div
                      aria-hidden="true"
                      className="relative flex flex-col items-center w-full -mt-1 pointer-events-none"
                    >
                      <div
                        className="w-16 sm:w-20 h-2 rounded-full"
                        style={{
                          background:
                            'radial-gradient(ellipse at center, rgba(28,10,2,0.58) 0%, rgba(52,22,6,0.22) 48%, transparent 76%)'
                        }}
                      />
                      <div
                        className="w-24 sm:w-28 h-3 -mt-1.5 rounded-full opacity-75"
                        style={{
                          background:
                            'radial-gradient(ellipse at center, rgba(58,24,6,0.26) 0%, rgba(88,42,10,0.08) 52%, transparent 78%)'
                        }}
                      />
                    </div>

                    <div
                      className="mt-3 pt-2.5 w-full max-w-[120px] border-t-2 transition-colors text-center"
                      style={{
                        borderColor: isSelected ? product.theme.ink : 'transparent'
                      }}
                    >
                      <span
                        style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
                        className="block text-lg sm:text-xl font-bold leading-none"
                      >
                        {f.weight.replace(' · PET', '')}
                      </span>
                      <span className="block text-[11px] text-[#5c483c] mt-1">
                        {f.container}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ================= EDITORIAL STORY: TASTING NOTE & SAVOIR-FAIRE ================= */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 py-8 sm:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Deep Royal Burgundy Heritage Pull-Quote */}
          <div
            className="lg:col-span-7 rounded-3xl p-7 sm:p-10 text-[#fdf9f0] flex flex-col justify-between gap-7 shadow-[0_18px_40px_rgba(48,10,14,0.14)]"
            style={{
              background: 'linear-gradient(135deg, #3a0b10 0%, #5c1319 52%, #240608 100%)'
            }}
          >
            <div className="space-y-4">
              <span className="block text-[10.5px] font-bold uppercase tracking-[0.26em] text-[#f2c258]">
                {tipHeading}
              </span>
              <blockquote
                style={{ fontFamily: 'var(--font-editorial)' }}
                className="text-2xl sm:text-[1.95rem] italic font-medium leading-[1.35] text-[#fdf9f0] pl-4 border-l-2 border-[#e5a82e]/75"
              >
                &laquo;&nbsp;{product.tip}&nbsp;&raquo;
              </blockquote>
            </div>

            <div className="pt-4 border-t border-amber-200/15 flex items-center justify-between text-xs text-amber-100/75">
              <span>ZEMZAMI · Depuis 1960</span>
              <span dir="rtl" className="text-[#f2c258] font-bold text-sm">
                الزمزامي
              </span>
            </div>
          </div>

          {/* Minimalist Conservation & Authenticity Editorial Column */}
          <div
            className="lg:col-span-5 rounded-3xl p-7 sm:p-9 border flex flex-col justify-between gap-6 bg-white/80"
            style={{ borderColor: `${product.theme.ink}1a` }}
          >
            {isTea ? (
              <div className="space-y-3">
                <span
                  style={{ color: eyebrowColor }}
                  className="block text-[10.5px] font-bold uppercase tracking-[0.24em]"
                >
                  Qualité Chaâra
                </span>
                <h3
                  style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
                  className="text-2xl font-semibold leading-snug"
                >
                  L&apos;art du thé à la menthe
                </h3>
                <p className="text-sm text-[#433329] leading-[1.75]">
                  Feuilles roulées fines sélectionnées en Chine pour une infusion dorée, généreuse
                  et parfumée, idéale avec les miels de la maison.
                </p>
                <p dir="rtl" style={{ color: product.theme.accent }} className="text-sm font-bold">
                  شاي الصين الأخضر شعرة جودة رفيعة
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                <span
                  style={{ color: eyebrowColor }}
                  className="block text-[10.5px] font-bold uppercase tracking-[0.24em]"
                >
                  Authenticité naturelle
                </span>
                <h3
                  style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
                  className="text-2xl font-semibold leading-snug"
                >
                  Votre miel cristallise ?
                </h3>
                <p className="text-sm text-[#433329] leading-[1.75]">
                  C&apos;est naturel et c&apos;est un signe de pureté. Pour le retrouver liquide,
                  chauffez délicatement le pot au bain-marie, sans dépasser 40&nbsp;°C.
                </p>
                {isTin && (
                  <p className="text-xs text-[#5d4b3f] leading-relaxed">
                    Refermez bien la boîte après usage et conservez-la à l&apos;abri de
                    l&apos;humidité et de la chaleur.
                  </p>
                )}
                {isPetitAbi && (
                  <p className="text-xs font-semibold text-[#4a392e]">
                    Le miel ne convient pas aux enfants de moins d&apos;un an.
                  </p>
                )}
                <p dir="rtl" style={{ color: product.theme.accent }} className="text-sm font-bold">
                  تبلور العسل ظاهرة طبيعية
                </p>
              </div>
            )}

            <div className="pt-4 border-t border-amber-900/12 space-y-1.5 text-xs text-[#4a392e] font-medium">
              <p>&bull; Conditionné sous autorisation sanitaire</p>
              <p>&bull; {isTea ? 'Origine Chine · Qualité supérieure' : 'Miel 100 % pur et naturel'}</p>
              <p>&bull; Disponible en grandes surfaces au Maroc</p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= DISCOVER MORE IN THE COLLECTION ================= */}
      <section className="max-w-6xl mx-auto px-5 sm:px-8 pt-6 pb-16 sm:pt-10 sm:pb-20">
        <div className="flex items-end justify-between mb-7">
          <div>
            <span className="block text-[10.5px] font-bold uppercase tracking-[0.24em] text-[#8a6a4c] mb-1">
              La Collection
            </span>
            <h2
              style={{ fontFamily: 'var(--font-editorial)' }}
              className="text-2xl sm:text-3xl font-semibold text-[#4a1016]"
            >
              Découvrir aussi
            </h2>
          </div>

          <button
            type="button"
            onClick={() => onBack()}
            className="text-xs font-semibold text-[#6e191e] underline underline-offset-4 hover:opacity-75 transition-opacity cursor-pointer"
          >
            Toute la gamme
          </button>
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {companionProducts.map((item) => (
            <button
              key={`more-${item.id}`}
              type="button"
              onClick={() => onSelectProduct(item.id)}
              style={{
                background: `linear-gradient(180deg, ${item.theme.bg}ea 0%, ${item.theme.bgBottom}42 100%)`,
                borderColor: `${item.theme.ink}14`
              }}
              className="group rounded-2xl border p-4 sm:p-6 text-center flex flex-col items-center justify-between gap-4 transition-transform duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="h-[130px] sm:h-[160px] w-full flex flex-col items-center justify-end pt-1">
                <img
                  src={item.image}
                  alt={item.name}
                  width={item.imageWidth}
                  height={item.imageHeight}
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="max-h-[120px] sm:max-h-[148px] max-w-[85%] w-auto object-contain object-bottom transition-transform duration-300 group-hover:scale-105 zemzami-jar-studio-sm relative z-10"
                />
                {/* Crisp physical contact shadow grounding each collection jar */}
                <div
                  aria-hidden="true"
                  className="w-20 sm:w-24 h-2.5 -mt-1 rounded-full pointer-events-none relative z-0"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(28,10,2,0.54) 0%, rgba(56,24,6,0.18) 50%, transparent 78%)'
                  }}
                />
              </div>
              <div>
                <h3
                  style={{ fontFamily: 'var(--font-editorial)', color: item.theme.ink }}
                  className="text-base sm:text-lg font-semibold leading-snug"
                >
                  {item.name}
                </h3>
                <span
                  dir="rtl"
                  style={{ color: item.theme.accent }}
                  className="block text-xs font-bold mt-0.5"
                >
                  {item.arabic}
                </span>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* ================= MINIMAL EDITORIAL FOOTER ================= */}
      <footer className="bg-[#180608] text-amber-100/80 py-9 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-5 text-xs">
          <div className="flex items-center gap-3">
            <img
              src="/assets/zemzami_logo.webp"
              alt="ZEMZAMI"
              width={801}
              height={530}
              className="h-9 w-auto object-contain"
              draggable={false}
            />
            <span>ZEMZAMI · Depuis 1960</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <a href="tel:+212661998674" className="inline-flex items-center gap-1.5 hover:text-[#f2c258]">
              <Phone className="w-3.5 h-3.5 text-[#f2c258]" />
              <span>06 61 99 86 74</span>
            </a>
            <a href="tel:+212661236973" className="inline-flex items-center gap-1.5 hover:text-[#f2c258]">
              <Phone className="w-3.5 h-3.5 text-[#f2c258]" />
              <span>06 61 23 69 73</span>
            </a>
            <a
              href="mailto:Foodprocess.zemzami@gmail.com"
              className="inline-flex items-center gap-1.5 hover:text-[#f2c258]"
            >
              <Mail className="w-3.5 h-3.5 text-[#f2c258]" />
              <span>Foodprocess.zemzami@gmail.com</span>
            </a>
          </div>
        </div>
      </footer>
    </article>
  );
}
