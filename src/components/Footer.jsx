import { motion } from 'framer-motion';
import { ArrowUp, ArrowUpRight, Mail, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="relative bg-[#140708] text-amber-100/80">
      {/* ================= SLEEK ROYAL BURGUNDY CONTACT CARD ================= */}
      <div className="relative pt-4 pb-14 sm:pb-16">
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-0 h-1/2 bg-[#fffdf7] pointer-events-none"
        />

        <div className="relative z-10 max-w-6xl mx-auto px-5 sm:px-10 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] p-6 sm:p-10 lg:p-12 border border-amber-300/20 shadow-[0_28px_68px_rgba(20,5,6,0.34)]"
            style={{
              background:
                'linear-gradient(135deg, #3a0d10 0%, #56161a 52%, #2b090b 100%)'
            }}
          >
            {/* Soft warm golden studio rim-light inside the burgundy card */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-20 w-[360px] h-[360px] rounded-full opacity-25 blur-3xl"
              style={{
                background:
                  'radial-gradient(circle, rgba(245, 184, 46, 0.65) 0%, transparent 70%)'
              }}
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center">
              {/* Left Copy */}
              <div className="lg:col-span-6 text-white">
                <h2
                  style={{ fontFamily: 'var(--font-editorial)' }}
                  className="text-3xl sm:text-4xl lg:text-[2.9rem] font-semibold leading-[1.08] tracking-tight mb-3.5 text-[#fffaf0]"
                >
                  Restons en contact
                </h2>
                <p className="text-amber-100/78 text-sm sm:text-[15px] leading-relaxed max-w-md">
                  Pour toute information sur la gamme Maison ZEMZAMI, nos formats ou nos
                  partenariats de distribution au Maroc, contactez directement notre équipe.
                </p>
              </div>

              {/* Right Minimalist Direct Contact Links (Icon + Value ONLY — ZERO "E-mail / Téléphone" labels!) */}
              <div className="lg:col-span-6">
                <div className="rounded-3xl bg-white/[0.07] backdrop-blur-md border border-amber-200/18 p-5 sm:p-7 space-y-3.5">
                  <a
                    href="mailto:Foodprocess.zemzami@gmail.com"
                    className="flex items-center gap-3.5 px-4 py-3.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-amber-200/12 hover:border-amber-300/40 transition-all group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-amber-400/18 border border-amber-300/30 text-amber-300 flex items-center justify-center shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <span className="text-sm sm:text-[15px] font-semibold text-[#fffaf0] break-all group-hover:text-amber-200 transition-colors">
                      Foodprocess.zemzami@gmail.com
                    </span>
                  </a>

                  <a
                    href="tel:+212661998674"
                    className="flex items-center gap-3.5 px-4 py-3.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-amber-200/12 hover:border-amber-300/40 transition-all group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-amber-400/18 border border-amber-300/30 text-amber-300 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-[#fffaf0] tracking-wide group-hover:text-amber-200 transition-colors">
                      06 61 99 86 74
                    </span>
                  </a>

                  <a
                    href="tel:+212661236973"
                    className="flex items-center gap-3.5 px-4 py-3.5 rounded-2xl bg-white/[0.06] hover:bg-white/[0.12] border border-amber-200/12 hover:border-amber-300/40 transition-all group"
                  >
                    <span className="w-10 h-10 rounded-xl bg-amber-400/18 border border-amber-300/30 text-amber-300 flex items-center justify-center shrink-0">
                      <Phone className="w-4 h-4" />
                    </span>
                    <span className="text-sm sm:text-base font-semibold text-[#fffaf0] tracking-wide group-hover:text-amber-200 transition-colors">
                      06 61 23 69 73
                    </span>
                  </a>

                  <a
                    href="/catalogue/Catalogue_ZEMZAMI_2026.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-amber-400 to-amber-500 hover:from-amber-300 hover:to-amber-400 text-[#340b0e] text-xs sm:text-sm font-bold transition-all shadow-[0_10px_24px_rgba(245,158,11,0.24)]"
                  >
                    <span>Consulter le Catalogue ZEMZAMI 2026</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* ================= MINIMALIST CENTERED DARK FOOTER ================= */}
      <div className="max-w-4xl mx-auto px-5 sm:px-10 pt-4 pb-12 sm:pb-14 text-center flex flex-col items-center">
        <img
          src="/assets/zemzami_logo.png"
          alt="Maison Zemzami — Depuis 1960"
          className="h-12 sm:h-14 w-auto object-contain mb-5"
          draggable={false}
        />

        <p className="text-xs sm:text-sm text-amber-100/70 max-w-xl leading-relaxed mb-7">
          Miels authentiques du Maroc et thé vert 4011 issus d&apos;un savoir-faire familial
          marocain transmis depuis 1960.
        </p>

        {/* Direct Minimalist Contact Links (Icon + Value ONLY) */}
        <div className="flex flex-col sm:flex-row flex-wrap items-center justify-center gap-3 sm:gap-7 text-xs sm:text-sm font-medium text-amber-100/90 mb-7">
          <a
            href="mailto:Foodprocess.zemzami@gmail.com"
            className="inline-flex items-center gap-2 hover:text-amber-300 transition-colors break-all"
          >
            <Mail className="w-4 h-4 text-amber-400 shrink-0" />
            <span>Foodprocess.zemzami@gmail.com</span>
          </a>
          <a
            href="tel:+212661998674"
            className="inline-flex items-center gap-2 hover:text-amber-300 transition-colors"
          >
            <Phone className="w-4 h-4 text-amber-400 shrink-0" />
            <span>0661998674</span>
          </a>
          <a
            href="tel:+212661236973"
            className="inline-flex items-center gap-2 hover:text-amber-300 transition-colors"
          >
            <Phone className="w-4 h-4 text-amber-400 shrink-0" />
            <span>0661236973</span>
          </a>
        </div>

        {/* Clean Minimalist Anchor Row */}
        <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-amber-100/60 mb-8">
          <a href="#collection" className="hover:text-amber-300 transition-colors">
            La Gamme
          </a>
          <a href="#reserve" className="hover:text-amber-300 transition-colors">
            Nos Produits
          </a>
          <a href="#histoire" className="hover:text-amber-300 transition-colors">
            Notre Histoire
          </a>
          <a href="#points-de-vente" className="hover:text-amber-300 transition-colors">
            Grandes Surfaces
          </a>
        </div>

        <div className="w-full pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-3 text-[11px] text-amber-100/45">
          <p>&copy; 2026 Maison Zemzami. Tous droits réservés.</p>
          <a
            href="#hero"
            aria-label="Retour en haut"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/[0.08] hover:bg-amber-400 hover:text-[#2a080a] text-amber-100/80 transition-colors font-semibold"
          >
            <span>Haut de page</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
