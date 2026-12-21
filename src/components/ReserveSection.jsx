import { memo, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion, useMotionValueEvent, useScroll } from 'framer-motion';
import { ZEMZAMI_CATALOG_PRODUCTS } from '../data/catalogProducts';

/* ============================================================================
   MAISON ZEMZAMI — PURE VITRINE RESPONSIVE PRODUCT GALLERY (PERFORMANCE GRADE)
   • Dynamic product-based atmospheric themes with smooth GPU opacity cross-fade
   • Pure-CSS GPU-only drifting bokeh motes & botanical float (zero JS tick cost)
   • Auto-sleeping 60fps desktop curved-stream RAF loop + cached layout geometry
   • Zero mouse sway (100% steady / tabta), zero live blur/drop-shadow paint jank
   • Dedicated Mobile & Tablet (<1024px) infinite snap-scroll with cached metrics
   • Seamless #fcf9f2 warm alabaster silk transitions into neighboring sections
   ============================================================================ */

const SCROLL_PER_PRODUCT_VH = 44;

const CONTAINER_OPTICAL_SCALE = {
  oranger: 1.0,
  'toutes-fleurs': 1.0,
  thym: 1.0,
  eucalyptus: 1.0,
  gingembre: 0.89,
  boite: 0.89,
  'petit-abi': 0.98,
  'the-4011': 0.92,
  'portion-20g': 0.58
};

const LIGHT_MOTES = [
  { pos: 'top-[24%] left-[28%]', size: 'w-4 h-4', dur: '5.6s', delay: '0s' },
  { pos: 'top-[38%] left-[17%]', size: 'w-6 h-6', dur: '7.2s', delay: '0.8s' },
  { pos: 'bottom-[28%] left-[22%]', size: 'w-3.5 h-3.5', dur: '6.1s', delay: '1.4s' },
  { pos: 'top-[26%] right-[26%]', size: 'w-5 h-5', dur: '6.8s', delay: '0.4s' },
  { pos: 'top-[48%] right-[19%]', size: 'w-3.5 h-3.5', dur: '5.9s', delay: '1.1s' },
  { pos: 'bottom-[24%] right-[23%]', size: 'w-5 h-5', dur: '7.5s', delay: '0.6s' },
  { pos: 'bottom-[16%] left-[38%]', size: 'w-3 h-3', dur: '5.2s', delay: '1.8s' },
  { pos: 'top-[22%] left-[44%]', size: 'w-3.5 h-3.5', dur: '6.4s', delay: '1.0s' }
];

const preloadedUrls = new Set();
function preloadAsset(url) {
  if (!url || preloadedUrls.has(url) || typeof window === 'undefined') return;
  preloadedUrls.add(url);
  const img = new window.Image();
  img.decoding = 'async';
  img.src = url;
}

function useIsDesktop() {
  const [desktop, setDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return desktop;
}

function wrapDelta(delta, N) {
  let d = ((delta % N) + N) % N;
  if (d >= N / 2) d -= N;
  return d;
}

// Smooth GPU-composited opacity cross-fade between product color atmospheres
const AtmosphericBackdrop = memo(function AtmosphericBackdrop({ productId, theme, isMobile }) {
  const bgGradient = isMobile
    ? `
      radial-gradient(ellipse 98% 72% at 50% 48%, ${theme.bg} 0%, ${theme.bg}d6 45%, rgba(252,249,242,0) 84%),
      radial-gradient(circle 320px at 50% 46%, ${theme.spotlight} 0%, transparent 70%),
      radial-gradient(ellipse 62% 46% at 16% 34%, ${theme.orbA} 0%, transparent 72%),
      radial-gradient(ellipse 62% 46% at 84% 62%, ${theme.orbB} 0%, transparent 72%),
      radial-gradient(ellipse 46% 36% at 52% 76%, ${theme.orbC || theme.orbA} 0%, transparent 74%)
    `
    : `
      radial-gradient(ellipse 94% 76% at 50% 50%, ${theme.bg} 0%, ${theme.bg}dc 44%, rgba(252,249,242,0) 82%),
      radial-gradient(circle 520px at 50% 48%, ${theme.spotlight} 0%, transparent 68%),
      radial-gradient(ellipse 56% 48% at 18% 34%, ${theme.orbA} 0%, transparent 72%),
      radial-gradient(ellipse 56% 48% at 82% 62%, ${theme.orbB} 0%, transparent 72%),
      radial-gradient(ellipse 44% 38% at 52% 78%, ${theme.orbC || theme.orbA} 0%, transparent 74%)
    `;

  return (
    <AnimatePresence mode="sync" initial={false}>
      <motion.div
        key={`aura-${productId}`}
        aria-hidden="true"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
        className="absolute inset-0 pointer-events-none"
        style={{ backgroundImage: bgGradient }}
      />
    </AnimatePresence>
  );
});

const SilkWaves = memo(function SilkWaves({ waveColor, waveColorSoft, className }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 420"
      preserveAspectRatio="none"
      className={className}
    >
      <path
        d="M 0,190 C 260,90 520,280 820,170 C 1090,70 1280,195 1440,140 L 1440,420 L 0,420 Z"
        style={{ fill: waveColor, transition: 'fill 550ms ease-out' }}
      />
      <path
        d="M 0,275 C 340,210 640,340 960,250 C 1180,190 1340,260 1440,230 L 1440,420 L 0,420 Z"
        style={{ fill: waveColorSoft || waveColor, transition: 'fill 550ms ease-out' }}
      />
    </svg>
  );
});

const ScatteredBotanical3D = memo(function ScatteredBotanical3D({ item, dir, idx }) {
  const floatY = idx % 2 === 0 ? '-6px' : '6px';
  const floatDur = `${(4.8 + (idx % 4) * 0.7).toFixed(1)}s`;
  const floatDelay = `${(idx * 0.25).toFixed(2)}s`;

  return (
    <div
      className={`${item.mobile ? 'block' : 'hidden lg:block'} absolute ${item.pos} z-10 pointer-events-none select-none`}
    >
      <motion.div
        initial={{
          x: dir >= 0 ? 34 : -34,
          rotate: item.rot + (dir >= 0 ? 12 : -12),
          scale: 0.72,
          opacity: 0
        }}
        animate={{
          x: 0,
          rotate: item.rot,
          scale: 1,
          opacity: item.soft ? 0.66 : 0.96
        }}
        exit={{
          x: dir >= 0 ? -34 : 34,
          scale: 0.72,
          opacity: 0,
          transition: { duration: 0.22 }
        }}
        transition={{
          x: { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.015 * idx },
          scale: { duration: 0.45, ease: [0.22, 1, 0.36, 1], delay: 0.015 * idx },
          rotate: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.32 }
        }}
        className={item.size}
      >
        <div
          className="reserve-botanical-float"
          style={{
            '--float-y': floatY,
            '--float-dur': floatDur,
            '--float-delay': floatDelay
          }}
        >
          <img
            src={item.src}
            alt=""
            loading="lazy"
            decoding="async"
            draggable={false}
            className="w-full h-auto block object-contain"
          />
        </div>
      </motion.div>
    </div>
  );
});

// ============================================================================
// DEDICATED MOBILE & TABLET (<1024px) INFINITE LOOP SNAP-SCROLL SHOWCASE
// Cached slide metrics (ZERO layout reflow during swipe) + seamless loop!
// ============================================================================
const MobileTabletShowcase = memo(function MobileTabletShowcase({
  products,
  activeIdx,
  direction,
  onSelectIdx,
  onOpenDetail
}) {
  const sectionRef = useRef(null);
  const scrollerRef = useRef(null);
  const slideRefs = useRef([]);
  const rafRef = useRef(0);
  const wrapTimerRef = useRef(0);
  const activeIdxRef = useRef(activeIdx);
  activeIdxRef.current = activeIdx;

  // Cached horizontal geometry to eliminate forced layout reads on touch scroll
  const metricsRef = useRef({
    scrollerW: 0,
    setW: 0,
    minMidX: 0,
    maxMidX: 0,
    centers: [],
    lefts: [],
    widths: []
  });

  const N = products.length;
  const loopedProducts = useMemo(() => [...products, ...products, ...products], [products]);
  const product = products[activeIdx];

  const measureSlides = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return false;
    const first = slideRefs.current[0];
    const firstMid = slideRefs.current[N];
    const firstThird = slideRefs.current[2 * N];
    if (!first || !firstMid || !firstThird) return false;

    const centers = new Array(3 * N);
    const lefts = new Array(3 * N);
    const widths = new Array(3 * N);
    for (let i = 0; i < 3 * N; i += 1) {
      const el = slideRefs.current[i];
      if (!el) continue;
      lefts[i] = el.offsetLeft;
      widths[i] = el.offsetWidth;
      centers[i] = el.offsetLeft + el.offsetWidth / 2;
    }

    metricsRef.current = {
      scrollerW: scroller.clientWidth,
      setW: firstMid.offsetLeft - first.offsetLeft,
      minMidX: firstMid.offsetLeft,
      maxMidX: firstThird.offsetLeft,
      centers,
      lefts,
      widths
    };
    return true;
  }, [N]);

  // Center middle copy on mount & re-measure cleanly on viewport resize
  useEffect(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return undefined;

    const initCenter = () => {
      if (!measureSlides()) return;
      const m = metricsRef.current;
      const startIdx = N + activeIdxRef.current;
      if (m.widths[startIdx]) {
        scroller.scrollLeft = m.lefts[startIdx] - (m.scrollerW - m.widths[startIdx]) / 2;
      }
    };

    initCenter();
    const tId = setTimeout(initCenter, 80);

    let ro = null;
    if (typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver(() => {
        measureSlides();
      });
      ro.observe(scroller);
    }

    return () => {
      clearTimeout(tId);
      if (ro) ro.disconnect();
    };
  }, [N, measureSlides]);

  // Preload adjacent neighbor WebP studio packshots when near viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') return undefined;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        const prev = products[(activeIdx - 1 + N) % N];
        const curr = products[activeIdx];
        const next = products[(activeIdx + 1) % N];
        [prev, curr, next].forEach((p) => {
          preloadAsset(p.image);
          p.botanicals
            .filter((b) => b.mobile)
            .slice(0, 4)
            .forEach((b) => preloadAsset(b.src));
        });
      },
      { rootMargin: '450px' }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [activeIdx, N, products]);

  // Silently re-center scrollLeft into the middle copy once scrolling settles
  const recenterLoopIfNeeded = useCallback(() => {
    const scroller = scrollerRef.current;
    const m = metricsRef.current;
    if (!scroller || m.setW <= 0) return;

    const centerX = scroller.scrollLeft + m.scrollerW / 2;
    if (centerX < m.minMidX) {
      scroller.style.scrollSnapType = 'none';
      scroller.scrollLeft += m.setW;
      requestAnimationFrame(() => {
        if (scrollerRef.current) scrollerRef.current.style.scrollSnapType = '';
      });
    } else if (centerX >= m.maxMidX) {
      scroller.style.scrollSnapType = 'none';
      scroller.scrollLeft -= m.setW;
      requestAnimationFrame(() => {
        if (scrollerRef.current) scrollerRef.current.style.scrollSnapType = '';
      });
    }
  }, []);

  const handleNativeScroll = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    clearTimeout(wrapTimerRef.current);

    rafRef.current = requestAnimationFrame(() => {
      const scroller = scrollerRef.current;
      const m = metricsRef.current;
      if (!scroller || m.centers.length === 0) return;

      const centerX = scroller.scrollLeft + m.scrollerW / 2;
      let bestRawIdx = N + activeIdxRef.current;
      let bestDist = Infinity;

      for (let rawIdx = 0; rawIdx < m.centers.length; rawIdx += 1) {
        const c = m.centers[rawIdx];
        if (c === undefined) continue;
        const d = Math.abs(c - centerX);
        if (d < bestDist) {
          bestDist = d;
          bestRawIdx = rawIdx;
        }
      }

      const logicalIdx = ((bestRawIdx % N) + N) % N;
      if (logicalIdx !== activeIdxRef.current) {
        onSelectIdx(logicalIdx);
      }
    });

    wrapTimerRef.current = setTimeout(recenterLoopIfNeeded, 140);
  }, [N, onSelectIdx, recenterLoopIfNeeded]);

  useEffect(
    () => () => {
      cancelAnimationFrame(rafRef.current);
      clearTimeout(wrapTimerRef.current);
    },
    []
  );

  const handleSlideTap = (rawIdx, item) => {
    const logicalIdx = ((rawIdx % N) + N) % N;
    if (logicalIdx === activeIdxRef.current) {
      onOpenDetail(item);
      return;
    }
    const scroller = scrollerRef.current;
    const m = metricsRef.current;
    if (scroller && m.widths[rawIdx]) {
      const targetLeft = m.lefts[rawIdx] - (m.scrollerW - m.widths[rawIdx]) / 2;
      scroller.scrollTo({ left: targetLeft, behavior: 'smooth' });
    }
    onSelectIdx(logicalIdx);
  };

  const safeMobilePositions = [
    'top-[8%] left-[4%] sm:left-[7%]',
    'top-[9%] right-[4%] sm:right-[7%]',
    'bottom-[22%] left-[3%] sm:left-[7%]',
    'bottom-[21%] right-[3%] sm:right-[7%]'
  ];

  return (
    <section
      id="reserve"
      ref={sectionRef}
      className="relative w-full overflow-hidden flex flex-col justify-between bg-transparent py-14 sm:py-20 select-none"
    >
      {/* Seamless Atmospheric Product Aura — smooth GPU cross-fade */}
      <AtmosphericBackdrop productId={product.id} theme={product.theme} isMobile />

      {/* Soft Top Alabaster Silk Feather */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-24 z-10 bg-gradient-to-b from-[#fcf9f2] via-[#fcf9f2]/65 to-transparent"
      />

      <SilkWaves
        waveColor={product.theme.waveColor}
        waveColorSoft={product.theme.waveColorSoft}
        className="absolute bottom-6 inset-x-0 w-full h-[28vh] pointer-events-none opacity-85"
      />

      {/* Scaled Organic Botanicals Framed Safely Above Title */}
      <AnimatePresence initial={false} custom={direction}>
        {product.botanicals
          .filter((b) => b.mobile)
          .slice(0, 4)
          .map((bot, idx) => (
            <ScatteredBotanical3D
              key={`mob-${product.id}-${idx}`}
              item={{
                ...bot,
                pos: safeMobilePositions[idx] || bot.pos,
                size: idx < 2 ? 'w-16 sm:w-24' : 'w-14 sm:w-20'
              }}
              dir={direction}
              idx={idx}
            />
          ))}
      </AnimatePresence>

      {/* Infinite Seamless Horizontal Snap-Scroll Products Track */}
      <div
        ref={scrollerRef}
        onScroll={handleNativeScroll}
        className="relative z-20 w-full overflow-x-auto snap-x snap-mandatory no-scrollbar flex items-center py-10 sm:py-14 px-[16vw] sm:px-[27vw] gap-4 sm:gap-8"
        style={{ WebkitOverflowScrolling: 'touch' }}
      >
        {loopedProducts.map((item, rawIdx) => {
          const logicalIdx = rawIdx % N;
          const isActive = logicalIdx === activeIdx;
          const optScale = CONTAINER_OPTICAL_SCALE[item.id] || 1.0;
          const relDelta = wrapDelta(logicalIdx - activeIdx, N);
          const isNearActive = Math.abs(relDelta) <= 2;

          return (
            <button
              key={`${item.id}-${rawIdx}`}
              ref={(el) => {
                slideRefs.current[rawIdx] = el;
              }}
              type="button"
              onClick={() => handleSlideTap(rawIdx, item)}
              aria-label={`${item.name} — ${item.arabic}`}
              className="snap-center shrink-0 w-[68vw] sm:w-[46vw] flex items-center justify-center bg-transparent border-0 shadow-none outline-none focus:outline-none appearance-none cursor-pointer transition-transform duration-400"
              style={{
                WebkitTapHighlightColor: 'transparent',
                transform: isActive
                  ? `scale(${(1.0 * optScale).toFixed(3)}) rotate(-4deg)`
                  : `scale(${(0.76 * optScale).toFixed(3)}) rotate(${relDelta < 0 ? -10 : 10}deg)`,
                opacity: isActive ? 1 : 0.62
              }}
            >
              <div className="relative flex flex-col items-center">
                <img
                  src={item.image}
                  alt={`${item.name} — ${item.arabic}`}
                  width={item.imageWidth}
                  height={item.imageHeight}
                  loading={isNearActive ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable={false}
                  className={`h-[310px] sm:h-[375px] w-auto object-contain select-none border-0 shadow-none bg-transparent relative z-10 ${
                    isActive ? 'zemzami-jar-studio' : ''
                  }`}
                />
                {/* Physical contact occlusion crease directly beneath each jar base */}
                <div
                  aria-hidden="true"
                  className="w-[70%] max-w-[165px] h-3 -mt-2 rounded-full pointer-events-none relative z-0"
                  style={{
                    background:
                      'radial-gradient(ellipse at center, rgba(28, 10, 2, 0.54) 0%, rgba(52, 22, 6, 0.22) 48%, transparent 76%)'
                  }}
                />
              </div>
            </button>
          );
        })}
      </div>

      {/* Grounded Studio Plinth Halo + Warm Honey Bounce Beneath Active Product */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto -mt-5 mb-2 w-56 sm:w-68 h-8 rounded-full opacity-75 transition-opacity duration-500 relative z-10"
        style={{
          background: `radial-gradient(ellipse at center, ${product.theme.halo || `${product.theme.accent}55`} 0%, rgba(44,20,8,0.18) 46%, transparent 76%)`
        }}
      />

      {/* Pure Minimalist Product Title ONLY */}
      <div className="relative z-30 text-center px-6 pt-1 pb-6">
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.24 }}
        >
          <h2
            style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
            className="text-3xl sm:text-4xl font-semibold tracking-[0.02em] leading-tight transition-colors duration-500"
          >
            {product.name}
          </h2>
          <span
            dir="rtl"
            style={{ color: product.theme.accent }}
            className="block text-base sm:text-lg font-bold mt-1 tracking-wide transition-colors duration-500"
          >
            {product.arabic}
          </span>
        </motion.div>
      </div>

      {/* Seamless Bottom Alabaster Silk Feather */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-24 z-20 bg-gradient-to-t from-[#fcf9f2] via-[#fcf9f2]/70 to-transparent"
      />
    </section>
  );
});

// ============================================================================
// MAIN RESPONSIVE RESERVE SECTION (Desktop Sticky Curved Stream + Mobile Swipe)
// ============================================================================
export default function ReserveSection({ onOpenProduct }) {
  const products = ZEMZAMI_CATALOG_PRODUCTS;
  const N = products.length;
  const isDesktop = useIsDesktop();

  const sectionRef = useRef(null);
  const stageRef = useRef(null);
  const itemRefs = useRef([]);
  const cardRefs = useRef([]);

  const progressTargetRef = useRef(0);
  const scrollBaseRef = useRef(0);
  const dragOffsetRef = useRef(0);
  const hoveredIdxRef = useRef(-1);
  const activeIdxRef = useRef(0);
  const wakeLoopRef = useRef(() => {});

  const [[activeIdx, direction], setSlide] = useState([0, 1]);
  const [isDragging, setIsDragging] = useState(false);

  const syncProgress = useCallback(() => {
    const total = scrollBaseRef.current + dragOffsetRef.current;
    progressTargetRef.current = total;
    wakeLoopRef.current();

    const wrapped = ((Math.round(total) % N) + N) % N;
    if (wrapped !== activeIdxRef.current) {
      const prev = activeIdxRef.current;
      let diff = wrapped - prev;
      if (diff > N / 2) diff -= N;
      if (diff < -N / 2) diff += N;
      activeIdxRef.current = wrapped;
      setSlide([wrapped, diff >= 0 ? 1 : -1]);
    }
  }, [N]);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end end']
  });

  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    if (!isDesktop) return;
    scrollBaseRef.current = Math.min(N - 1, Math.max(0, p * (N - 1)));
    syncProgress();
  });

  // Preload active + neighbor studio WebPs once #reserve approaches the viewport
  useEffect(() => {
    if (!isDesktop) return undefined;
    const sectionEl = sectionRef.current;
    if (!sectionEl || typeof IntersectionObserver === 'undefined') return undefined;

    let near = false;
    const preloadNeighbors = (idx) => {
      const targets = [
        products[(idx - 1 + N) % N],
        products[idx],
        products[(idx + 1) % N]
      ];
      targets.forEach((p) => {
        preloadAsset(p.image);
        p.botanicals.forEach((b) => preloadAsset(b.src));
      });
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        near = entry.isIntersecting;
        if (near) preloadNeighbors(activeIdxRef.current);
      },
      { rootMargin: '450px' }
    );
    io.observe(sectionEl);
    if (near) preloadNeighbors(activeIdx);

    return () => io.disconnect();
  }, [isDesktop, activeIdx, N, products]);

  const stepBy = useCallback(
    (delta) => {
      if (!isDesktop) {
        const next = (activeIdxRef.current + delta + N) % N;
        activeIdxRef.current = next;
        setSlide([next, delta >= 0 ? 1 : -1]);
        return;
      }
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const inside = r.top <= 48 && r.bottom >= window.innerHeight - 48;
      const nextTarget = scrollBaseRef.current + dragOffsetRef.current + delta;
      if (inside && nextTarget >= 0 && nextTarget <= N - 1) {
        dragOffsetRef.current = 0;
        const top = r.top + window.scrollY;
        const travel = el.offsetHeight - window.innerHeight;
        const y = top + (travel * nextTarget) / (N - 1);
        if (window.__lenis) window.__lenis.scrollTo(y, { duration: 0.72 });
        else window.scrollTo({ top: y, behavior: 'smooth' });
      } else {
        dragOffsetRef.current += delta;
        syncProgress();
      }
    },
    [isDesktop, N, syncProgress]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (!isDesktop) return;
      const el = sectionRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.top > window.innerHeight * 0.45 || r.bottom < window.innerHeight * 0.45) return;
      if (e.key === 'ArrowRight') stepBy(1);
      if (e.key === 'ArrowLeft') stepBy(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isDesktop, stepBy]);

  // ==========================================================================
  // AUTO-SLEEPING DESKTOP 60FPS CURVED STREAM (100% STEADY WITH MOUSE!)
  // • Cached stageWidth via ResizeObserver (ZERO per-frame layout reads)
  // • Auto-sleeps once motion settles (ZERO idle CPU/GPU cost!)
  // • ZERO mouse sway — pure sculptural scroll/drag motion only!
  // ==========================================================================
  useEffect(() => {
    if (!isDesktop) return undefined;
    let rafId = 0;
    let isVisible = true;
    let prevTime = performance.now();
    let smoothProg = progressTargetRef.current;
    let prevProg = smoothProg;
    let stageWidth = stageRef.current?.clientWidth || window.innerWidth;
    const hoverScales = new Array(N).fill(1);
    const arrivalYaws = new Array(N).fill(0);

    const renderFrame = (dt) => {
      const target = progressTargetRef.current;
      const pAlpha = 1 - Math.exp(-10.5 * dt);
      smoothProg += (target - smoothProg) * pAlpha;
      const velocity = Math.max(-5.5, Math.min(5.5, (smoothProg - prevProg) / Math.max(0.008, dt)));
      prevProg = smoothProg;

      const spacingX = Math.min(415, Math.max(320, stageWidth * 0.285));
      const curveDropY = 58;
      const diagBeltY = 22;

      let stillMoving = Math.abs(target - smoothProg) > 0.0006 || Math.abs(velocity) > 0.015;

      for (let i = 0; i < N; i += 1) {
        const el = itemRefs.current[i];
        const card = cardRefs.current[i];
        if (!el || !card) continue;

        const offset = wrapDelta(i - smoothProg, N);
        const absOff = Math.abs(offset);

        if (absOff > 2.65) {
          el.style.opacity = '0';
          el.style.pointerEvents = 'none';
          continue;
        }

        const edgeFade = absOff > 2.15 ? Math.max(0, 1 - (absOff - 2.15) * 2.0) : 1;
        const focusBell = Math.exp(-absOff * absOff * 1.15);
        const depthOpacity = (0.64 + 0.36 * focusBell) * edgeFade;

        el.style.opacity = depthOpacity.toFixed(3);
        el.style.pointerEvents = absOff < 1.85 ? 'auto' : 'none';
        el.style.zIndex = String(Math.round(30 - absOff * 10));

        const x = offset * spacingX;
        const y = offset * offset * curveDropY + offset * diagBeltY;

        const hoverTarget = hoveredIdxRef.current === i ? 1.045 : 1.0;
        hoverScales[i] += (hoverTarget - hoverScales[i]) * (1 - Math.exp(-11 * dt));
        if (Math.abs(hoverTarget - hoverScales[i]) > 0.0012) stillMoving = true;

        const optScale = CONTAINER_OPTICAL_SCALE[products[i].id] || 1.0;
        const scale = (0.56 + 0.45 * focusBell) * optScale * hoverScales[i];

        const wheelAngle = offset * 14.5;
        const heroLean = -8.0 * focusBell;
        const rotZ = wheelAngle + heroLean;

        const targetYaw = Math.max(-34, Math.min(34, offset * 22 - velocity * 9.5));
        arrivalYaws[i] += (targetYaw - arrivalYaws[i]) * (1 - Math.exp(-9.5 * dt));
        if (Math.abs(targetYaw - arrivalYaws[i]) > 0.08) stillMoving = true;

        const yaw = arrivalYaws[i];
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        card.style.transform =
          Math.abs(yaw) > 0.15
            ? `scale(${scale.toFixed(4)}) rotateZ(${rotZ.toFixed(2)}deg) rotateY(${yaw.toFixed(2)}deg)`
            : `scale(${scale.toFixed(4)}) rotate(${rotZ.toFixed(2)}deg)`;
      }

      return stillMoving;
    };

    const tick = (now) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.004, (now - prevTime) / 1000));
      prevTime = now;

      const needsMore = renderFrame(dt);
      if (needsMore) {
        rafId = requestAnimationFrame(tick);
      } else {
        rafId = 0;
      }
    };

    const wakeLoop = () => {
      if (!isVisible || rafId) return;
      prevTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };
    wakeLoopRef.current = wakeLoop;

    // Position all jars immediately on mount so first frame is never unstyled
    renderFrame(0.016);

    const stageEl = stageRef.current;
    let ro = null;
    if (stageEl && typeof ResizeObserver !== 'undefined') {
      ro = new ResizeObserver((entries) => {
        const w = entries[0]?.contentRect?.width;
        if (w) {
          stageWidth = w;
          renderFrame(0.016);
        }
      });
      ro.observe(stageEl);
    }

    const sectionEl = sectionRef.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) wakeLoop();
      },
      { rootMargin: '250px' }
    );
    if (sectionEl) io.observe(sectionEl);

    return () => {
      wakeLoopRef.current = () => {};
      if (rafId) cancelAnimationFrame(rafId);
      if (ro) ro.disconnect();
      io.disconnect();
    };
  }, [isDesktop, N, products]);

  // Desktop horizontal drag
  const dragRef = useRef({ active: false, startX: 0, startOffset: 0, moved: false });

  const handleStagePointerDown = (e) => {
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startOffset: dragOffsetRef.current,
      moved: false
    };
    setIsDragging(true);
  };

  const handleStagePointerMove = (e) => {
    if (!dragRef.current.active) return;
    const width = stageRef.current?.clientWidth || window.innerWidth;
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    dragOffsetRef.current = dragRef.current.startOffset - dx / Math.max(260, width * 0.30);
    syncProgress();
  };

  const handleStagePointerUp = () => {
    if (!dragRef.current.active) return;
    dragRef.current.active = false;
    setIsDragging(false);
    if (dragRef.current.moved) {
      const nearest = Math.round(scrollBaseRef.current + dragOffsetRef.current);
      dragOffsetRef.current = nearest - scrollBaseRef.current;
      syncProgress();
    }
  };

  const handleStagePointerLeave = () => {
    if (hoveredIdxRef.current !== -1) {
      hoveredIdxRef.current = -1;
      wakeLoopRef.current();
    }
    if (dragRef.current.active) handleStagePointerUp();
  };

  const openDetailModal = useCallback(
    (prod) => {
      if (onOpenProduct) onOpenProduct(prod);
    },
    [onOpenProduct]
  );

  const handleMobileSelectIdx = useCallback((nextIdx) => {
    const dir = nextIdx >= activeIdxRef.current ? 1 : -1;
    activeIdxRef.current = nextIdx;
    setSlide([nextIdx, dir]);
  }, []);

  const handleJarClick = (idx) => {
    if (dragRef.current.moved) return;
    if (idx !== activeIdxRef.current) {
      let diff = idx - activeIdxRef.current;
      if (diff > N / 2) diff -= N;
      if (diff < -N / 2) diff += N;
      stepBy(diff);
    } else {
      openDetailModal(products[idx]);
    }
  };

  const product = products[activeIdx];
  const sectionHeight = `${(N - 1) * SCROLL_PER_PRODUCT_VH + 100}vh`;

  return (
    <>
      {!isDesktop ? (
        <MobileTabletShowcase
          products={products}
          activeIdx={activeIdx}
          direction={direction}
          onSelectIdx={handleMobileSelectIdx}
          onOpenDetail={openDetailModal}
        />
      ) : (
        <section id="reserve" ref={sectionRef} className="relative" style={{ height: sectionHeight }}>
          {/* ================= DESKTOP 100VH SEAMLESS INTEGRATED GALLERY STAGE ================= */}
          <div
            ref={stageRef}
            onPointerDown={handleStagePointerDown}
            onPointerMove={handleStagePointerMove}
            onPointerUp={handleStagePointerUp}
            onPointerCancel={handleStagePointerUp}
            onPointerLeave={handleStagePointerLeave}
            className={`sticky top-0 h-screen w-full overflow-hidden select-none bg-transparent ${
              isDragging ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          >
            {/* Seamless Atmospheric Product Aura — GPU opacity cross-fade into #fcf9f2 */}
            <AtmosphericBackdrop productId={product.id} theme={product.theme} isMobile={false} />

            {/* Soft Top Alabaster Silk Feather */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-32 z-10 bg-gradient-to-b from-[#fcf9f2] via-[#fcf9f2]/65 to-transparent"
            />

            {/* Sculpted Organic Silk Light Waves */}
            <SilkWaves
              waveColor={product.theme.waveColor}
              waveColorSoft={product.theme.waveColorSoft}
              className="absolute bottom-8 inset-x-0 w-full h-[38vh] pointer-events-none opacity-85"
            />

            {/* Pure-CSS GPU Drifting Sunlit Pollen-Light Motes (Zero JS Animation Cost!) */}
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden z-0">
              {LIGHT_MOTES.map((m, idx) => (
                <span
                  key={`mote-${idx}`}
                  style={{
                    '--mote-dur': m.dur,
                    '--mote-delay': m.delay,
                    background: `radial-gradient(circle, ${product.theme.moteColor} 0%, transparent 72%)`
                  }}
                  className={`reserve-mote-float absolute ${m.pos} ${m.size} rounded-full`}
                />
              ))}
            </div>

            {/* Organic Constellation of 3D Botanicals */}
            <AnimatePresence initial={false} custom={direction}>
              {product.botanicals.map((bot, idx) => (
                <ScatteredBotanical3D
                  key={`${product.id}-scat-${idx}`}
                  item={bot}
                  dir={direction}
                  idx={idx}
                />
              ))}
            </AnimatePresence>

            {/* Grounded Luminous Studio Plinth Shadow + Honey Caustic Floor Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[68%] -translate-x-1/2 -translate-y-1/2 z-10 w-[390px] h-[76px] rounded-full opacity-75 transition-opacity duration-500"
              style={{
                background: `radial-gradient(ellipse at center, rgba(32,12,2,0.34) 0%, ${product.theme.halo || `${product.theme.accent}55`} 34%, rgba(44,20,8,0.12) 56%, transparent 78%)`
              }}
            />

            {/* Solid 100% Real Photographed ZEMZAMI Jars on Curved Stream */}
            <div
              className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none"
              style={{ perspective: '1150px', transform: 'translateY(1%)' }}
            >
              {products.map((item, idx) => (
                <div
                  key={item.id}
                  ref={(el) => {
                    itemRefs.current[idx] = el;
                  }}
                  className="absolute will-change-transform"
                  style={{ transformStyle: 'preserve-3d' }}
                >
                  <button
                    type="button"
                    onClick={() => handleJarClick(idx)}
                    onPointerEnter={() => {
                      hoveredIdxRef.current = idx;
                      wakeLoopRef.current();
                    }}
                    onPointerLeave={() => {
                      if (hoveredIdxRef.current === idx) {
                        hoveredIdxRef.current = -1;
                        wakeLoopRef.current();
                      }
                    }}
                    aria-label={`${item.name} — ${item.arabic}`}
                    className="block focus:outline-none cursor-pointer"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      className="relative will-change-transform flex flex-col items-center"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <img
                        src={item.image}
                        alt={`${item.name} — ${item.arabic}`}
                        width={item.imageWidth}
                        height={item.imageHeight}
                        loading={idx <= 2 ? 'eager' : 'lazy'}
                        decoding="async"
                        draggable={false}
                        className={`block w-auto object-contain select-none relative z-10 ${
                          idx === activeIdx ? 'zemzami-jar-studio' : ''
                        }`}
                        style={{
                          height: 'clamp(285px, 45vh, 420px)'
                        }}
                      />
                      {/* Tight physical contact occlusion crease moving naturally with every jar */}
                      <div
                        aria-hidden="true"
                        className="w-[70%] max-w-[190px] h-3.5 -mt-2 rounded-full pointer-events-none relative z-0"
                        style={{
                          background:
                            'radial-gradient(ellipse at center, rgba(28, 10, 2, 0.56) 0%, rgba(52, 22, 6, 0.22) 48%, transparent 76%)'
                        }}
                      />
                    </div>
                  </button>
                </div>
              ))}
            </div>

            {/* Bottom-Center: PURE PRODUCT TITLE ONLY */}
            <div className="absolute bottom-8 sm:bottom-10 inset-x-0 z-30 flex flex-col items-center text-center px-4 pointer-events-none">
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                className="flex flex-col items-center"
              >
                <h2
                  style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
                  className="text-4xl lg:text-[46px] font-semibold tracking-[0.02em] leading-none transition-colors duration-500"
                >
                  {product.name}
                </h2>
                <span
                  dir="rtl"
                  style={{ color: product.theme.accent }}
                  className="text-lg font-bold mt-1.5 tracking-wide transition-colors duration-500"
                >
                  {product.arabic}
                </span>
              </motion.div>
            </div>

            {/* Seamless Bottom Alabaster Silk Feather */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 inset-x-0 h-32 z-20 bg-gradient-to-t from-[#fcf9f2] via-[#fcf9f2]/70 to-transparent"
            />
          </div>
        </section>
      )}
    </>
  );
}
