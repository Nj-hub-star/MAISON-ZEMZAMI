import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { useLenisSmoothScroll } from './hooks/useLenisSmoothScroll';
import ScrollProgressBar from './components/ScrollProgressBar';
import LivingBee3D from './components/LivingBee3D';
import HeroSection from './components/HeroSection';
import ZemzamiLineupSection from './components/ZemzamiLineupSection';
import OrangerBloomSection from './components/OrangerBloomSection';
import ReserveSection from './components/ReserveSection';
import GrandesSurfacesSection from './components/GrandesSurfacesSection';
import Footer from './components/Footer';
import ProductMagazinePage from './components/ProductMagazinePage';
import { ZEMZAMI_CATALOG_PRODUCTS } from './data/catalogProducts';
import { getProductIdFromPath, resolveProductId, syncDocumentSeo } from './utils/seo';

export default function App() {
  useLenisSmoothScroll();
  const beeRef = useRef(null);
  const savedHomeScrollRef = useRef(0);
  const pendingHashRef = useRef('');

  const [activeProductId, setActiveProductId] = useState(() =>
    typeof window !== 'undefined' ? getProductIdFromPath(window.location.pathname) : null
  );

  const activeProduct = useMemo(
    () => ZEMZAMI_CATALOG_PRODUCTS.find((p) => p.id === activeProductId) || null,
    [activeProductId]
  );

  // Sync browser tab title, meta description, canonical & Open Graph tags per active route
  useEffect(() => {
    syncDocumentSeo(activeProduct);
  }, [activeProduct]);

  // Support native browser Back / Forward buttons (Android/iOS/Desktop)
  useEffect(() => {
    const onPopState = () => {
      const nextId = getProductIdFromPath(window.location.pathname);
      setActiveProductId(nextId);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Restore scroll position (or jump to hash section) cleanly when returning to the homepage
  useEffect(() => {
    if (activeProductId) return undefined;
    const hash = pendingHashRef.current;
    pendingHashRef.current = '';

    const restore = () => {
      if (hash) {
        const targetEl = document.querySelector(hash);
        if (targetEl) {
          if (window.__lenis && typeof window.__lenis.scrollTo === 'function') {
            window.__lenis.scrollTo(targetEl, { offset: -12, immediate: true });
          } else {
            targetEl.scrollIntoView({ behavior: 'auto' });
          }
          return;
        }
      }
      if (savedHomeScrollRef.current > 0) {
        const y = savedHomeScrollRef.current;
        if (window.__lenis && typeof window.__lenis.scrollTo === 'function') {
          window.__lenis.scrollTo(y, { immediate: true });
        } else {
          window.scrollTo(0, y);
        }
      }
    };

    let timerId = 0;
    const rafId = requestAnimationFrame(() => {
      restore();
      timerId = setTimeout(restore, 60);
    });
    return () => {
      cancelAnimationFrame(rafId);
      clearTimeout(timerId);
    };
  }, [activeProductId]);

  const openProductPage = useCallback((productOrId) => {
    const rawId = typeof productOrId === 'string' ? productOrId : productOrId?.id;
    const resolvedId = resolveProductId(rawId);
    if (!resolvedId) return;

    if (!getProductIdFromPath(window.location.pathname)) {
      savedHomeScrollRef.current =
        window.__lenis && typeof window.__lenis.scroll === 'number'
          ? window.__lenis.scroll
          : window.scrollY;
    }

    const nextUrl = `/produit/${resolvedId}`;
    if (window.location.pathname !== nextUrl) {
      window.history.pushState({ productId: resolvedId }, '', nextUrl);
    }
    setActiveProductId(resolvedId);
  }, []);

  const handleBackToHome = useCallback((targetHash = '') => {
    pendingHashRef.current = typeof targetHash === 'string' ? targetHash : '';
    const nextUrl = pendingHashRef.current ? `/${pendingHashRef.current}` : '/';
    if (window.location.pathname !== '/' || pendingHashRef.current) {
      window.history.pushState({}, '', nextUrl);
    }
    setActiveProductId(null);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressBar />

      {activeProduct ? (
        <ProductMagazinePage
          product={activeProduct}
          onBack={handleBackToHome}
          onSelectProduct={openProductPage}
        />
      ) : (
        <>
          <LivingBee3D ref={beeRef} />

          <HeroSection />

          <main className="relative z-10">
            <ZemzamiLineupSection onOpenProduct={openProductPage} />
            <OrangerBloomSection />
            <ReserveSection onOpenProduct={openProductPage} />
            <GrandesSurfacesSection />
          </main>

          <Footer />
        </>
      )}
    </MotionConfig>
  );
}
