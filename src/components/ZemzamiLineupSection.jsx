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
  { id: 'toutes-fleurs', url: '/assets/products/hd_4_toutes_fleurs.webp?v=2', alt: 'Miel Toutes Fleurs Zemzami', h: 'h-[224px]', w: 380, ih: 688 },
  { id: 'oranger', url: '/assets/products/hd_3_oranger.webp?v=2', alt: "Miel d'Oranger Zemzami", h: 'h-[224px]', w: 305, ih: 555 },
  { id: 'thym', url: '/assets/products/hd_5_thym.webp?v=2', alt: 'Miel de Thym Zemzami', h: 'h-[224px]', w: 341, ih: 598 },
  { id: 'eucalyptus', url: '/assets/products/hd_6_eucalyptus.webp?v=2', alt: "Miel d'Eucalyptus Zemzami", h: 'h-[224px]', w: 336, ih: 592 },
  { id: 'gingembre', url: '/assets/products/hd_7_gingembre.webp?v=2', alt: 'Miel au Gingembre Zemzami', h: 'h-[178px]', w: 345, ih: 463 },
  { id: 'petit-abi', url: '/assets/products/hd_2_petit_abi.webp?v=2', alt: 'Miel Petit Abi Zemzami', h: 'h-[196px]', w: 326, ih: 545 },
  { id: 'toutes-fleurs-tin', url: '/assets/products/hd_8_tin.webp?v=2', alt: 'Miel Boîte Collector Zemzami', h: 'h-[196px]', w: 335, ih: 535 },
  { id: 'tea-4011', url: '/assets/products/hd_1_4011.webp?v=2', alt: 'Thé Vert 4011 Zemzami', h: 'h-[168px]', w: 618, ih: 560 },
  { id: 'portion-20g', url: '/assets/products/hd_9_portion_20g.webp?v=2', alt: 'Miel Toutes Fleurs Portion 20g Zemzami', h: 'h-[58px]', w: 640, ih: 386 }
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
              width={jar.w}
              height={jar.ih}
              draggable={false}
              loading="lazy"
              decoding="async"
              className={`${jar.h} w-auto object-contain select-none zemzami-jar-studio-sm relative z-10`}
            />
            {/* Realistic 2-layer physical contact crease + soft floor shadow */}
            <div className="relative flex flex-col items-center w-full -mt-1.5 pointer-events-none" aria-hidden="true">
              <div
                className="w-[74%] max-w-[104px] h-2 rounded-full"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(30, 12, 2, 0.56) 0%, rgba(56, 26, 6, 0.22) 48%, transparent 76%)'
                }}
              />
              <div
                className="w-[92%] max-w-[134px] h-3.5 -mt-1.5 rounded-full"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(62, 30, 6, 0.24) 0%, rgba(92, 48, 12, 0.08) 52%, transparent 78%)'
                }}
              />
            </div>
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
    badgeBg: 'bg-gradient-to-br from-[#eab034] to-[#c97e0a] text-[#3a0c0e]'
  },
  {
    id: 'sanitaire',
    label: 'Conditionné sous autorisation sanitaire',
    icon: ShieldCheck,
    badgeBg: 'bg-gradient-to-br from-[#68161c] to-[#420c10] text-amber-100'
  },
  {
    id: 'authentique',
    label: '100 % pur, naturel et authentique',
    icon: Sparkles,
    badgeBg: 'bg-gradient-to-br from-[#eab034] to-[#c97e0a] text-[#3a0c0e]'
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
          <img
            src="/assets/orange_cluster_luxury.webp"
            alt="Oranges marocaines et fleurs d'oranger 3D"
            loading="lazy"
            decoding="async"
            draggable={false}
            className="relative z-10 w-full h-auto object-contain"
          />
          <div
            className="mx-auto -mt-3 w-[74%] h-4 rounded-full opacity-30"
            style={{
              background:
                'radial-gradient(ellipse at center, rgba(64, 28, 6, 0.65) 0%, rgba(92, 46, 12, 0.18) 52%, transparent 78%)'
            }}
          />
        </div>
      </motion.div>

      {/* Instant-Render 3-Column Heritage Story (ZERO blank opacity:0 scroll traps!) */}
      <div className="max-w-6xl mx-auto px-6 sm:px-12 relative z-10 mb-10 sm:mb-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          {/* Left Column */}
          <div className="lg:col-span-5 text-center lg:text-left space-y-3.5 lg:pl-14 xl:pl-16">
            <h2
              style={{ fontFamily: 'var(--font-editorial)' }}
              className="text-3xl sm:text-[2.65rem] font-semibold text-[#3f0c11] leading-[1.12] tracking-tight"
            >
              Plus qu&apos;un miel, une tradition de famille
            </h2>
            <p className="text-[#4a3d35] text-sm sm:text-[15px] leading-relaxed max-w-md mx-auto lg:mx-0">
              Depuis plus de 60 ans, Zemzami accompagne chaque moment de la journée, du
              petit-déjeuner en famille au thé à la menthe, avec un miel vrai et généreux.
            </p>
          </div>

          {/* Center Column: ARCHITECTURAL 3D HONEYCOMB SQUARE */}
          <motion.div
            style={{ y: combY, rotateY: combRotY, rotateX: combRotX, transformPerspective: 900 }}
            className="lg:col-span-3 flex items-center justify-center"
          >
            <div className="relative w-[205px] sm:w-[232px] lg:w-[252px] select-none pointer-events-none">
              <img
                src="/assets/honeycomb_luxury.webp"
                alt="Carré de rayon de miel doré 3D Zemzami"
                loading="lazy"
                decoding="async"
                draggable={false}
                className="relative z-10 w-full h-auto object-contain"
              />
              <div
                aria-hidden="true"
                className="mx-auto -mt-2 w-[62%] h-4 rounded-full opacity-32"
                style={{
                  background:
                    'radial-gradient(ellipse at center, rgba(66, 30, 4, 0.72) 0%, rgba(102, 52, 10, 0.20) 55%, transparent 80%)'
                }}
              />
            </div>
          </motion.div>

          {/* Right Column: 3 ZEMZAMI Quality Pillars */}
          <div className="lg:col-span-4 space-y-4 max-w-sm mx-auto lg:mx-0">
            <p className="text-sm sm:text-[15px] font-semibold text-[#2d1412] leading-snug text-center lg:text-left">
              La promesse Zemzami dans chaque pot :
            </p>
            <ul className="space-y-3">
              {CATALOG_VALUES.map((val) => {
                const Icon = val.icon;
                return (
                  <li key={val.id} className="flex items-center gap-3.5">
                    <span
                      className={`w-9 h-9 rounded-full shrink-0 flex items-center justify-center shadow-sm ${val.badgeBg}`}
                    >
                      <Icon className="w-4 h-4" strokeWidth={2.1} />
                    </span>
                    <span className="text-sm font-semibold text-[#4a1015] leading-snug">
                      {val.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </div>

      {/* PURE FRAMELESS HD 3D PRODUCT STAGE — Instant Visibility (ZERO opacity:0 lag!) */}
      <div className="relative z-10 w-full max-w-[1440px] mx-auto px-0 sm:px-6">
        {isDesktopMd ? (
          /* Desktop & Tablet (>=768px): Full 9-product panoramic 3D stage */
          <div className="relative w-full h-[440px] lg:h-[510px]">
            <ZemzamiLineup3D onSelectProduct={onOpenProduct} />
          </div>
        ) : (
          /* Mobile (<768px): Infinite looping swipeable lineup with equalized same-format jar heights */
          <MobileInfiniteLineupStrip onOpenProduct={onOpenProduct} />
        )}
      </div>
    </section>
  );
}
