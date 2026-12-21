import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { id: 'histoire', href: '#histoire', label: 'Notre Histoire' },
  { id: 'reserve', href: '#reserve', label: 'Nos Produits' },
  { id: 'points-de-vente', href: '#points-de-vente', label: 'Grandes Surfaces' },
  { id: 'contact', href: '#contact', label: 'Contact' }
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState('');

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      // Live scroll-spy highlights the current section automatically
      if (y < 260) {
        setActiveId('');
        return;
      }
      const probeY = window.innerHeight * 0.36;
      let current = '';
      for (const link of NAV_LINKS) {
        const el = document.getElementById(link.id);
        if (!el) continue;
        const r = el.getBoundingClientRect();
        if (r.top <= probeY && r.bottom >= probeY * 0.4) {
          current = link.id;
        }
      }
      setActiveId(current);
    };

    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        scrolled
          ? 'bg-[#fcf9f2]/92 backdrop-blur-xl border-b border-amber-300/35 shadow-[0_10px_30px_rgba(58,12,16,0.06)] py-2.5'
          : 'bg-gradient-to-b from-[#fcf9f2]/82 via-[#fcf9f2]/32 to-transparent py-4 sm:py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-10 lg:px-12 flex items-center justify-between gap-4">
        {/* Brand Emblem */}
        <a
          href="#hero"
          aria-label="Zemzami Accueil"
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <img
            src="/assets/zemzami_logo.webp"
            alt="ZEMZAMI — Depuis 1960"
            width={801}
            height={530}
            className={`w-auto object-contain transition-all duration-300 group-hover:scale-[1.04] ${
              scrolled ? 'h-8 sm:h-9' : 'h-9 sm:h-11'
            }`}
            draggable={false}
          />
        </a>

        {/* Smart Scroll-Spy Editorial Navigation (Desktop & Tablet) */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative px-3.5 lg:px-4 py-1.5 rounded-full text-[13px] lg:text-[14px] font-semibold transition-colors whitespace-nowrap ${
                  isActive
                    ? 'text-[#5c1616]'
                    : 'text-[#3f1112]/80 hover:text-[#6b1d1d]'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="zemzamiNavActivePill"
                    transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    className="absolute inset-0 rounded-full bg-amber-400/22 border border-amber-400/45"
                  />
                )}
                <span className="relative z-10">{link.label}</span>
              </a>
            );
          })}
        </nav>

        {/* Right Controls: Refined Catalogue CTA + Mobile Menu Button */}
        <div className="flex items-center gap-2.5">
          <a
            href="/catalogue/Catalogue_ZEMZAMI_2026.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 sm:px-5 py-2 sm:py-2.5 rounded-full text-xs sm:text-[13px] font-semibold bg-gradient-to-r from-[#4b0f14] to-[#6e171f] hover:from-[#380a0e] hover:to-[#581218] text-white transition-all shadow-[0_8px_22px_rgba(75,15,20,0.26)] hover:-translate-y-0.5 whitespace-nowrap"
          >
            <span>Catalogue</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-amber-300" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((o) => !o)}
            aria-label={mobileOpen ? 'Fermer le menu' : 'Ouvrir le menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            className="md:hidden w-10 h-10 rounded-full bg-white/90 backdrop-blur-md border border-amber-200/70 text-[#3f1112] flex items-center justify-center shadow-xs active:scale-95 transition-all cursor-pointer"
          >
            {mobileOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Smooth Frosted Glass Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.nav
            id="mobile-nav-drawer"
            aria-label="Navigation mobile"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="md:hidden mx-4 mt-3 rounded-3xl bg-[#fcf9f2]/96 backdrop-blur-2xl border border-amber-200/65 shadow-[0_22px_50px_rgba(74,20,20,0.16)] p-4 flex flex-col gap-1"
          >
            {NAV_LINKS.map((link, idx) => {
              const isActive = activeId === link.id;
              return (
                <motion.a
                  key={link.href}
                  href={link.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ duration: 0.22, delay: idx * 0.04 }}
                  onClick={() => setMobileOpen(false)}
                  className={`px-4 py-3.5 rounded-2xl text-[15px] font-semibold transition-colors flex items-center justify-between ${
                    isActive
                      ? 'bg-amber-100/80 text-[#5c1616]'
                      : 'text-[#3f1112] hover:bg-amber-50 hover:text-[#6b1d1d]'
                  }`}
                >
                  <span>{link.label}</span>
                  <span
                    className={`w-2 h-2 rounded-full ${
                      isActive ? 'bg-[#6b1d1d]' : 'bg-amber-400/70'
                    }`}
                  />
                </motion.a>
              );
            })}
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
