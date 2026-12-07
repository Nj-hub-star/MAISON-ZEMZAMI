import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import OrangeBlossom3D from './OrangeBlossom3D';

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

function useIsDesktopLg() {
  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1024 : true
  );
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setIsDesktop(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);
  return isDesktop;
}

export default function OrangerBloomSection() {
  const sectionRef = useRef(null);
  const isDesktop = useIsDesktopLg();
  // Pure ref for scroll-driven bloom — ZERO React re-renders during scrolling!
  const scrollBloomRef = useRef(0);
  const [beeGathering, setBeeGathering] = useState(false);

  useEffect(() => {
    let rafId = 0;

    const updateBloomTarget = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;

      const sectionCenterY = rect.top + rect.height * 0.5;
      const centerNorm = sectionCenterY / vh;

      const openOnEnter = smoothstep(1.12, 0.62, centerNorm);
      const closeOnLeave = smoothstep(-0.1, 0.32, centerNorm);
      scrollBloomRef.current = openOnEnter * closeOnLeave;
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(updateBloomTarget);
    };

    updateBloomTarget();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const handleAnchorUpdate = useCallback((curBloom, pxY) => {
    const vh = window.innerHeight || 900;
    const centerNorm = pxY / vh;
    const gathering = curBloom > 0.65 && centerNorm > 0.16 && centerNorm < 0.84;
    setBeeGathering((prev) => (prev === gathering ? prev : gathering));
  }, []);

  return (
    <section
      id="histoire"
      ref={sectionRef}
      className="relative lg:min-h-[760px] py-14 sm:py-20 lg:py-28 bg-transparent overflow-x-clip flex flex-col lg:flex-row items-center"
    >
      {/* Soft warm morning sunlight behind the decorative 3D blossom on the left */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/3 lg:top-1/2 left-0 -translate-y-1/2 w-[420px] sm:w-[540px] lg:w-[620px] h-[420px] sm:h-[540px] lg:h-[620px] rounded-full opacity-55"
        style={{
          background:
            'radial-gradient(circle, rgba(254, 240, 199, 0.78) 0%, rgba(253, 230, 138, 0.22) 45%, rgba(255, 253, 247, 0) 72%)'
        }}
      />

      {!isDesktop ? (
        /* ================= MOBILE & TABLET (<1024px): BIGGER FLOWER LEFT + BIG TITLE FACING IT RIGHT ================= */
        <div className="w-full relative z-20">
          <div className="flex items-center w-full mb-6 sm:mb-8">
            <div className="relative w-[50%] sm:w-[48%] h-[310px] sm:h-[410px] shrink-0 pointer-events-none">
              <div
                id="oranger-nectar-target"
                data-bloom-progress="0.000"
                aria-hidden="true"
                className="pointer-events-none absolute w-10 h-10 -translate-x-1/2 -translate-y-1/2"
                style={{ left: '50%', top: '50%' }}
              />
              <OrangeBlossom3D
                bloomProgressRef={scrollBloomRef}
                beeGathering={beeGathering}
                onAnchorScreenPos={handleAnchorUpdate}
              />
            </div>

            <div className="w-[50%] sm:w-[52%] pr-5 sm:pr-10 pl-1 sm:pl-4">
              <motion.h2
                initial={{ opacity: 0, x: 16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                style={{ fontFamily: 'var(--font-editorial)' }}
                className="text-[2rem] sm:text-[2.9rem] font-semibold text-[#3f1112] leading-[1.06] tracking-tight"
              >
                Un goût vrai, qui traverse{' '}
                <span className="italic text-[#7c2019]">les générations</span>
              </motion.h2>
            </div>
          </div>

          <div className="px-6 sm:px-10 max-w-2xl mx-auto">
            <div className="space-y-4 text-stone-600 text-[15px] sm:text-base leading-[1.82]">
              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.06, ease: [0.22, 1, 0.36, 1] }}
              >
                Il y a des saveurs qui ressemblent à la maison. Le parfum du pain chaud le matin, un
                verre de thé partagé en famille, et cette douceur familière qui réunit petits et
                grands autour de la même table.
              </motion.p>

              <motion.p
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                Depuis plus de soixante ans,{' '}
                <strong className="font-semibold text-[#4a1414]">ZEMZAMI</strong> prend soin de
                cette confiance avec simplicité et sincérité. De génération en génération, nous
                choisissons le meilleur de la nature marocaine pour vous offrir un miel pur,
                authentique et fidèle au goût d&apos;hier comme d&apos;aujourd&apos;hui.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.6, delay: 0.22 }}
              className="mt-7 pt-5 border-t border-amber-200/80 flex items-center gap-4"
            >
              <span dir="rtl" className="text-2xl font-bold text-[#6b1d1d] leading-none">
                الزمزامي
              </span>
              <span className="h-5 w-px bg-amber-300" />
              <span className="text-xs sm:text-[13px] font-medium text-stone-500">
                La confiance des familles marocaines depuis 1960.
              </span>
            </motion.div>
          </div>
        </div>
      ) : (
        /* ================= DESKTOP (>=1024px): BIGGER SINGLE WEBGL BLOSSOM + EDITORIAL STORY ================= */
        <>
          <div className="absolute inset-y-0 left-0 w-[54vw] xl:w-[52vw] h-full z-10 pointer-events-none">
            <div className="relative w-full h-full">
              <div
                id="oranger-nectar-target"
                data-bloom-progress="0.000"
                aria-hidden="true"
                className="pointer-events-none absolute w-10 h-10 -translate-x-1/2 -translate-y-1/2"
                style={{ left: '50%', top: '50%' }}
              />
              <OrangeBlossom3D
                bloomProgressRef={scrollBloomRef}
                beeGathering={beeGathering}
                onAnchorScreenPos={handleAnchorUpdate}
              />
            </div>
          </div>

          <div className="max-w-7xl mx-auto px-12 w-full relative z-20">
            <div className="grid grid-cols-12 items-center">
              <div className="col-start-6 col-span-7 xl:col-start-7 xl:col-span-6 max-w-xl">
                <motion.h2
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.35 }}
                  transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                  style={{ fontFamily: 'var(--font-editorial)' }}
                  className="text-5xl lg:text-[3.4rem] font-semibold text-[#3f1112] leading-[1.08] tracking-tight mb-6"
                >
                  Un goût vrai, qui traverse{' '}
                  <span className="italic text-[#7c2019]">les générations</span>
                </motion.h2>

                <div className="space-y-4 text-stone-600 text-[16.5px] leading-[1.85] font-normal">
                  <motion.p
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
                  >
                    Il y a des saveurs qui ressemblent à la maison. Le parfum du pain chaud le
                    matin, un verre de thé partagé en famille, et cette douceur familière qui réunit
                    petits et grands autour de la même table.
                  </motion.p>

                  <motion.p
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
                  >
                    Depuis plus de soixante ans,{' '}
                    <strong className="font-semibold text-[#4a1414]">ZEMZAMI</strong> prend soin de
                    cette confiance avec simplicité et sincérité. De génération en génération, nous
                    choisissons le meilleur de la nature marocaine pour vous offrir un miel pur,
                    authentique et fidèle au goût d&apos;hier comme d&apos;aujourd&apos;hui.
                  </motion.p>
                </div>

                <motion.div
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.5, delay: 0.24, ease: [0.22, 1, 0.36, 1] }}
                  className="mt-8 pt-6 border-t border-amber-200/80 flex items-center gap-4"
                >
                  <span dir="rtl" className="text-2xl font-bold text-[#6b1d1d] leading-none">
                    الزمزامي
                  </span>
                  <span className="h-5 w-px bg-amber-300" />
                  <span className="text-[13px] font-medium text-stone-500">
                    La confiance des familles marocaines depuis 1960.
                  </span>
                </motion.div>
              </div>
            </div>
          </div>
        </>
      )}
    </section>
  );
}
