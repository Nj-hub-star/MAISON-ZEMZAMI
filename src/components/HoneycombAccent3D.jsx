export default function HoneycombAccent3D({
  variant = 'a',
  side = 'right',
  topClass = 'top-16',
  tiltDeg = 0,
  sizeClass = 'w-[165px] lg:w-[205px] xl:w-[238px]',
  edgeOffsetClass = ''
}) {
  const src = variant === 'b' ? '/assets/honeycomb_chunk_b.png' : '/assets/honeycomb_chunk_a.png';
  const defaultSidePos =
    side === 'left'
      ? '-left-10 lg:-left-6 xl:-left-2'
      : '-right-10 lg:-right-6 xl:-right-2';
  const sidePos = edgeOffsetClass || defaultSidePos;

  return (
    <div
      aria-hidden="true"
      className={`hidden md:block absolute ${sidePos} ${topClass} z-10 pointer-events-none select-none`}
    >
      {/* 100% STILL (tabet — zero mouse movement, zero scroll wobble) with realistic 3D depth shadows */}
      <div
        className={`relative ${sizeClass}`}
        style={{
          transform: tiltDeg ? `rotate(${tiltDeg}deg)` : undefined
        }}
      >
        {/* Warm sunlit ambient golden aura behind the translucent raw honeycomb */}
        <div
          className="absolute inset-4 rounded-full blur-2xl opacity-45"
          style={{
            background:
              'radial-gradient(circle, rgba(245,158,11,0.34) 0%, rgba(251,191,36,0.12) 55%, transparent 78%)'
          }}
        />

        {/* Crisp 8K raw dripping golden honeycomb with layered 3D studio drop shadow */}
        <img
          src={src}
          alt=""
          draggable={false}
          className="relative w-full h-auto block object-contain"
          style={{
            filter:
              'drop-shadow(0 20px 24px rgba(120, 53, 15, 0.25)) drop-shadow(0 5px 8px rgba(180, 83, 9, 0.16))'
          }}
        />
      </div>
    </div>
  );
}
