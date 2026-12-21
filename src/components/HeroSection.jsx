import { ArrowRight } from 'lucide-react';
import Navbar from './Navbar';
import HeroJar3D from './HeroJar3D';

export default function HeroSection() {
  return (
    <section
      id="hero"
      className="hero-golden-stage min-h-0 flex flex-col justify-between relative"
    >
      {/* Translucent 3D Honeycomb Background Accents clipped cleanly to Hero bounds */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <div className="honeycomb-3d-tr" />
        <div className="honeycomb-3d-bl" />
      </div>

      <Navbar />

      {/* HERO MAIN CONTENT */}
      <div className="relative z-20 w-full px-5 sm:px-10 lg:px-12 max-w-7xl mx-auto pt-24 sm:pt-28 lg:pt-32 pb-6 sm:pb-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center lg:items-end">
        {/* LEFT COLUMN: Instant-visible Warm Luxury ZEMZAMI Identity */}
        <div className="lg:col-span-6 z-20 lg:pb-6">
          <div className="mb-3.5">
            <img
              src="/assets/zemzami_logo.webp"
              alt="ZEMZAMI — Depuis 1960"
              width={801}
              height={530}
              className="w-[155px] sm:w-[190px] lg:w-[210px] h-auto object-contain drop-shadow-[0_8px_16px_rgba(74,20,20,0.18)]"
              draggable={false}
            />
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-[#2a0a0d] mb-3.5 leading-[1.08]">
            Le vrai goût du{' '}
            <span className="italic font-semibold text-[#7b191d]">miel marocain</span>
          </h1>

          <p className="text-[#3f3128] text-sm sm:text-base leading-relaxed mb-7 max-w-md font-medium">
            Un miel 100 % naturel, choisi avec soin et partagé en famille depuis 1960.
          </p>

          <div className="flex flex-wrap items-center gap-3.5">
            <a
              href="#reserve"
              className="bg-gradient-to-r from-[#d48408] to-[#eb9f18] hover:from-[#be7405] hover:to-[#d98e0e] text-white rounded-full px-7 py-3 text-sm font-semibold shadow-[0_10px_26px_rgba(180,104,6,0.34)] hover:-translate-y-0.5 transition-all inline-flex items-center gap-2"
            >
              <span>Découvrir nos produits</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href="#histoire"
              className="bg-[#fcf9f2]/95 hover:bg-white text-[#440e13] border border-[#440e13]/15 rounded-full px-6 py-3 text-sm font-semibold shadow-sm hover:-translate-y-0.5 transition-all inline-flex items-center"
            >
              <span>Notre histoire</span>
            </a>
          </div>
        </div>

        {/* RIGHT COLUMN: NATURAL 3D ZEMZAMI JAR & OAK STUMP PROTRUDING ACROSS HERO BOTTOM LINE */}
        <div className="lg:col-span-6 relative z-30 flex items-end justify-center lg:justify-end pointer-events-auto">
          <div className="relative w-full max-w-[420px] sm:max-w-[440px] lg:max-w-[445px] h-[330px] sm:h-[345px] lg:h-[355px] lg:ml-auto lg:-mr-3 -mb-[84px] sm:-mb-[96px] lg:-mb-[106px] drop-shadow-[0_18px_22px_rgba(92,40,4,0.20)]">
            <HeroJar3D />
          </div>
        </div>
      </div>
    </section>
  );
}
