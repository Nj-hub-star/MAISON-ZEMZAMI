import { memo } from 'react';

const GRANDES_SURFACES = [
  {
    id: 'marjane',
    name: 'Marjane',
    logo: '/assets/partners/marjane.webp',
    width: 540,
    height: 265,
    imgClass: 'h-[50px] sm:h-[58px]'
  },
  {
    id: 'marjane-market',
    name: 'Marjane Market',
    logo: '/assets/partners/marjane_market.webp',
    width: 540,
    height: 211,
    imgClass: 'h-[44px] sm:h-[52px]'
  },
  {
    id: 'carrefour-lv',
    name: 'Carrefour LV',
    logo: '/assets/partners/carrefour_lv.webp',
    width: 465,
    height: 95,
    imgClass: 'h-[34px] sm:h-[40px]'
  },
  {
    id: 'carrefour-market',
    name: 'Carrefour Market',
    logo: '/assets/partners/carrefour_market.webp',
    width: 485,
    height: 179,
    imgClass: 'h-[46px] sm:h-[54px]'
  },
  {
    id: 'aswak-assalam',
    name: 'Aswak Assalam',
    logo: '/assets/partners/aswak_assalam.webp',
    width: 342,
    height: 280,
    imgClass: 'h-[58px] sm:h-[66px]'
  },
  {
    id: 'kazyon',
    name: 'KAZYON',
    logo: '/assets/partners/kazyon.webp',
    width: 300,
    height: 81,
    imgClass: 'h-[38px] sm:h-[44px]'
  },
  {
    id: 'bim',
    name: 'BIM',
    logo: '/assets/partners/bim.webp',
    width: 360,
    height: 173,
    imgClass: 'h-[40px] sm:h-[46px]'
  },
  {
    id: 'supeco',
    name: 'Supeco',
    logo: '/assets/partners/supeco.webp',
    width: 380,
    height: 109,
    imgClass: 'h-[38px] sm:h-[44px]'
  },
  {
    id: 'atacadao',
    name: 'Atacadão',
    logo: '/assets/partners/atacadao.webp',
    width: 420,
    height: 118,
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

const PartnerLogo = memo(function PartnerLogo({ partner, decorative }) {
  return (
    <a
      href={MAPS_URLS[partner.id]}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={decorative ? -1 : undefined}
      aria-label={`Itinéraire Google Maps vers le ${partner.name} le plus proche`}
      className="group shrink-0 flex items-center justify-center px-8 sm:px-12 py-4 cursor-pointer focus:outline-none"
    >
      <img
        src={partner.logo}
        alt={decorative ? '' : partner.name}
        width={partner.width}
        height={partner.height}
        loading="eager"
        decoding="async"
        draggable={false}
        className={`w-auto object-contain select-none opacity-92 group-hover:opacity-100 group-hover:scale-108 transition-transform duration-300 ${partner.imgClass}`}
      />
    </a>
  );
});

export default function GrandesSurfacesSection() {
  return (
    <section
      id="points-de-vente"
      className="relative bg-transparent py-16 sm:py-24 lg:py-28 overflow-hidden"
    >
      <div className="max-w-3xl mx-auto text-center px-5 sm:px-10 mb-10 sm:mb-14">
        <h2
          style={{ fontFamily: 'var(--font-editorial)' }}
          className="text-3xl sm:text-5xl font-semibold text-[#3a0b10] tracking-tight leading-[1.1] mb-3.5"
        >
          Où trouver les produits ZEMZAMI
        </h2>

        <p className="text-[#4a3d35] text-sm sm:text-base max-w-xl mx-auto leading-relaxed">
          Cliquez sur une enseigne pour ouvrir directement l&apos;itinéraire vers le magasin le plus
          proche sur Google Maps.
        </p>
      </div>

      {/* Seamless Pure-GPU 60fps Partner Marquee — ZERO mask-image compositing lag! */}
      <div className="partner-marquee-shell relative w-full overflow-hidden py-4">
        {/* Static GPU edge-fade overlays matching #fcf9f2 alabaster silk canvas */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 z-10 bg-gradient-to-r from-[#fcf9f2] via-[#fcf9f2]/85 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 z-10 bg-gradient-to-l from-[#fcf9f2] via-[#fcf9f2]/85 to-transparent"
        />

        <div className="partner-marquee-track">
          <div className="partner-marquee-group">
            {GRANDES_SURFACES.map((partner) => (
              <PartnerLogo key={`a-${partner.id}`} partner={partner} decorative={false} />
            ))}
          </div>
          <div className="partner-marquee-group" aria-hidden="true">
            {GRANDES_SURFACES.map((partner) => (
              <PartnerLogo key={`b-${partner.id}`} partner={partner} decorative />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
