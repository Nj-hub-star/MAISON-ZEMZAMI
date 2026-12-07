import { useEffect, useRef } from 'react';

// Hardware-accelerated living golden-silk, subtle honeycomb light-rings & floating pollen bokeh
// Unifies the entire page into one continuous, quietly alive Maison ZEMZAMI canvas!
export default function AmbientCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReduced =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ctx = canvas.getContext('2d');
    if (!ctx) return undefined;

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Floating sunlit golden pollen sparkles
    const motes = Array.from({ length: 30 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 2.2 + (i % 5) * 1.45,
      vx: (Math.random() - 0.5) * 0.22,
      vy: -0.16 - Math.random() * 0.28,
      phase: Math.random() * Math.PI * 2,
      speed: 0.7 + Math.random() * 0.9,
      depth: 0.3 + Math.random() * 0.9
    }));

    // Delicate geometric honeycomb light-hexagons drifting subtly across the canvas
    const hexes = Array.from({ length: 8 }, (_, i) => ({
      x: (i / 8) * width + Math.random() * 140,
      y: Math.random() * height,
      size: 26 + (i % 4) * 14,
      rot: Math.random() * Math.PI,
      vRot: (Math.random() - 0.5) * 0.0025,
      vy: -0.10 - Math.random() * 0.14,
      phase: Math.random() * Math.PI * 2
    }));

    let scrollY = window.scrollY;
    let smoothScroll = scrollY;
    let mouseX = 0;
    let mouseY = 0;
    let smoothMX = 0;
    let smoothMY = 0;

    const onScroll = () => {
      scrollY = window.scrollY;
    };
    const onMouse = (e) => {
      mouseX = (e.clientX / Math.max(1, width)) * 2 - 1;
      mouseY = (e.clientY / Math.max(1, height)) * 2 - 1;
    };

    window.addEventListener('resize', resize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouse, { passive: true });

    const drawHexagon = (cx, cy, radius, rotation, alpha) => {
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(rotation);
      ctx.beginPath();
      for (let s = 0; s < 6; s += 1) {
        const ang = (s * Math.PI) / 3;
        const px = Math.cos(ang) * radius;
        const py = Math.sin(ang) * radius;
        if (s === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.strokeStyle = `rgba(217, 134, 18, ${alpha.toFixed(3)})`;
      ctx.lineWidth = 1.15;
      ctx.stroke();
      ctx.restore();
    };

    let rafId = 0;
    let last = performance.now();
    let elapsed = 0;

    const render = (now) => {
      rafId = requestAnimationFrame(render);
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      if (!prefersReduced) elapsed += dt;

      smoothScroll += (scrollY - smoothScroll) * (1 - Math.exp(-6 * dt));
      smoothMX += (mouseX - smoothMX) * (1 - Math.exp(-4 * dt));
      smoothMY += (mouseY - smoothMY) * (1 - Math.exp(-4 * dt));

      ctx.clearRect(0, 0, width, height);

      const t = elapsed;
      const scrollPhase = smoothScroll * 0.0014;

      // 1) Flowing Golden Honey-Silk Light Ribbons (visible yet super delicate!)
      for (let r = 0; r < 3; r += 1) {
        const baseY = height * (0.24 + r * 0.28) - ((smoothScroll * (0.06 + r * 0.025)) % (height * 0.35));
        ctx.beginPath();
        const amp = 28 + r * 14;
        const freq = 0.0022 + r * 0.0005;
        for (let x = -20; x <= width + 20; x += 28) {
          const y =
            baseY +
            Math.sin(x * freq + t * (0.42 + r * 0.12) + scrollPhase * 1.4 + r * 2.1) * amp +
            Math.cos(x * freq * 0.6 - t * 0.28 + r) * (amp * 0.45) +
            smoothMY * (14 + r * 6);
          if (x === -20) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const grad = ctx.createLinearGradient(0, baseY - amp, width, baseY + amp);
        grad.addColorStop(0, 'rgba(245, 168, 22, 0.0)');
        grad.addColorStop(0.28, `rgba(232, 152, 24, ${(0.095 - r * 0.018).toFixed(3)})`);
        grad.addColorStop(0.55, `rgba(245, 184, 46, ${(0.125 - r * 0.02).toFixed(3)})`);
        grad.addColorStop(0.82, `rgba(217, 119, 6, ${(0.08 - r * 0.015).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(245, 168, 22, 0.0)');

        ctx.strokeStyle = grad;
        ctx.lineWidth = 36 + r * 16;
        ctx.lineCap = 'round';
        ctx.stroke();
      }

      // 2) Delicate Floating Honeycomb Hexagons
      for (let i = 0; i < hexes.length; i += 1) {
        const h = hexes[i];
        if (!prefersReduced) {
          h.y += h.vy;
          h.rot += h.vRot;
        }
        if (h.y < -h.size * 2) {
          h.y = height + h.size * 2;
          h.x = Math.random() * width;
        }
        const pulse = 0.065 + 0.055 * (0.5 + 0.5 * Math.sin(t * 0.85 + h.phase));
        drawHexagon(
          h.x + smoothMX * 18,
          h.y + smoothMY * 12,
          h.size,
          h.rot,
          pulse
        );
      }

      // 3) Warm Sunlit Golden Pollen Bokeh Sparkles
      for (let i = 0; i < motes.length; i += 1) {
        const m = motes[i];
        if (!prefersReduced) {
          m.x += m.vx + Math.sin(t * 0.6 + m.phase) * 0.14;
          m.y += m.vy;
        }
        if (m.y < -20) {
          m.y = height + 20;
          m.x = Math.random() * width;
        }
        if (m.x < -20) m.x = width + 20;
        if (m.x > width + 20) m.x = -20;

        const px = m.x + smoothMX * 22 * m.depth;
        const py = m.y + smoothMY * 16 * m.depth;
        const alpha = 0.22 + 0.32 * (0.5 + 0.5 * Math.sin(t * m.speed + m.phase));

        const g = ctx.createRadialGradient(px, py, 0, px, py, m.r * 2.2);
        g.addColorStop(0, `rgba(217, 130, 14, ${(alpha * 0.85).toFixed(3)})`);
        g.addColorStop(0.5, `rgba(245, 178, 36, ${(alpha * 0.42).toFixed(3)})`);
        g.addColorStop(1, 'rgba(245, 178, 36, 0)');
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(px, py, m.r * 2.2, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    rafId = requestAnimationFrame(render);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouse);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full pointer-events-none z-[1]"
    />
  );
}
