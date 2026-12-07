export default function HoneyDripDivider({ flip = false }) {
  return (
    <div
      aria-hidden="true"
      className="relative z-20 w-full h-0 pointer-events-none select-none overflow-visible"
    >
      {/* Crisp sunlit liquid-gold horizon hairline anchoring the section transition */}
      <div
        className="absolute inset-x-0 -top-[2px] h-[3px]"
        style={{
          background:
            'linear-gradient(90deg, rgba(245,158,11,0.55) 0%, rgba(251,191,36,0.92) 25%, rgba(217,119,6,0.95) 50%, rgba(251,191,36,0.92) 75%, rgba(245,158,11,0.55) 100%)'
        }}
      />

      {/* Full intact 8K translucent golden honey drips — NEVER cropped at bottom so every teardrop tip stays 100% rounded! */}
      <div className="absolute inset-x-0 top-0 w-full overflow-x-clip overflow-y-visible">
        <div
          className={`flex items-start w-full origin-top scale-y-[0.76] ${flip ? '-scale-x-100' : ''}`}
          style={{
            filter: 'drop-shadow(0 6px 10px rgba(146, 64, 14, 0.14))'
          }}
        >
          <img
            src="/assets/honey_drip_divider.png"
            alt=""
            draggable={false}
            className="w-1/2 sm:w-1/3 lg:w-1/4 h-auto block shrink-0"
          />
          <img
            src="/assets/honey_drip_divider.png"
            alt=""
            draggable={false}
            className="w-1/2 sm:w-1/3 lg:w-1/4 h-auto block shrink-0 -scale-x-100"
          />
          <img
            src="/assets/honey_drip_divider.png"
            alt=""
            draggable={false}
            className="hidden sm:block sm:w-1/3 lg:w-1/4 h-auto shrink-0"
          />
          <img
            src="/assets/honey_drip_divider.png"
            alt=""
            draggable={false}
            className="hidden lg:block lg:w-1/4 h-auto shrink-0 -scale-x-100"
          />
        </div>
      </div>
    </div>
  );
}
