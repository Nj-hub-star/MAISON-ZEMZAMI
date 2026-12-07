import { useCallback, useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle } from 'lucide-react';
import { TERROIR_PROFILES } from '../data/vitrineData';
import { soundEngine } from '../utils/soundEngine';

function drawBeaker(ctx, width, height) {
  const waterSurface = 92;
  const beakerBottom = height - 26;
  const beakerLeft = width * 0.2;
  const beakerRight = width * 0.8;
  const beakerWidth = beakerRight - beakerLeft;

  const waterGrad = ctx.createLinearGradient(0, waterSurface, 0, beakerBottom);
  waterGrad.addColorStop(0, 'rgba(56, 189, 248, 0.16)');
  waterGrad.addColorStop(1, 'rgba(14, 165, 233, 0.28)');
  ctx.fillStyle = waterGrad;
  ctx.fillRect(beakerLeft + 4, waterSurface, beakerWidth - 8, beakerBottom - waterSurface);

  ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(beakerLeft + 4, waterSurface);
  ctx.bezierCurveTo(width / 2, waterSurface + 4, width / 2, waterSurface + 4, beakerRight - 4, waterSurface);
  ctx.stroke();

  ctx.strokeStyle = 'rgba(255, 255, 255, 0.35)';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(beakerLeft, 36);
  ctx.lineTo(beakerLeft, beakerBottom);
  ctx.arcTo(beakerLeft, beakerBottom + 12, beakerLeft + 12, beakerBottom + 12, 12);
  ctx.lineTo(beakerRight - 12, beakerBottom + 12);
  ctx.arcTo(beakerRight, beakerBottom + 12, beakerRight, beakerBottom, 12);
  ctx.lineTo(beakerRight, 36);
  ctx.stroke();

  ctx.fillStyle = 'rgba(255, 255, 255, 0.42)';
  ctx.font = '10px monospace';
  for (let y = waterSurface + 24; y < beakerBottom; y += 34) {
    ctx.fillRect(beakerLeft + 6, y, 14, 1.5);
    const ml = Math.round(300 - (y - waterSurface) * 1.25);
    ctx.fillText(`${ml}ml`, beakerLeft + 24, y + 4);
  }
}

export default function PurityLabSection() {
  const canvasRef = useRef(null);
  const animStateRef = useRef({ running: false, rafId: 0 });

  const [selectedTerroir, setSelectedTerroir] = useState('oranger');
  const [trialResult, setTrialResult] = useState(null);
  const [isTesting, setIsTesting] = useState(false);

  const profile = TERROIR_PROFILES[selectedTerroir];

  const resetBeakerCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const rect = canvas.getBoundingClientRect();
    const dpr = window.devicePixelRatio || 1;
    canvas.width = Math.max(240, rect.width) * dpr;
    canvas.height = Math.max(200, rect.height) * dpr;
    const ctx = canvas.getContext('2d');
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, rect.width, rect.height);
    drawBeaker(ctx, rect.width, rect.height);
  }, []);

  useEffect(() => {
    resetBeakerCanvas();
    window.addEventListener('resize', resetBeakerCanvas);
    const state = animStateRef.current;
    return () => {
      cancelAnimationFrame(state.rafId);
      window.removeEventListener('resize', resetBeakerCanvas);
    };
  }, [resetBeakerCanvas]);

  const runTrial = (type) => {
    if (animStateRef.current.running) return;
    const canvas = canvasRef.current;
    if (!canvas) return;

    animStateRef.current.running = true;
    setIsTesting(true);
    setTrialResult(null);
    soundEngine.playDrop();

    const rect = canvas.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const ctx = canvas.getContext('2d');
    const waterSurface = 92;
    const beakerBottom = height - 26;

    const droplet = {
      x: width / 2,
      y: 28,
      vy: 1.5,
      radius: 9,
      settled: false,
      color: type === 'pure' ? '#f59e0b' : '#fcd34d'
    };
    const clouds = [];

    const step = () => {
      ctx.clearRect(0, 0, width, height);
      drawBeaker(ctx, width, height);

      if (!droplet.settled) {
        droplet.y += droplet.vy;
        if (droplet.y < waterSurface) {
          droplet.vy += 0.25;
        } else if (type === 'pure') {
          droplet.vy = 2.2;
          droplet.radius = Math.max(7, droplet.radius - 0.01);
          if (droplet.y >= beakerBottom) {
            droplet.y = beakerBottom;
            droplet.settled = true;
            setTrialResult('pure');
            soundEngine.playChime();
            animStateRef.current.running = false;
            setIsTesting(false);
          }
        } else {
          droplet.vy = 1.0;
          droplet.radius -= 0.16;
          for (let i = 0; i < 3; i += 1) {
            clouds.push({
              x: droplet.x + (Math.random() - 0.5) * 20,
              y: droplet.y + (Math.random() - 0.5) * 10,
              vx: (Math.random() - 0.5) * 1.5,
              vy: Math.random() * 0.8,
              alpha: 0.78,
              radius: Math.random() * 8 + 4
            });
          }
          if (droplet.radius <= 1.5 || droplet.y >= beakerBottom - 26) {
            droplet.settled = true;
            setTrialResult('diluted');
            animStateRef.current.running = false;
            setIsTesting(false);
          }
        }

        ctx.save();
        ctx.fillStyle = droplet.color;
        ctx.shadowColor = 'rgba(245, 158, 11, 0.8)';
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(droplet.x, droplet.y, Math.max(1, droplet.radius), 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      } else if (type === 'pure') {
        ctx.save();
        ctx.fillStyle = '#f59e0b';
        ctx.shadowColor = 'rgba(245, 158, 11, 0.9)';
        ctx.shadowBlur = 14;
        ctx.beginPath();
        ctx.ellipse(droplet.x, beakerBottom, 18, 9, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      for (let i = clouds.length - 1; i >= 0; i -= 1) {
        const p = clouds[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.012;
        if (p.alpha <= 0) {
          clouds.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(252, 211, 77, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      if (animStateRef.current.running || clouds.length > 0) {
        animStateRef.current.rafId = requestAnimationFrame(step);
      }
    };

    animStateRef.current.rafId = requestAnimationFrame(step);
  };

  return (
    <section
      id="lab"
      className="bg-white py-24 sm:py-28 relative border-b border-stone-200 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-12 relative">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.55 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-xs font-bold uppercase tracking-[0.25em] text-amber-700 block mb-2">
            Interactive Laboratory
          </span>
          <h2 className="font-serif text-4xl sm:text-5xl font-bold text-stone-950 mb-3 tracking-tight">
            THE LAB: Purity Simulator
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Experience the scientific physics of unheated raw honey through real-time viscosity and
            enzyme spectrometry.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
          {/* Card 1: Water Drop Purity Trial */}
          <div className="bg-white p-5 sm:p-8 rounded-3xl border border-stone-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  The &quot;Water Drop&quot; Purity Trial
                </h3>
                <p className="text-xs text-stone-500">
                  Pure raw honey forms an intact sinking bead. Diluted syrup dissolves immediately.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-[10px] font-bold uppercase shrink-0">
                Live Physics
              </span>
            </div>

            <div className="relative w-full h-[270px] bg-stone-950 rounded-2xl border border-stone-200 overflow-hidden mb-6 flex items-center justify-center">
              <canvas ref={canvasRef} id="viscosity-canvas" className="w-full h-full block" />
              {trialResult && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute bottom-4 left-3 right-3 text-center pointer-events-none"
                >
                  {trialResult === 'pure' ? (
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-emerald-500/20 border border-emerald-500/50 text-emerald-300 shadow-lg">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span className="font-semibold text-xs">
                        100% PURE RAW HONEY: Sinks intact &bull; Density {profile.density}
                      </span>
                    </div>
                  ) : (
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-rose-500/20 border border-rose-500/50 text-rose-300 shadow-lg">
                      <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0" />
                      <span className="font-semibold text-xs">
                        ADULTERATED SAMPLE: Dissolved rapidly in water
                      </span>
                    </div>
                  )}
                </motion.div>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                disabled={isTesting}
                onClick={() => runTrial('pure')}
                className="flex-1 bg-stone-950 text-white rounded-full py-3 px-5 text-xs font-semibold hover:bg-stone-800 disabled:opacity-60 transition-colors cursor-pointer"
              >
                Drop 100% Raw Honey
              </button>
              <button
                type="button"
                disabled={isTesting}
                onClick={() => runTrial('diluted')}
                className="flex-1 py-3 px-4 rounded-full text-xs font-bold border border-rose-200 text-rose-700 bg-rose-50 hover:bg-rose-100 disabled:opacity-60 transition-all cursor-pointer"
              >
                Drop Diluted Syrup
              </button>
            </div>
          </div>

          {/* Card 2: Enzyme Spectrometer */}
          <div className="bg-white p-5 sm:p-8 rounded-3xl border border-stone-200/80 shadow-[0_10px_30px_rgba(0,0,0,0.04)]">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
              <div>
                <h3 className="font-serif text-xl font-bold text-stone-900">
                  Enzyme Spectrometer
                </h3>
                <p className="text-xs text-stone-500">
                  Inspect molecular density and living enzyme activity across floral sources.
                </p>
              </div>
              <div className="text-xs font-bold text-amber-600 font-mono shrink-0">
                {profile.potency}% Active Potency
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-5">
              {Object.values(TERROIR_PROFILES).map((item) => {
                const active = selectedTerroir === item.key;
                return (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setSelectedTerroir(item.key)}
                    className={`relative p-2.5 rounded-xl border transition-all text-center cursor-pointer ${
                      active
                        ? 'border-stone-950 text-white'
                        : 'border-stone-200 text-stone-900 hover:border-amber-400'
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="spectrometerActiveTab"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                        className="absolute inset-0 bg-stone-950 rounded-[10px]"
                      />
                    )}
                    <span className="relative z-10 block text-xs font-bold">{item.label}</span>
                    <span
                      className={`relative z-10 text-[10px] ${
                        active ? 'text-amber-300' : 'text-stone-400'
                      }`}
                    >
                      {item.subtitle}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Active potency progress bar + tasting notes */}
            <div className="mb-5">
              <div className="flex items-center justify-between text-[11px] font-semibold text-stone-600 mb-1.5">
                <span>{profile.name}</span>
                <span>{profile.potency} / 100</span>
              </div>
              <div className="w-full h-2 rounded-full bg-stone-100 overflow-hidden">
                <motion.div
                  key={profile.key}
                  initial={{ width: 0 }}
                  animate={{ width: `${profile.potency}%` }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{ backgroundColor: profile.color }}
                />
              </div>
              <div className="flex flex-wrap gap-1.5 mt-3">
                {profile.notes.map((note) => (
                  <span
                    key={note}
                    className="px-2.5 py-0.5 text-[11px] rounded-full bg-amber-50 border border-amber-200 text-amber-900 font-medium"
                  >
                    {note}
                  </span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-center">
              <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-100">
                <span className="text-[10px] uppercase text-stone-400 block">Density</span>
                <span className="text-xs font-bold font-mono text-stone-900">{profile.density}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-100">
                <span className="text-[10px] uppercase text-stone-400 block">Moisture</span>
                <span className="text-xs font-bold font-mono text-stone-900">{profile.moisture}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-100">
                <span className="text-[10px] uppercase text-stone-400 block">MGO Bio</span>
                <span className="text-xs font-bold font-mono text-stone-900">{profile.mgo}</span>
              </div>
              <div className="p-2.5 rounded-xl bg-stone-50 border border-stone-100">
                <span className="text-[10px] uppercase text-stone-400 block">Diastase</span>
                <span className="text-xs font-bold font-mono text-stone-900">{profile.diastase}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
