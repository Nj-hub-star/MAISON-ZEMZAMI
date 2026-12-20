import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  AnimatePresence,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform
} from 'framer-motion';
import { X } from 'lucide-react';
import { ZEMZAMI_CATALOG_PRODUCTS } from '../data/catalogProducts';

/* ============================================================================
   MAISON ZEMZAMI — PURE VITRINE RESPONSIVE PRODUCT GALLERY
   • ZERO UI chrome on stage: NO 01/08 counter, NO arrows, NO Catalogue pill,
     NO bottom dots, NO floating hover tooltip! Pure art + Product Title ONLY!
   • Glossy 3D color-morphing LiquidThemeDrip wave at the top edge
   • Rich creative studio cyclorama backdrop + organic sunlight waves + subtle
     drifting pollen-light motes + 9–10 organically scattered multi-size 3D
     botanicals tailored to each product
   • 100% ROCK-SOLID REAL PHOTOGRAPHED JARS (zero label shifting or canvas swap!):
     moves as one authentic solid 3D physical object along Agrumea's diagonal arc!
   • Dedicated Mobile & Tablet (<1024px) touch-swipe showcase (smooth finger
     swipe + tappable peeking side jars, zero clunky sticky scroll trap!)
   • Real-Format Product Sheet Modal (pure vitrine, NO "Commander" button!):
     clicking ANY weight/packaging pill switches the left studio photo to that
     EXACT real photographed format & container from Catalogue ZEMZAMI 2026!
   ============================================================================ */

const SCROLL_PER_PRODUCT_VH = 46;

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

// Gentle sunlit bokeh motes adding organic atmosphere to the studio backdrop
const LIGHT_MOTES = [
  { pos: 'top-[24%] left-[28%]', size: 'w-3 h-3', dur: 5.5, delay: 0 },
  { pos: 'top-[38%] left-[17%]', size: 'w-5 h-5', dur: 7.2, delay: 0.8 },
  { pos: 'bottom-[28%] left-[22%]', size: 'w-2.5 h-2.5', dur: 6.1, delay: 1.4 },
  { pos: 'top-[26%] right-[26%]', size: 'w-4 h-4', dur: 6.8, delay: 0.4 },
  { pos: 'top-[48%] right-[19%]', size: 'w-2.5 h-2.5', dur: 5.9, delay: 1.1 },
  { pos: 'bottom-[24%] right-[23%]', size: 'w-4 h-4', dur: 7.5, delay: 0.6 },
  { pos: 'bottom-[16%] left-[38%]', size: 'w-2 h-2', dur: 5.2, delay: 1.8 },
  { pos: 'top-[22%] left-[44%]', size: 'w-2.5 h-2.5', dur: 6.4, delay: 1.0 }
];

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

function ScatteredBotanical3D({ item, dir, idx, mouseX, mouseY }) {
  const px = useTransform(mouseX, [-1, 1], [-16 * item.depth, 16 * item.depth]);
  const py = useTransform(mouseY, [-1, 1], [-11 * item.depth, 11 * item.depth]);

  return (
    <motion.div
      style={{ x: px, y: py }}
      className={`${item.mobile ? 'block' : 'hidden lg:block'} absolute ${item.pos} z-10 pointer-events-none select-none`}
    >
      <motion.div
        initial={{
          x: dir >= 0 ? 44 : -44,
          y: idx % 2 === 0 ? -20 : 20,
          rotate: item.rot + (dir >= 0 ? 16 : -16),
          scale: 0.52,
          opacity: 0
        }}
        animate={{
          x: 0,
          y: [0, idx % 2 === 0 ? -8 : 8, 0],
          rotate: item.rot,
          scale: 1,
          opacity: item.blur ? 0.72 : 0.96
        }}
        exit={{
          x: dir >= 0 ? -44 : 44,
          scale: 0.52,
          opacity: 0,
          transition: { duration: 0.24 }
        }}
        transition={{
          x: { type: 'spring', stiffness: 120, damping: 18, delay: 0.02 * idx },
          scale: { type: 'spring', stiffness: 140, damping: 18, delay: 0.02 * idx },
          rotate: { duration: 0.58, ease: [0.22, 1, 0.36, 1] },
          opacity: { duration: 0.36 },
          y: { duration: 4.6 + (idx % 4) * 0.7, repeat: Infinity, ease: 'easeInOut' }
        }}
        className={`${item.size} ${item.blur ? 'blur-[1.4px]' : ''}`}
      >
        <img
          src={item.src}
          alt=""
          loading="lazy"
          decoding="async"
          draggable={false}
          className="w-full h-auto block object-contain"
          style={{ filter: 'drop-shadow(0 16px 22px rgba(36, 20, 8, 0.16))' }}
        />
      </motion.div>
    </motion.div>
  );
}

// ============================================================================
// REAL-FORMAT STUDIO PRODUCT DETAIL MODAL (Pure Vitrine — Zero Order Button!)
// Rendered via document.body Portal (z-[9999]) with airtight scroll lock!
// ============================================================================
function ProductVitrineModal({ product, formatIdx, onSelectFormat, onClose }) {
  const fmt = product.formats[formatIdx] || product.formats[0];
  const cardRef = useRef(null);

  // Lock background page scroll completely (Desktop + Mobile + Lenis + Keyboard) while modal is open
  useEffect(() => {
    const html = document.documentElement;
    const body = document.body;
    const prevHtmlOverflow = html.style.overflow;
    const prevBodyOverflow = body.style.overflow;
    const prevHtmlOverscroll = html.style.overscrollBehavior;
    const prevBodyOverscroll = body.style.overscrollBehavior;
    const prevHtmlTouchAction = html.style.touchAction;
    const prevBodyTouchAction = body.style.touchAction;
    const prevBodyPaddingRight = body.style.paddingRight;

    const scrollbarWidth = Math.max(0, window.innerWidth - html.clientWidth);
    if (window.__lenis && typeof window.__lenis.stop === 'function') {
      window.__lenis.stop();
    }

    html.style.overflow = 'hidden';
    body.style.overflow = 'hidden';
    html.style.overscrollBehavior = 'none';
    body.style.overscrollBehavior = 'none';
    html.style.touchAction = 'none';
    body.style.touchAction = 'none';
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`;
    }

    let lastTouchY = 0;

    const canCardScrollInDirection = (target, deltaY) => {
      const card = cardRef.current;
      if (!card || !(target instanceof Node) || !card.contains(target)) return false;
      const maxScrollTop = card.scrollHeight - card.clientHeight;
      if (maxScrollTop <= 1) return false;
      if (deltaY < 0 && card.scrollTop <= 0) return false;
      if (deltaY > 0 && card.scrollTop >= maxScrollTop - 1) return false;
      return true;
    };

    const onWheel = (e) => {
      if (!canCardScrollInDirection(e.target, e.deltaY)) {
        e.preventDefault();
      }
    };

    const onTouchStart = (e) => {
      if (e.touches && e.touches.length > 0) {
        lastTouchY = e.touches[0].clientY;
      }
    };

    const onTouchMove = (e) => {
      if (!e.touches || e.touches.length === 0) return;
      const curY = e.touches[0].clientY;
      const deltaY = lastTouchY - curY;
      lastTouchY = curY;
      if (!canCardScrollInDirection(e.target, deltaY)) {
        e.preventDefault();
      }
    };

    const blockedKeys = new Set([
      'ArrowUp',
      'ArrowDown',
      'PageUp',
      'PageDown',
      'Home',
      'End',
      ' '
    ]);
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
        return;
      }
      if (blockedKeys.has(e.key)) {
        const card = cardRef.current;
        const canScroll = card && card.scrollHeight > card.clientHeight + 1;
        if (!canScroll) {
          e.preventDefault();
        }
      }
    };

    window.addEventListener('wheel', onWheel, { passive: false, capture: true });
    window.addEventListener('touchstart', onTouchStart, { passive: true, capture: true });
    window.addEventListener('touchmove', onTouchMove, { passive: false, capture: true });
    window.addEventListener('keydown', onKeyDown, { capture: true });

    return () => {
      window.removeEventListener('wheel', onWheel, { capture: true });
      window.removeEventListener('touchstart', onTouchStart, { capture: true });
      window.removeEventListener('touchmove', onTouchMove, { capture: true });
      window.removeEventListener('keydown', onKeyDown, { capture: true });

      html.style.overflow = prevHtmlOverflow;
      body.style.overflow = prevBodyOverflow;
      html.style.overscrollBehavior = prevHtmlOverscroll;
      body.style.overscrollBehavior = prevBodyOverscroll;
      html.style.touchAction = prevHtmlTouchAction;
      body.style.touchAction = prevBodyTouchAction;
      body.style.paddingRight = prevBodyPaddingRight;

      if (window.__lenis && typeof window.__lenis.start === 'function') {
        window.__lenis.start();
      }
    };
  }, [onClose]);

  // True visual height calibrated per real format (e.g. 125g looks authentically petite next to 900g!)
  const maxDisplayPx = 285;
  const imgHeightPx = Math.round(maxDisplayPx * (fmt.relH || 1));

  return (
    <motion.div
      data-lenis-prevent
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[9999] bg-stone-950/60 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 overflow-hidden overscroll-none touch-none"
    >
      <motion.div
        ref={cardRef}
        data-lenis-prevent
        initial={{ opacity: 0, y: 32, scale: 0.96 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.97 }}
        transition={{ duration: 0.34, ease: [0.22, 1, 0.36, 1] }}
        onClick={(e) => e.stopPropagation()}
        style={{
          backgroundColor: product.theme.bg,
          backgroundImage: `
            radial-gradient(circle 340px at 26% 50%, ${product.theme.spotlight} 0%, transparent 72%),
            linear-gradient(158deg, rgba(255,255,255,0.48) 0%, ${product.theme.bgBottom} 100%)
          `
        }}
        className="relative w-full max-w-3xl max-h-[90svh] overflow-y-auto overscroll-contain touch-pan-y rounded-[28px] sm:rounded-[34px] border border-white/85 shadow-2xl p-5 sm:p-9 my-auto"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Fermer"
          style={{ borderColor: `${product.theme.ink}35`, color: product.theme.ink }}
          className="absolute top-4 right-4 sm:top-5 sm:right-5 z-20 w-9 h-9 sm:w-10 sm:h-10 rounded-full border bg-white/85 hover:bg-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-[275px_1fr] gap-6 sm:gap-9 items-center">
          {/* LEFT: Authentic Per-Format Studio Photograph (steady/tabet — zero mouse wobble!) */}
          <div className="relative flex flex-col items-center justify-end min-h-[260px] sm:min-h-[320px] pt-4 pb-2">
            {product.modalBotanical && (
              <img
                src={product.modalBotanical}
                alt=""
                aria-hidden="true"
                className="absolute bottom-14 left-0 w-24 sm:w-32 h-auto object-contain opacity-85 pointer-events-none select-none -rotate-12 z-0"
                style={{ filter: 'drop-shadow(0 14px 18px rgba(38, 18, 6, 0.16))' }}
              />
            )}

            <div className="relative z-10 h-[250px] sm:h-[290px] w-full flex items-end justify-center">
              <AnimatePresence mode="wait">
                <motion.div
                  key={`${product.id}-${fmt.weight}-${fmt.container}`}
                  initial={{ opacity: 0, y: 14, scale: 0.92 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -10, scale: 0.94 }}
                  transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
                  className="flex items-end justify-center"
                >
                  <img
                    src={fmt.image}
                    alt={`${product.name} — ${fmt.weight} (${fmt.container})`}
                    draggable={false}
                    style={{
                      height: `${imgHeightPx}px`,
                      maxHeight: '285px',
                      filter:
                        'drop-shadow(0 26px 28px rgba(48, 20, 6, 0.26)) drop-shadow(0 6px 10px rgba(48, 20, 6, 0.14))'
                    }}
                    className="w-auto max-w-[235px] object-contain select-none"
                  />
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Grounded dynamic studio pedestal shadow */}
            <div
              className="w-36 h-4 rounded-full blur-md mt-1 pointer-events-none opacity-40"
              style={{
                background: 'radial-gradient(ellipse at center, rgba(45,18,6,0.68) 0%, transparent 76%)'
              }}
            />

            {/* Active packaging badge directly beneath photo */}
            <span
              style={{ color: product.theme.ink }}
              className="relative z-10 mt-2.5 px-2 text-[11px] font-bold uppercase tracking-[0.14em] opacity-75 text-center whitespace-nowrap"
            >
              {fmt.container} &bull; {fmt.weight.replace(' · PET', '')}
            </span>
          </div>

          {/* RIGHT: Ultra-Minimalist Product Information (Title + Arabic + Short Description + Format Pills ONLY!) */}
          <div className="space-y-5">
            <div>
              <h3
                style={{ fontFamily: 'var(--font-editorial)', color: product.theme.ink }}
                className="text-3xl sm:text-[2.6rem] font-semibold leading-[1.08] tracking-tight"
              >
                {product.name}
              </h3>
              <span
                dir="rtl"
                style={{ color: product.theme.accent }}
                className="block text-lg sm:text-xl font-bold mt-1"
              >
                {product.arabic}
              </span>
            </div>

            <p className="text-[14.5px] sm:text-[15.5px] text-stone-700 leading-[1.75] max-w-md">
              {product.description}
            </p>

            {/* Clean Available Formats Switcher (swaps left photo to exact real container!) */}
            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              {product.formats.map((f, i) => {
                const selected = i === formatIdx;
                return (
                  <button
                    key={`${product.id}-${f.weight}-${f.container}`}
                    type="button"
                    onClick={() => onSelectFormat(i)}
                    style={
                      selected
                        ? {
                            backgroundColor: product.theme.ink,
                            color: '#fff',
                            borderColor: product.theme.ink
                          }
                        : {
                            color: product.theme.ink,
                            borderColor: `${product.theme.ink}30`
                          }
                    }
                    className={`px-4 py-2 rounded-full text-xs sm:text-[13px] font-bold border transition-all cursor-pointer ${
                      selected ? 'shadow-md scale-[1.03]' : 'bg-white/80 hover:bg-white'
                    }`}
                  >
                    {f.weight}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

// ============================================================================
// DEDICATED MOBILE & TABLET (<1024px) INFINITE LOOP SNAP-SCROLL SHOWCASE
// Pure frameless products (ZERO shadow-border boxes!) + Endless seamless loop!
// ============================================================================
function MobileTabletShowcase({ products, activeIdx, direction, onSelectIdx, onOpenDetail }) {
  const scrollerRef = useRef(null);
  const slideRefs = useRef([]);
  const rafRef = useRef(0);
  const wrapTimerRef = useRef(0);
  const activeIdxRef = useRef(activeIdx);
  activeIdxRef.current = activeIdx;

  const N = products.length;
  const loopedProducts = [...products, ...products, ...products];
  const product = products[activeIdx];
  const dummyX = useMotionValue(0);
  const dummyY = useMotionValue(0);

  // Measure the exact horizontal pitch of one full N-product cycle
  const getSetWidth = () => {
    const first = slideRefs.current[0];
    const secondCycleFirst = slideRefs.current[N];
    if (!first || !secondCycleFirst) return 0;
    return secondCycleFirst.offsetLeft - first.offsetLeft;
  };

  // Start cleanly centered on the middle copy so user can swipe infinitely LEFT or RIGHT!
  useEffect(() => {
    const scroller = scrollerRef.current;
    const startEl = slideRefs.current[N + activeIdxRef.current];
    if (!scroller || !startEl) return undefined;

    const initCenter = () => {
      const targetLeft = startEl.offsetLeft - (scroller.clientWidth - startEl.offsetWidth) / 2;
      scroller.scrollLeft = targetLeft;
    };
    initCenter();
    const tId = setTimeout(initCenter, 80);
    return () => clearTimeout(tId);
  }, [N]);

  // Silently re-center scrollLeft into the middle copy once scrolling settles (zero visible jump!)
  const recenterLoopIfNeeded = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const setW = getSetWidth();
    if (setW <= 0) return;

    const firstMid = slideRefs.current[N];
    const firstThird = slideRefs.current[2 * N];
    if (!firstMid || !firstThird) return;

    const centerX = scroller.scrollLeft + scroller.clientWidth / 2;
    const minMidX = firstMid.offsetLeft;
    const maxMidX = firstThird.offsetLeft;

    if (centerX < minMidX) {
      scroller.style.scrollSnapType = 'none';
      scroller.scrollLeft += setW;
      requestAnimationFrame(() => {
        if (scrollerRef.current) scrollerRef.current.style.scrollSnapType = '';
      });
    } else if (centerX >= maxMidX) {
      scroller.style.scrollSnapType = 'none';
      scroller.scrollLeft -= setW;
      requestAnimationFrame(() => {
        if (scrollerRef.current) scrollerRef.current.style.scrollSnapType = '';
      });
    }
  }, [N]);

  const handleNativeScroll = () => {
    cancelAnimationFrame(rafRef.current);
    clearTimeout(wrapTimerRef.current);

    rafRef.current = requestAnimationFrame(() => {
      const scroller = scrollerRef.current;
      if (!scroller) return;
      const centerX = scroller.scrollLeft + scroller.clientWidth / 2;
      let bestRawIdx = N + activeIdxRef.current;
      let bestDist = Infinity;
      slideRefs.current.forEach((el, rawIdx) => {
        if (!el) return;
        const elCenter = el.offsetLeft + el.offsetWidth / 2;
        const d = Math.abs(elCenter - centerX);
        if (d < bestDist) {
          bestDist = d;
          bestRawIdx = rawIdx;
        }
      });
      const logicalIdx = ((bestRawIdx % N) + N) % N;
      if (logicalIdx !== activeIdxRef.current) {
        onSelectIdx(logicalIdx);
      }
    });

    wrapTimerRef.current = setTimeout(recenterLoopIfNeeded, 140);
  };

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
    const targetEl = slideRefs.current[rawIdx];
    if (scroller && targetEl) {
      const targetLeft = targetEl.offsetLeft - (scroller.clientWidth - targetEl.offsetWidth) / 2;
      scroller.scrollTo({ left: targetLeft, behavior: 'smooth' });
    }
    onSelectIdx(logicalIdx);
  };

  return (
    <section
      id="reserve"
      className="relative w-full overflow-hidden flex flex-col justify-between bg-transparent py-14 sm:py-20 select-none"
    >
      {/* Seamless Atmospheric Product Aura — blooms organically out of unified #fffdf7 canvas */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-all duration-700 ease-out"
        style={{
          backgroundImage: `
            radial-gradient(ellipse 96% 68% at 50% 48%, ${product.theme.bg} 0%, ${product.theme.bg}cc 44%, rgba(255,253,247,0) 82%),
            radial-gradient(circle 340px at 50% 48%, ${product.theme.spotlight} 0%, transparent 70%),
            radial-gradient(ellipse 60% 45% at 18% 36%, ${product.theme.orbA} 0%, transparent 72%),
            radial-gradient(ellipse 60% 45% at 82% 62%, ${product.theme.orbB} 0%, transparent 72%)
          `
        }}
      />

      {/* Soft Top & Bottom Ivory Feathers */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 inset-x-0 h-24 z-10 bg-gradient-to-b from-[#fffdf7] via-[#fffdf7]/65 to-transparent"
      />

      <svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        preserveAspectRatio="none"
        className="absolute bottom-6 inset-x-0 w-full h-[28vh] pointer-events-none opacity-80"
      >
        <path
          d="M 0,190 C 260,90 520,280 820,170 C 1090,70 1280,195 1440,140 L 1440,420 L 0,420 Z"
          style={{ fill: product.theme.waveColor, transition: 'fill 700ms ease-out' }}
        />
        <path
          d="M 0,275 C 340,210 640,340 960,250 C 1180,190 1340,260 1440,230 L 1440,420 L 0,420 Z"
          style={{ fill: product.theme.waveColor, transition: 'fill 700ms ease-out' }}
        />
      </svg>

      {/* Scaled Organic 3D Botanicals Framed Safely Above Title on Mobile & Tablet */}
      <AnimatePresence initial={false} custom={direction}>
        {product.botanicals
          .filter((b) => b.mobile)
          .slice(0, 4)
          .map((bot, idx) => {
            const safeMobilePositions = [
              'top-[8%] left-[4%] sm:left-[7%]',
              'top-[9%] right-[4%] sm:right-[7%]',
              'bottom-[22%] left-[3%] sm:left-[7%]',
              'bottom-[21%] right-[3%] sm:right-[7%]'
            ];
            return (
              <ScatteredBotanical3D
                key={`mob-${product.id}-${idx}`}
                item={{
                  ...bot,
                  pos: safeMobilePositions[idx] || bot.pos,
                  size: idx < 2 ? 'w-16 sm:w-24' : 'w-14 sm:w-20'
                }}
                dir={direction}
                idx={idx}
                mouseX={dummyX}
                mouseY={dummyY}
              />
            );
          })}
      </AnimatePresence>

      {/* Infinite Seamless Horizontal Snap-Scroll Products Track (ZERO box borders, ZERO shadow clipping!) */}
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
          return (
            <button
              key={`${item.id}-${rawIdx}`}
              ref={(el) => {
                slideRefs.current[rawIdx] = el;
              }}
              type="button"
              onClick={() => handleSlideTap(rawIdx, item)}
              aria-label={`${item.name} — ${item.arabic}`}
              className="snap-center shrink-0 w-[68vw] sm:w-[46vw] flex items-center justify-center bg-transparent border-0 shadow-none outline-none focus:outline-none appearance-none cursor-pointer transition-transform duration-500"
              style={{
                WebkitTapHighlightColor: 'transparent',
                transform: isActive
                  ? `scale(${(1.0 * optScale).toFixed(3)}) rotate(-4deg)`
                  : `scale(${(0.76 * optScale).toFixed(3)}) rotate(${relDelta < 0 ? -10 : 10}deg)`,
                opacity: isActive ? 1 : 0.62
              }}
            >
              <img
                src={item.image}
                alt={`${item.name} — ${item.arabic}`}
                draggable={false}
                className="h-[310px] sm:h-[375px] w-auto object-contain select-none border-0 shadow-none bg-transparent"
              />
            </button>
          );
        })}
      </div>

      {/* Pure Minimalist Product Title ONLY */}
      <div className="relative z-30 text-center px-6 pt-2 pb-6">
        <motion.div
          key={product.id}
          initial={{ opacity: 0, y: 8 }}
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

      {/* Seamless Bottom Ivory Feather into Next Section */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 inset-x-0 h-24 z-20 bg-gradient-to-t from-[#fffdf7] via-[#fffdf7]/70 to-transparent"
      />
    </section>
  );
}

// ============================================================================
// MAIN RESPONSIVE RESERVE SECTION (Desktop Sticky Curved Stream + Mobile Swipe)
// ============================================================================
export default function ReserveSection() {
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
  const mouseRef = useRef({ x: 0, y: 0 });
  const hoveredIdxRef = useRef(-1);
  const activeIdxRef = useRef(0);

  const [[activeIdx, direction], setSlide] = useState([0, 1]);
  const [isDragging, setIsDragging] = useState(false);
  const [detailProduct, setDetailProduct] = useState(null);
  const [detailFormatIdx, setDetailFormatIdx] = useState(0);

  const rawMouseX = useMotionValue(0);
  const rawMouseY = useMotionValue(0);
  const smoothMouseX = useSpring(rawMouseX, { stiffness: 95, damping: 22 });
  const smoothMouseY = useSpring(rawMouseY, { stiffness: 95, damping: 22 });

  const syncProgress = useCallback(() => {
    const total = scrollBaseRef.current + dragOffsetRef.current;
    progressTargetRef.current = total;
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
        if (window.__lenis) window.__lenis.scrollTo(y, { duration: 1.0 });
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
      if (detailProduct) {
        if (e.key === 'Escape') setDetailProduct(null);
        return;
      }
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
  }, [detailProduct, isDesktop, stepBy]);

  // ==========================================================================
  // DESKTOP LOCKED 60FPS SOLID WHOLE-JAR CURVED STREAM (ZERO LABEL SHIFTING!)
  // Every jar moves as ONE rock-solid real studio photograph with smooth whole-jar
  // 3D perspective banking on arrival that settles dead-front at 0° in center!
  // ==========================================================================
  useEffect(() => {
    if (!isDesktop) return undefined;
    let rafId = 0;
    let isVisible = false;
    let prevTime = performance.now();
    let smoothProg = progressTargetRef.current;
    let prevProg = smoothProg;
    let smoothMX = 0;
    let smoothMY = 0;
    const hoverScales = new Array(N).fill(1);
    const arrivalYaws = new Array(N).fill(0);

    const tick = (now) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      const stage = stageRef.current;
      const vw = stage ? stage.clientWidth : window.innerWidth;

      const target = progressTargetRef.current;
      const pAlpha = 1 - Math.exp(-8.6 * dt);
      smoothProg += (target - smoothProg) * pAlpha;
      const velocity = Math.max(-5.5, Math.min(5.5, (smoothProg - prevProg) / Math.max(0.008, dt)));
      prevProg = smoothProg;

      const mAlpha = 1 - Math.exp(-6.5 * dt);
      smoothMX += (mouseRef.current.x - smoothMX) * mAlpha;
      smoothMY += (mouseRef.current.y - smoothMY) * mAlpha;

      const spacingX = Math.min(415, Math.max(320, vw * 0.285));
      const curveDropY = 58;
      const diagBeltY = 22;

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

        el.style.opacity = String(depthOpacity.toFixed(3));
        el.style.pointerEvents = absOff < 1.85 ? 'auto' : 'none';
        el.style.zIndex = String(Math.round(30 - absOff * 10));

        // 1. Curved Agrumea diagonal stream position
        const x = offset * spacingX - smoothMX * (14 * Math.exp(-absOff * 0.8));
        const y =
          offset * offset * curveDropY +
          offset * diagBeltY -
          smoothMY * (8 * Math.exp(-absOff * 0.8));

        // 2. Balanced gallery scale + smooth subtle hover lift (+5%)
        const isHov = hoveredIdxRef.current === i;
        hoverScales[i] += ((isHov ? 1.05 : 1.0) - hoverScales[i]) * (1 - Math.exp(-10 * dt));
        const optScale = CONTAINER_OPTICAL_SCALE[products[i].id] || 1.0;
        const scale = (0.56 + 0.45 * focusBell) * optScale * hoverScales[i];

        // 3. Agrumea sculptural lean (-8° hero poise, ±14°..±25° along the curve!)
        const wheelAngle = offset * 14.5;
        const heroLean = -8.0 * focusBell;
        const rotZ = wheelAngle + heroLean - smoothMX * 1.5 * focusBell;

        // 4. Whole-Jar Solid 3D Arrival Turn + Cinema Depth-of-Field Focus Rack + Interactive Hero Tilt
        const targetYaw = Math.max(-36, Math.min(36, offset * 24 - velocity * 11));
        arrivalYaws[i] += (targetYaw - arrivalYaws[i]) * (1 - Math.exp(-8.5 * dt));
        const mouseTiltY = focusBell * (isHov ? smoothMX * 9.5 : smoothMX * 3.5);
        const mouseTiltX = focusBell * (isHov ? -smoothMY * 6.5 : -smoothMY * 2.0);
        const yaw = Math.abs(arrivalYaws[i]) > 0.35 ? arrivalYaws[i] + mouseTiltY : mouseTiltY;

        // Pure GPU transform + opacity depth (ZERO per-frame CSS blur repaints!)
        el.style.transform = `translate3d(${x.toFixed(2)}px, ${y.toFixed(2)}px, 0)`;
        card.style.transform =
          Math.abs(yaw) > 0.15 || Math.abs(mouseTiltX) > 0.15
            ? `scale(${scale.toFixed(4)}) rotateZ(${rotZ.toFixed(2)}deg) rotateY(${yaw.toFixed(2)}deg) rotateX(${mouseTiltX.toFixed(2)}deg)`
            : `scale(${scale.toFixed(4)}) rotate(${rotZ.toFixed(2)}deg)`;
      }
    };

    const sectionEl = sectionRef.current;
    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible && !rafId) {
          prevTime = performance.now();
          rafId = requestAnimationFrame(tick);
        }
      },
      { rootMargin: '200px' }
    );
    if (sectionEl) io.observe(sectionEl);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
    };
  }, [isDesktop, N, products]);

  // Desktop horizontal drag
  const dragRef = useRef({ active: false, startX: 0, startOffset: 0, moved: false });

  const handleStagePointerDown = (e) => {
    if (detailProduct) return;
    dragRef.current = {
      active: true,
      startX: e.clientX,
      startOffset: dragOffsetRef.current,
      moved: false
    };
    setIsDragging(true);
  };

  const handleStagePointerMove = (e) => {
    if (detailProduct || !dragRef.current.active) return;
    const r = e.currentTarget.getBoundingClientRect();
    const dx = e.clientX - dragRef.current.startX;
    if (Math.abs(dx) > 6) dragRef.current.moved = true;
    dragOffsetRef.current = dragRef.current.startOffset - dx / Math.max(260, r.width * 0.30);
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
    hoveredIdxRef.current = -1;
    if (dragRef.current.active) handleStagePointerUp();
  };

  const openDetailModal = useCallback((prod) => {
    setDetailFormatIdx(prod.defaultFormatIndex || 0);
    setDetailProduct(prod);
  }, []);

  const closeDetailModal = useCallback(() => {
    setDetailProduct(null);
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
          onSelectIdx={(nextIdx) => {
            const dir = nextIdx >= activeIdxRef.current ? 1 : -1;
            activeIdxRef.current = nextIdx;
            setSlide([nextIdx, dir]);
          }}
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
            {/* Seamless Atmospheric Product Aura — merges invisibly into the unified #fffdf7 website canvas! */}
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none transition-all duration-700 ease-out"
              style={{
                backgroundImage: `
                  radial-gradient(ellipse 92% 72% at 50% 50%, ${product.theme.bg} 0%, ${product.theme.bg}d8 42%, rgba(255,253,247,0) 80%),
                  radial-gradient(circle 500px at 50% 48%, ${product.theme.spotlight} 0%, transparent 68%),
                  radial-gradient(ellipse 56% 48% at 18% 36%, ${product.theme.orbA} 0%, transparent 72%),
                  radial-gradient(ellipse 56% 48% at 82% 62%, ${product.theme.orbB} 0%, transparent 72%)
                `
              }}
            />

            {/* Soft Top Ivory Feather — ZERO hard seam between #histoire and #reserve! */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 inset-x-0 h-32 z-10 bg-gradient-to-b from-[#fffdf7] via-[#fffdf7]/65 to-transparent"
            />

            {/* Sculpted Organic Silk Light Waves Sweeping Softly Across the Center-Bottom */}
            <svg
              aria-hidden="true"
              viewBox="0 0 1440 420"
              preserveAspectRatio="none"
              className="absolute bottom-8 inset-x-0 w-full h-[38vh] pointer-events-none opacity-85"
            >
              <path
                d="M 0,190 C 260,90 520,280 820,170 C 1090,70 1280,195 1440,140 L 1440,420 L 0,420 Z"
                style={{ fill: product.theme.waveColor, transition: 'fill 700ms ease-out' }}
              />
              <path
                d="M 0,275 C 340,210 640,340 960,250 C 1180,190 1340,260 1440,230 L 1440,420 L 0,420 Z"
                style={{ fill: product.theme.waveColor, transition: 'fill 700ms ease-out' }}
              />
            </svg>

            {/* Drifting Sunlit Pollen-Light Bokeh Motes (Dynamic Per Product Theme!) */}
            <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden z-0">
              {LIGHT_MOTES.map((m, idx) => (
                <motion.span
                  key={`mote-${idx}`}
                  animate={{ y: [0, -18, 0], opacity: [0.35, 0.85, 0.35], scale: [1, 1.2, 1] }}
                  transition={{ duration: m.dur, delay: m.delay, repeat: Infinity, ease: 'easeInOut' }}
                  style={{ backgroundColor: product.theme.moteColor, transition: 'background-color 700ms ease-out' }}
                  className={`absolute ${m.pos} ${m.size} rounded-full blur-[2px]`}
                />
              ))}
            </div>

            {/* Rich Organic Constellation of 9–10 Varied-Size 3D Botanicals */}
            <AnimatePresence initial={false} custom={direction}>
              {product.botanicals.map((bot, idx) => (
                <ScatteredBotanical3D
                  key={`${product.id}-scat-${idx}`}
                  item={bot}
                  dir={direction}
                  idx={idx}
                  mouseX={smoothMouseX}
                  mouseY={smoothMouseY}
                />
              ))}
            </AnimatePresence>

            {/* Grounded Luminous Studio Pedestal Halo Beneath Active Centered Product */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-[67%] -translate-x-1/2 -translate-y-1/2 z-10 w-[300px] h-[54px] rounded-full blur-xl opacity-45 transition-colors duration-700"
              style={{
                background: `radial-gradient(ellipse at center, ${product.theme.accent}66 0%, rgba(48,22,8,0.18) 52%, transparent 78%)`
              }}
            />

            {/* Solid 100% Real Photographed ZEMZAMI Jars on Curved Agrumea Stream (Zero Label Drift!) */}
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
                    }}
                    onPointerLeave={() => {
                      if (hoveredIdxRef.current === idx) hoveredIdxRef.current = -1;
                    }}
                    aria-label={`${item.name} — ${item.arabic}`}
                    className="block focus:outline-none cursor-pointer"
                    style={{ transformStyle: 'preserve-3d' }}
                  >
                    <div
                      ref={(el) => {
                        cardRefs.current[idx] = el;
                      }}
                      className="relative will-change-transform"
                      style={{ transformStyle: 'preserve-3d' }}
                    >
                      <img
                        src={item.image}
                        alt={`${item.name} — ${item.arabic}`}
                        loading="lazy"
                        decoding="async"
                        draggable={false}
                        className="block w-auto object-contain select-none"
                        style={{
                          height: 'clamp(285px, 45vh, 420px)',
                          filter: 'drop-shadow(0 22px 24px rgba(48, 22, 8, 0.22))'
                        }}
                      />
                    </div>
                  </button>
                </div>
              ))}
            </div>

            {/* Bottom-Center: PURE PRODUCT TITLE ONLY (Zero Arrows, Zero Counter, Zero Dots, Zero Hover Text!) */}
            <div className="absolute bottom-8 sm:bottom-10 inset-x-0 z-30 flex flex-col items-center text-center px-4 pointer-events-none">
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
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

            {/* Seamless Bottom Ivory Feather so #reserve flows invisibly into #points-de-vente */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-0 inset-x-0 h-32 z-20 bg-gradient-to-t from-[#fffdf7] via-[#fffdf7]/70 to-transparent"
            />
          </div>
        </section>
      )}

      {/* Real-Format Product Sheet Modal (Portal to document.body above Navbar/Bee/Footer + Locked Background!) */}
      {typeof document !== 'undefined' &&
        createPortal(
          <AnimatePresence>
            {detailProduct && (
              <ProductVitrineModal
                product={detailProduct}
                formatIdx={detailFormatIdx}
                onSelectFormat={setDetailFormatIdx}
                onClose={closeDetailModal}
              />
            )}
          </AnimatePresence>,
          document.body
        )}
    </>
  );
}
