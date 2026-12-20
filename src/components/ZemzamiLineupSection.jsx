import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Leaf, ShieldCheck, Sparkles } from 'lucide-react';
import ZemzamiLineup3D from './ZemzamiLineup3D';

function useIsDesktopMd() {
  const [isMd, setIsMd] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 768 : true
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const update = () => setIsMd(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return isMd;
}

// Equalized mobile lineup heights: all 4 identical-format glass jars match at exact h-[224px]!
const MOBILE_LINEUP_JARS = [
  { id: 'toutes-fleurs', url: '/assets/products/hd_4_toutes_fleurs.png', alt: 'Miel Toutes Fleurs Zemzami', h: 'h-[224px]' },
  { id: 'oranger', url: '/assets/products/hd_3_oranger.png', alt: "Miel d'Oranger Zemzami", h: 'h-[224px]' },
  { id: 'thym', url: '/assets/products/hd_5_thym.png', alt: 'Miel de Thym Zemzami', h: 'h-[224px]' },
  { id: 'eucalyptus', url: '/assets/products/hd_6_eucalyptus.png', alt: "Miel d'Eucalyptus Zemzami", h: 'h-[224px]' },
  { id: 'gingembre', url: '/assets/products/hd_7_gingembre.png', alt: 'Miel au Gingembre Zemzami', h: 'h-[178px]' },
  { id: 'petit-abi', url: '/assets/products/hd_2_petit_abi.png', alt: 'Miel Petit Abi Zemzami', h: 'h-[196px]' },
  { id: 'toutes-fleurs-tin', url: '/assets/products/hd_8_tin.png', alt: 'Miel Boîte Collector Zemzami', h: 'h-[196px]' },
  { id: 'tea-4011', url: '/assets/products/hd_1_4011.png', alt: 'Thé Vert 4011 Zemzami', h: 'h-[168px]' },
  { id: 'portion-20g', url: '/assets/products/hd_9_portion_20g.png', alt: 'Miel Toutes Fleurs Portion 20g Zemzami', h: 'h-[58px]' }
];

function MobileInfiniteLineupStrip({ onOpenProduct }) {
  const scrollerRef = useRef(null);
  const itemRefs = useRef([]);
  const wrapTimerRef = useRef(0);
  const N = MOBILE_LINEUP_JARS.length;
  const loopedJars = [...MOBILE_LINEUP_JARS, ...MOBILE_LINEUP_JARS, ...MOBILE_LINEUP_JARS];

  useEffect(() => {
    const scroller = scrollerRef.current;
    const midFirst = itemRefs.current[N];
    if (!scroller || !midFirst) return undefined;
    const initScroll = () => {
      scroller.scrollLeft = Math.max(0, midFirst.offsetLeft - 24);
    };
    initScroll();
    const tId = setTimeout(initScroll, 80);
    return () => {
      clearTimeout(tId);
      clearTimeout(wrapTimerRef.current);
    };
  }, [N]);

  const handleScroll = () => {
    clearTimeout(wrapTimerRef.current);
    wrapTimerRef.current = setTimeout(() => {
      const scroller = scrollerRef.current;
      const first0 = itemRefs.current[0];
      const first1 = itemRefs.current[N];
      const first2 = itemRefs.current[2 * N];
      if (!scroller || !first0 || !first1 || !first2) return;
      const setW = first1.offsetLeft - first0.offsetLeft;
      if (setW <= 0) return;

      const cur = scroller.scrollLeft;
      if (cur < first1.offsetLeft - setW * 0.35) {
        scroller.style.scrollSnapType = 'none';
        scroller.scrollLeft += setW;
        requestAnimationFrame(() => {
          if (scrollerRef.current) scrollerRef.current.style.scrollSnapType = '';
        });
      } else if (cur > first2.offsetLeft - setW * 0.15) {
        scroller.style.scrollSnapType = 'none';
        scroller.scrollLeft -= setW;
        requestAnimationFrame(() => {
          if (scrollerRef.current) scrollerRef.current.style.scrollSnapType = '';
        });
      }
    }, 120);
  };

  return (
    <div className="w-full">
      <div
        ref={scrollerRef}
        onScroll={handleScroll}
        className="flex items-end gap-6 overflow-x-auto snap-x snap-mandatory px-6 pt-4 pb-6 no-scrollbar"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {loopedJars.map((jar, idx) => (
          <button
            key={`${jar.id}-${idx}`}
            type="button"
            onClick={() => onOpenProduct && onOpenProduct(jar.id)}
            aria-label={jar.alt}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            className="snap-center shrink-0 flex flex-col items-center justify-end bg-transparent border-0 p-0 cursor-pointer focus:outline-none"
            style={{ WebkitTapHighlightColor: 'transparent' }}
          >
            <img
              src={jar.url}
              alt={jar.alt}
              draggable={false}
              loading="lazy"
              decoding="async"
              className={`${jar.h} w-auto object-contain select-none`}
            />
            <div
              aria-hidden="true"
              className="w-24 h-3 -mt-1.5 rounded-full blur-md opacity-40"
              style={{
                background:
                  'radial-gradient(ellipse at center, rgba(62, 32, 8, 0.62) 0%, rgba(92, 48, 12, 0) 75%)'
              }}
            />
          </button>
        ))}
      </div>
    </div>
  );
}

const CATALOG_VALUES = [
  {
    id: 'selection',
    label: 'Sélectionné avec soin depuis 1960',
    icon: Leaf,
    badgeBg: 'bg-amber-400 text-[#5c1916]'
  },
  {
    id: 'sanitaire',
    label: 'Conditionné sous autorisation sanitaire',
    icon: ShieldCheck,
    badgeBg: 'bg-[#6b1d1d] text-amber-100'
  },
  {
    id: 'authentique',
    label: '100 % pur, naturel et authentique',
    icon: Sparkles,
    badgeBg: 'bg-amber-400 text-[#5c1916]'
  }
];

export default function ZemzamiLineupSection({ onOpenProduct }) {
  const sectionRef = useRef(null);
  const isDesktopMd = useIsDesktopMd();
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start']
  });

  const orangeY = useTransform(scrollYProgress, [0, 1], [32, -32]);
  const orangeRotY = useTransform(scrollYProgress, [0, 1], [-8, 8]);
  const orangeRotX = useTransform(scrollYProgress, [0, 1], [5, -5]);
  const combY = useTransform(scrollYProgress, [0, 1], [22, -22]);
  const combRotY = useTransform(scrollYProgress, [0, 1], [9, -9]);
  const combRotX = useTransform(scrollYProgress, [0, 1], [6, -6]);

  return (
    <section
      id="collection"
      ref={sectionRef}
      className="relative bg-transparent pt-20 pb-12 sm:pt-28 sm:pb-20 overflow-hidden"
    >
      {/* PHOTOREALISTIC 3D MOROCCAN ORANGES & BLOSSOMS — Razor-clean cutout with subtle 3D scroll perspective */}
      <motion.div
        style={{ y: orangeY, rotateY: orangeRotY, rotateX: orangeRotX, transformPerspective: 900 }}
        aria-hidden="true"
        className="hidden md:block absolute -left-8 lg:-left-6 xl:left-2 top-2 lg:top-4 z-10 pointer-events-none select-none w-[178px] lg:w-[218px] xl:w-[248px]"
      >
        <div className="relative">
          <motion.img
            initial={{ opacity: 0, scale: 0.92, x: -18 }}
            whileInView={{ opacity: 1, scale: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            src="/assets/orange_cluster_luxury.png"
            alt="Oranges marocaines et fleurs d'oranger 3D"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="relative z-10 w-full h-auto object-contain"
          />
          {/* Subtle realistic ambient contact shadow hugging ONLY the underside of the fruit — ZERO fake white skirt */}
          <div
            className="mx-auto -mt-3 w-[74%] h-4 rounded-full blur-md opacity-30"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(64, 28, 6, 0.72) 0%, rgba(92, 46, 12, 0.22) 52%, transparent 80%)'
            }}
          />
        </div>
      </motion.div>

      {/* Progressive Scroll-Reveal 3-Column Heritage Story (empties -> fills piece by piece!) */}
      <div className="max-w-6xl mx-auto px-6 sm:px-12 relative z-10 mb-10 sm:mb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 text-center lg:text-left space-y-3.5 lg:pl-14 xl:pl-16">
            <motion.h2
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              style={{ fontFamily: 'var(--font-editorial)' }}
              className="text-3xl sm:text-[2.6rem] font-semibold text-[#4a1414] leading-[1.12] tracking-tight"
            >
              Plus qu&apos;un miel, une tradition de famille
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              className="text-stone-600 text-sm sm:text-[15px] leading-relaxed max-w-md mx-auto lg:mx-0"
            >
              Depuis plus de 60 ans, Zemzami accompagne chaque moment de la journée, du
              petit-déjeuner en famille au thé à la menthe, avec un miel vrai et généreux.
            </motion.p>
          </div>

          {/* Center Column: ARCHITECTURAL 3D HONEYCOMB SQUARE — Pure sculptural depth, ZERO artificial glow halo! */}
          <motion.div
            style={{ y: combY, rotateY: combRotY, rotateX: combRotX, transformPerspective: 900 }}
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            whileInView={{ opacity: 1, scale: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-3 flex items-center justify-center"
          >
            <div className="relative w-[205px] sm:w-[232px] lg:w-[252px] select-none pointer-events-none">
              <img
                src="/assets/honeycomb_luxury.png"
                alt="Carré de rayon de miel doré 3D Zemzami"
                loading="lazy"
                decoding="async"
                draggable={false}
                className="relative z-10 w-full h-auto object-contain"
              />
              {/* Crisp natural grounded 3D shadow directly beneath the cube's lower apex — zero edge glow! */}
              <div
                aria-hidden="true"
                className="mx-auto -mt-2 w-[62%] h-4 rounded-full blur-md opacity-32"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(66, 30, 4, 0.78) 0%, rgba(102, 52, 10, 0.24) 55%, transparent 82%)'
                }}
              />
            </div>
          </motion.div>

          {/* Right Column: Staggered 3 ZEMZAMI Quality Pillars */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-4 space-y-4 max-w-sm mx-auto lg:mx-0"
          >
            <p className="text-sm sm:text-[15px] font-semibold text-stone-900 leading-snug text-center lg:text-left">
              La promesse Zemzami dans chaque pot :
            </p>
            <ul className="space-y-3">
              {CATALOG_VALUES.map((val, idx) => {
                const Icon = val.icon;
                return (
                  <motion.li
                    key={val.id}
                    initial={{ opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.45, delay: 0.18 + idx * 0.08 }}
                    className="flex items-center gap-3.5"
                  >
                    <span
                      className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center shadow-sm ${val.badgeBg}`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={2.1} />
                    </span>
                    <span className="text-sm font-semibold text-[#5a1a18] leading-snug">
                      {val.label}
                    </span>
                  </motion.li>
                );
              })}
            </ul>
          </motion.div>
        </div>
      </div>

      {/* PURE FRAMELESS 8K HD 3D PRODUCT STAGE — Desktop panoramic 3D + Mobile large swipeable jars */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 w-full max-w-[1440px] mx-auto px-0 sm:px-6"
      >
        {isDesktopMd ? (
          /* Desktop & Tablet (>=768px): Full 9-product panoramic 3D stage */
          <div className="relative w-full h-[440px] lg:h-[510px]">
            <ZemzamiLineup3D onSelectProduct={onOpenProduct} />
          </div>
        ) : (
          /* Mobile (<768px): Infinite looping swipeable lineup with equalized same-format jar heights */
          <MobileInfiniteLineupStrip onOpenProduct={onOpenProduct} />
        )}
      </motion.div>
    </section>
  );
}
