/* ============================================================================
   GLOSSY 3D LIQUID THEME DRIP WAVE
   Modeled directly on the user's smooth glossy liquid honey wave reference:
   • Broad sweeping organic wave & plump rounded liquid teardrops (not jagged!)
   • Multi-stop glossy 3D liquid gradient that smoothly morphs to EVERY product's
     theme color (golden Oranger, emerald Eucalyptus, lavender Thym, azure
     Petit Abi, spiced Gingembre, apricot Toutes Fleurs, Sahara Thé 4011!)
   • Layered wet specular rim highlights, vertical glossy drop reflections,
     and subtle translucent air bubbles for true 3D wet liquid realism!
   ============================================================================ */

export default function LiquidThemeDrip({ drip }) {
  const topColor = drip?.top || '#ffe259';
  const midColor = drip?.mid || '#f6be18';
  const deepColor = drip?.deep || '#d48400';
  const shadowColor = drip?.shadow || 'rgba(130, 68, 0, 0.28)';

  // Exact sculpted organic smooth drip wave silhouette inspired by the uploaded reference
  const wavePath =
    'M 0,0 L 1440,0 L 1440,74 ' +
    'C 1412,78 1396,104 1392,138 C 1388,168 1362,172 1356,140 C 1350,104 1326,86 1296,94 ' +
    'C 1264,102 1252,146 1244,192 C 1236,226 1200,228 1192,190 C 1184,146 1152,96 1094,74 ' +
    'C 1010,42 910,48 830,86 C 756,120 710,162 670,152 C 632,142 612,102 558,92 ' +
    'C 492,78 446,118 408,130 C 374,140 356,116 334,100 C 306,80 264,84 236,110 ' +
    'C 214,130 206,174 198,214 C 190,244 162,244 156,210 C 150,164 146,104 126,82 ' +
    'C 106,62 64,68 46,104 C 34,128 32,162 22,174 C 12,184 0,174 0,152 Z';

  return (
    <div
      aria-hidden="true"
      className="absolute top-0 inset-x-0 z-25 pointer-events-none select-none overflow-hidden"
      style={{ height: 'clamp(76px, 12.5vw, 152px)' }}
    >
      <svg
        viewBox="0 0 1440 250"
        preserveAspectRatio="none"
        className="w-full h-full block"
        style={{
          filter: `drop-shadow(0 12px 18px ${shadowColor})`,
          transition: 'filter 700ms ease-out'
        }}
      >
        <defs>
          {/* Main lush 3D liquid body gradient — transitions smoothly per product theme! */}
          <linearGradient id="zemzami-liquid-body" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" style={{ stopColor: topColor, transition: 'stop-color 700ms ease-out' }} />
            <stop offset="56%" style={{ stopColor: midColor, transition: 'stop-color 700ms ease-out' }} />
            <stop offset="100%" style={{ stopColor: deepColor, transition: 'stop-color 700ms ease-out' }} />
          </linearGradient>

          {/* Soft translucent inner upper sheen */}
          <linearGradient id="zemzami-liquid-top-gloss" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.46" />
            <stop offset="45%" stopColor="#ffffff" stopOpacity="0.12" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Crisp glossy specular highlight gradient for wet teardrops */}
          <linearGradient id="zemzami-drop-specular" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.88" />
            <stop offset="55%" stopColor="#ffffff" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>

          {/* Clip for inner wet rim lighting */}
          <clipPath id="zemzami-liquid-clip">
            <path d={wavePath} />
          </clipPath>
        </defs>

        {/* 1. Sculpted 3D Liquid Body */}
        <path d={wavePath} fill="url(#zemzami-liquid-body)" />

        {/* 2. Inner Wet Gloss Canopy & Curving Rim Depth */}
        <g clipPath="url(#zemzami-liquid-clip)">
          <rect x="0" y="0" width="1440" height="92" fill="url(#zemzami-liquid-top-gloss)" />

          {/* Lower internal dark viscous depth rim hugging the drip curves */}
          <path
            d={wavePath}
            fill="none"
            stroke="rgba(42, 16, 4, 0.22)"
            strokeWidth="12"
            transform="translate(0, -4)"
          />

          {/* Crisp wet white specular reflections curving inside every major glossy drop */}
          <path
            d="M 164,96 C 168,144 170,186 174,218"
            fill="none"
            stroke="url(#zemzami-drop-specular)"
            strokeWidth="7"
            strokeLinecap="round"
          />
          <ellipse cx="177" cy="224" rx="5.5" ry="9" fill="rgba(255,255,255,0.68)" />

          <path
            d="M 1206,112 C 1210,148 1212,182 1215,204"
            fill="none"
            stroke="url(#zemzami-drop-specular)"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <ellipse cx="1218" cy="208" rx="6" ry="8.5" fill="rgba(255,255,255,0.72)" />

          <path
            d="M 1368,94 C 1370,118 1371,138 1373,152"
            fill="none"
            stroke="url(#zemzami-drop-specular)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          <path
            d="M 634,112 C 648,130 664,139 682,136"
            fill="none"
            stroke="rgba(255,255,255,0.62)"
            strokeWidth="6"
            strokeLinecap="round"
          />

          <path
            d="M 382,108 C 396,118 412,119 426,112"
            fill="none"
            stroke="rgba(255,255,255,0.55)"
            strokeWidth="5"
            strokeLinecap="round"
          />

          <path
            d="M 862,56 C 928,36 1006,36 1072,58"
            fill="none"
            stroke="rgba(255,255,255,0.52)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          <path
            d="M 28,64 C 48,46 86,42 114,62"
            fill="none"
            stroke="rgba(255,255,255,0.62)"
            strokeWidth="5.5"
            strokeLinecap="round"
          />

          {/* Tiny realistic shimmering air micro-bubbles inside the thick nectar */}
          <circle cx="482" cy="54" r="4" fill="rgba(255,255,255,0.55)" />
          <circle cx="496" cy="64" r="2.2" fill="rgba(255,255,255,0.48)" />
          <circle cx="964" cy="42" r="3.4" fill="rgba(255,255,255,0.50)" />
          <circle cx="292" cy="66" r="2.8" fill="rgba(255,255,255,0.48)" />
          <circle cx="1142" cy="58" r="3.6" fill="rgba(255,255,255,0.52)" />
        </g>
      </svg>
    </div>
  );
}
