import { motion } from 'framer-motion';

const GRANDES_SURFACES = [
  {
    id: 'marjane',
    name: 'Marjane',
    logo: '/assets/partners/marjane.png',
    imgClass: 'h-[50px] sm:h-[58px]'
  },
  {
    id: 'marjane-market',
    name: 'Marjane Market',
    logo: '/assets/partners/marjane_market.png',
    imgClass: 'h-[44px] sm:h-[52px]'
  },
  {
    id: 'carrefour-lv',
    name: 'Carrefour LV',
    logo: '/assets/partners/carrefour_lv.png',
    imgClass: 'h-[34px] sm:h-[40px]'
  },
  {
    id: 'carrefour-market',
    name: 'Carrefour Market',
    logo: '/assets/partners/carrefour_market.png',
    imgClass: 'h-[46px] sm:h-[54px]'
  },
  {
    id: 'aswak-assalam',
    name: 'Aswak Assalam',
    logo: '/assets/partners/aswak_assalam.png',
    imgClass: 'h-[58px] sm:h-[66px]'
  },
  {
    id: 'kazyon',
    name: 'KAZYON',
    logo: '/assets/partners/kazyon.png',
    imgClass: 'h-[38px] sm:h-[44px]'
  },
  {
    id: 'bim',
    name: 'BIM',
    logo: '/assets/partners/bim.png',
    imgClass: 'h-[40px] sm:h-[46px]'
  },
  {
    id: 'supeco',
    name: 'Supeco',
    logo: '/assets/partners/supeco.png',
    imgClass: 'h-[38px] sm:h-[44px]'
  },
  {
    id: 'atacadao',
    name: 'Atacadão',
    logo: '/assets/partners/atacadao.png',
    imgClass: 'h-[38px] sm:h-[44px]'
  }
];

const MAPS_URLS = {
  marjane:
    'https://www.google.com/maps/dir/?api=1&destination=Marjane+near+me&travelmode=driving',
  'marjane-market':
    'https://www.google.com/maps/dir/?api=1&destination=Marjane+Market+near+me&travelmode=driving',
  'carrefour-lv':
    'https://www.google.com/maps/dir/?api=1&destination=Carrefour+near+me&travelmode=driving',
  'carrefour-market':
    'https://www.google.com/maps/dir/?api=1&destination=Carrefour+Market+near+me&travelmode=driving',
  'aswak-assalam':
    'https://www.google.com/maps/dir/?api=1&destination=Aswak+Assalam+near+me&travelmode=driving',
  kazyon:
    'https://www.google.com/maps/dir/?api=1&destination=Kazyon+Market+near+me&travelmode=driving',
  bim:
    'https://www.google.com/maps/dir/?api=1&destination=BIM+Maroc+near+me&travelmode=driving',
  supeco:
    'https://www.google.com/maps/dir/?api=1&destination=Supeco+near+me&travelmode=driving',
  atacadao:
    'https://www.google.com/maps/dir/?api=1&destination=Atacadao+Maroc+near+me&travelmode=driving'
};

function PartnerLogo({ partner }) {
  return (
    <a
      href={MAPS_URLS[partner.id]}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Itinéraire Google Maps vers le ${partner.name} le plus proche`}
      className="group shrink-0 flex items-center justify-center px-6 sm:px-10 py-4 cursor-pointer focus:outline-none"
    >
      <img
        src={partner.logo}
        alt={partner.name}
        loading="lazy"
        decoding="async"
        draggable={false}
        className={`w-auto object-contain select-none opacity-90 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300 ${partner.imgClass}`}
      />
    </a>
  );
}

export default function GrandesSurfacesSection() {
  const marqueeItems = [...GRANDES_SURFACES, ...GRANDES_SURFACES];

  return (
    <section
      id="points-de-vente"
      className="relative bg-transparent py-16 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto text-center px-5 sm:px-10 mb-10 sm:mb-14">
        <motion.h2
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          style={{ fontFamily: 'var(--font-editorial)' }}
          className="text-3xl sm:text-5xl font-semibold text-[#3f1112] tracking-tight leading-[1.1] mb-3.5"
        >
          Où trouver les produits ZEMZAMI
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="text-stone-600 text-sm sm:text-base max-w-xl mx-auto leading-relaxed"
        >
          Cliquez sur une enseigne pour ouvrir directement l&apos;itinéraire vers le magasin le plus
          proche sur Google Maps.
        </motion.p>
      </div>

      {/* Pure Frameless Official Logos Only — ZERO boxes, ZERO borders, ZERO extra text! */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
        className="partner-marquee-shell relative w-full overflow-hidden py-4"
      >
        <div className="partner-marquee-track items-center gap-6 sm:gap-10 px-4">
          {marqueeItems.map((partner, idx) => (
            <PartnerLogo key={`${partner.id}-${idx}`} partner={partner} />
          ))}
        </div>
      </motion.div>
    </section>
  );
}
