import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';

/* ============================================================================
   NATIVE-HD REAL-PHOTO CYLINDRICAL ARRIVAL-SPIN JAR
   • 100% UNTOUCHED, RAZOR-SHARP 300-DPI REAL PHOTOGRAPH when settled at center
     or hovered — ZERO quality shifting, ZERO low-res hover jitter!
   • ONLY while incoming / gliding along the Agrumea wheel (|spinRad| > 0.025),
     projects the 360° ZEMZAMI label around the real glass cylinder at FULL
     1:1 native pixel resolution so the jar visibly rotates smoothly as it
     arrives and locks crystal-sharp front-facing the instant it hits center!
   ============================================================================ */

const CYLINDER_SPECS = {
  oranger: {
    labelUrl: '/assets/catalog_labels/label_oranger.png',
    xL: 0.031,
    xR: 0.969,
    yTop: 0.305,
    yBot: 0.677,
    topSmile: 0.0115,
    botSmile: 0.0165,
    backBg: '#fae018',
    backText: '#4d1f0a',
    goldBands: false,
    honeycomb: false,
    netWeight: '900 g · 450 g · 250 g'
  },
  'toutes-fleurs': {
    labelUrl: '/assets/catalog_labels/label_toutes_fleurs.png',
    xL: 0.031,
    xR: 0.969,
    yTop: 0.306,
    yBot: 0.680,
    topSmile: 0.0115,
    botSmile: 0.0165,
    backBg: '#f08935',
    backText: '#4a1808',
    goldBands: true,
    honeycomb: true,
    netWeight: '900 g · 450 g · 250 g · 125 g'
  },
  thym: {
    labelUrl: '/assets/catalog_labels/label_thym.png',
    xL: 0.028,
    xR: 0.969,
    yTop: 0.292,
    yBot: 0.666,
    topSmile: 0.0105,
    botSmile: 0.0165,
    backBg: '#fae018',
    backText: '#442052',
    goldBands: false,
    honeycomb: false,
    netWeight: '900 g · 450 g · 250 g'
  },
  eucalyptus: {
    labelUrl: '/assets/catalog_labels/label_eucalyptus.png',
    xL: 0.031,
    xR: 0.969,
    yTop: 0.320,
    yBot: 0.696,
    topSmile: 0.0115,
    botSmile: 0.0175,
    backBg: '#74483a',
    backText: '#fff3df',
    goldBands: true,
    honeycomb: true,
    netWeight: '900 g · 450 g · 250 g'
  },
  boite: {
    labelUrl: '/assets/catalog_labels/label_boite.png',
    xL: 0.038,
    xR: 0.955,
    yTop: 0.055,
    yBot: 0.926,
    topSmile: 0.012,
    botSmile: 0.024,
    backBg: '#ec822b',
    backText: '#4d1709',
    goldBands: false,
    honeycomb: true,
    isTin: true,
    netWeight: '850 g · 450 g · 225 g'
  }
};

function drawHoneycombBg(ctx, w, h, strokeStyle) {
  ctx.save();
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = 1.8;
  const r = 24;
  const dx = r * 1.5;
  const dy = r * Math.sqrt(3);
  for (let col = -1; col <= w / dx + 2; col += 1) {
    for (let row = -1; row <= h / dy + 2; row += 1) {
      const cx = col * dx;
      const cy = row * dy + (col % 2 === 0 ? 0 : dy / 2);
      ctx.beginPath();
      for (let k = 0; k < 6; k += 1) {
        const ang = (Math.PI / 3) * k;
        const px = cx + r * Math.cos(ang);
        const py = cy + r * Math.sin(ang);
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawBackCopy(ctx, cx, w, h, spec, product) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = spec.backText;
  ctx.font = '700 34px "Playfair Display", Georgia, serif';
  ctx.fillText('MAISON ZEMZAMI', cx, h * 0.24);
  ctx.font = '600 16px "Plus Jakarta Sans", sans-serif';
  ctx.globalAlpha = 0.78;
  ctx.fillText('MAÎTRE APICULTEUR · DEPUIS 1960', cx, h * 0.32);
  ctx.globalAlpha = 1;
  ctx.strokeStyle = spec.backText;
  ctx.globalAlpha = 0.28;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.26, h * 0.37);
  ctx.lineTo(cx + w * 0.26, h * 0.37);
  ctx.stroke();
  ctx.globalAlpha = 1;
  ctx.font = '700 28px "Playfair Display", Georgia, serif';
  ctx.fillText(product.name, cx, h * 0.48);
  ctx.font = '700 23px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(product.arabic, cx, h * 0.56);
  ctx.font = '600 15px "Plus Jakarta Sans", sans-serif';
  ctx.globalAlpha = 0.85;
  ctx.fillText('100% PUR MIEL NATUREL DU MAROC', cx, h * 0.66);
  ctx.fillText('ONSSA : MA M.3.8.13', cx, h * 0.73);
  ctx.fillText(`Formats : ${spec.netWeight}`, cx, h * 0.80);

  ctx.globalAlpha = 0.8;
  const bw = 136;
  const bh = 28;
  const bx = cx - bw / 2;
  const by = h * 0.84;
  const pat = [2, 1, 3, 1, 1, 2, 1, 3, 1, 2, 1, 1, 2, 2, 1, 2, 1, 3, 1, 2, 2, 1, 2, 1, 2];
  let cur = bx;
  pat.forEach((p, idx) => {
    const sw = p * 2.6;
    if (idx % 2 === 0 && cur + sw <= bx + bw) ctx.fillRect(cur, by, sw, bh);
    cur += sw;
  });
  ctx.restore();
}

function buildWrapCanvas(frontImg, spec, product) {
  const cw = 1600;
  const ch = spec.isTin ? 760 : 520;
  const c = document.createElement('canvas');
  c.width = cw;
  c.height = ch;
  const ctx = c.getContext('2d');

  ctx.fillStyle = spec.backBg;
  ctx.fillRect(0, 0, cw, ch);

  if (spec.honeycomb) {
    drawHoneycombBg(
      ctx,
      cw,
      ch,
      spec.backBg === '#74483a' ? 'rgba(255,232,190,0.16)' : 'rgba(255,255,255,0.28)'
    );
  }

  if (spec.goldBands) {
    const grad = ctx.createLinearGradient(0, 0, cw, 0);
    grad.addColorStop(0, '#c89b3c');
    grad.addColorStop(0.25, '#f5df8c');
    grad.addColorStop(0.5, '#b68629');
    grad.addColorStop(0.75, '#f7e498');
    grad.addColorStop(1, '#c89b3c');
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, cw, Math.round(ch * 0.055));
    ctx.fillRect(0, Math.round(ch * 0.945), cw, Math.round(ch * 0.055));
  }

  drawBackCopy(ctx, 0, cw * 0.44, ch, spec, product);
  drawBackCopy(ctx, cw, cw * 0.44, ch, spec, product);

  const frontW = Math.round(cw * (spec.isTin ? 0.50 : 0.48));
  const frontX = Math.round((cw - frontW) / 2);
  ctx.drawImage(frontImg, frontX, 0, frontW, ch);

  const f = 26;
  const gL = ctx.createLinearGradient(frontX, 0, frontX + f, 0);
  gL.addColorStop(0, spec.backBg);
  gL.addColorStop(1, 'rgba(255,255,255,0)');
  ctx.fillStyle = gL;
  ctx.fillRect(frontX, 0, f, ch);

  const gR = ctx.createLinearGradient(frontX + frontW - f, 0, frontX + frontW, 0);
  gR.addColorStop(0, 'rgba(255,255,255,0)');
  gR.addColorStop(1, spec.backBg);
  ctx.fillStyle = gR;
  ctx.fillRect(frontX + frontW - f, 0, f, ch);

  return c;
}

const CylindricalRealJar = forwardRef(function CylindricalRealJar({ product, heightCss }, ref) {
  const canvasRef = useRef(null);
  const wrapRef = useRef(null);
  const lastAngleRef = useRef(999);
  const spec = CYLINDER_SPECS[product.id] || null;

  useEffect(() => {
    if (!spec) return undefined;
    let cancelled = false;
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (cancelled) return;
      wrapRef.current = buildWrapCanvas(img, spec, product);
      lastAngleRef.current = 999;
    };
    img.src = spec.labelUrl;
    return () => {
      cancelled = true;
    };
  }, [product, spec]);

  // Imperative 60fps arrival-only cylindrical spin renderer (100% locked sharp photograph at rest!)
  useImperativeHandle(
    ref,
    () => ({
      setArrivalSpin(spinRad) {
        if (!spec || !wrapRef.current || !canvasRef.current) return;
        const canvas = canvasRef.current;

        // Dead-front at center -> hide overlay completely so 100% untouched 300-DPI studio photo shines!
        const absSpin = Math.abs(spinRad);
        const blend = absSpin < 0.028 ? 0 : Math.min(1, (absSpin - 0.028) / 0.14);
        canvas.style.opacity = blend <= 0.005 ? '0' : blend.toFixed(3);
        if (blend <= 0.005) return;

        if (Math.abs(spinRad - lastAngleRef.current) < 0.004) return;
        lastAngleRef.current = spinRad;

        const ctx = canvas.getContext('2d');
        const cw = canvas.width;
        const ch = canvas.height;
        const wrap = wrapRef.current;
        const ww = wrap.width;
        const wh = wrap.height;

        ctx.clearRect(0, 0, cw, ch);

        const x0 = Math.round(spec.xL * cw);
        const x1 = Math.round(spec.xR * cw);
        const cx = (x0 + x1) * 0.5;
        const radius = (x1 - x0) * 0.5;

        // Crisp 2px HD slices at full 420px canvas width
        const step = 2;
        for (let x = x0; x < x1; x += step) {
          const nx = Math.max(-0.992, Math.min(0.992, (x + step * 0.5 - cx) / radius));
          const theta = Math.asin(nx);
          const curve = 1.0 - nx * nx;
          const yt = (spec.yTop + spec.topSmile * curve) * ch;
          const yb = (spec.yBot + spec.botSmile * curve) * ch;
          const sliceH = Math.max(1, yb - yt);

          let u = 0.5 + (theta + spinRad) / (Math.PI * 2);
          u = ((u % 1) + 1) % 1;
          const sx = Math.floor(u * (ww - 2));

          ctx.drawImage(wrap, sx, 0, 2, wh, x, yt, step + 0.5, sliceH);

          // Subtle natural curved-cylinder limb shading
          const cosT = Math.cos(theta);
          const shadeAlpha = Math.max(0, (1 - cosT) * 0.36);
          if (shadeAlpha > 0.015) {
            ctx.fillStyle = `rgba(38, 14, 4, ${shadeAlpha.toFixed(3)})`;
            ctx.fillRect(x, yt, step + 0.5, sliceH);
          }

          // Subtle vertical studio glass reflection
          const specPeak = Math.exp(-Math.pow((nx + 0.44) * 5.2, 2)) * 0.20;
          if (specPeak > 0.015) {
            ctx.fillStyle = `rgba(255, 252, 240, ${specPeak.toFixed(3)})`;
            ctx.fillRect(x, yt, step + 0.5, sliceH);
          }
        }
      }
    }),
    [spec]
  );

  return (
    <div className="relative">
      <img
        src={product.image}
        alt={`${product.name} — ${product.arabic}`}
        draggable={false}
        className="block w-auto object-contain select-none"
        style={{
          height: heightCss,
          filter:
            'drop-shadow(0 28px 30px rgba(48, 22, 8, 0.22)) drop-shadow(0 6px 12px rgba(48, 22, 8, 0.11))'
        }}
      />
      {spec && (
        <canvas
          ref={canvasRef}
          width={spec.isTin ? 440 : 380}
          height={spec.isTin ? 548 : 668}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none select-none"
          style={{ opacity: 0 }}
        />
      )}
    </div>
  );
});

export default CylindricalRealJar;
