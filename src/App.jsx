import { useRef } from 'react';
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

export default function App() {
  useLenisSmoothScroll();
  const beeRef = useRef(null);

  return (
    <MotionConfig reducedMotion="user">
      <ScrollProgressBar />
      <LivingBee3D ref={beeRef} />

      <HeroSection />

      <main className="relative z-10">
        <ZemzamiLineupSection />
        <OrangerBloomSection />
        <ReserveSection />
        <GrandesSurfacesSection />
      </main>

      <Footer />
    </MotionConfig>
  );
}
