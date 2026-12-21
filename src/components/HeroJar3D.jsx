import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// Sculpt 3D vertex relief for set-back ZEMZAMI jar, olive-wood dipper, dual honeycombs & oak stump
function sculptDepthAt(u, imgY) {
  let z = 0;

  // 1. Set-back ZEMZAMI glass cylinder & clean gold cap (u: 0.373..0.627, imgY: 0.012..0.545)
  const nxJar = (u - 0.5) / 0.132;
  if (Math.abs(nxJar) < 1.0) {
    const vJarMask = smoothstep(0.008, 0.036, imgY) * (1.0 - smoothstep(0.515, 0.555, imgY));
    const cylJar = Math.sqrt(Math.max(0, 1.0 - nxJar * nxJar));
    z += cylJar * 0.34 * vJarMask;

    const lidMask = smoothstep(0.01, 0.026, imgY) * (1.0 - smoothstep(0.095, 0.12, imgY));
    z += cylJar * 0.024 * lidMask;
  }

  // 2. Front-left diagonal olive-wood honey dipper (grooved head + tapered handle)
  const keepoutJarL = smoothstep(0.35, 0.39, u);
  const dxHead = (u - 0.355) / 0.068;
  const dyHead = (imgY - 0.5) / 0.082;
  const rHead = Math.hypot(dxHead, dyHead);
  if (rHead < 1.0) {
    const headZ = Math.sqrt(Math.max(0, 1.0 - rHead * rHead)) * 0.36;
    z = Math.max(z, headZ * (1.0 - keepoutJarL * 0.25));
  }
  const handleT = Math.max(0, Math.min(1, (u - 0.125) / 0.22));
  const handleCenterY = 0.39 + handleT * 0.1;
  const handleDist = Math.abs(imgY - handleCenterY) / 0.028;
  if (u >= 0.12 && u <= 0.35 && handleDist < 1.0) {
    const prof = Math.sqrt(Math.max(0, 1.0 - handleDist * handleDist));
    z = Math.max(z, prof * (0.09 + handleT * 0.22));
  }

  // 3. Front-right macro hexagonal honeycombs (tall rear slab + smaller neat cube)
  const bigCombU = smoothstep(0.6, 0.625, u) * (1.0 - smoothstep(0.75, 0.775, u));
  const bigCombV = smoothstep(0.27, 0.3, imgY) * (1.0 - smoothstep(0.475, 0.505, imgY));
  if (bigCombU > 0.01 && bigCombV > 0.01) {
    const slabRelief = 0.18 + 0.1 * (1.0 - Math.abs((u - 0.688) / 0.09));
    z = Math.max(z, bigCombU * bigCombV * slabRelief);
  }

  const smallCombU = smoothstep(0.525, 0.548, u) * (1.0 - smoothstep(0.65, 0.675, u));
  const smallCombV = smoothstep(0.375, 0.4, imgY) * (1.0 - smoothstep(0.525, 0.555, imgY));
  if (smallCombU > 0.01 && smallCombV > 0.01) {
    const cubeRelief = 0.24 + 0.12 * (1.0 - Math.abs((u - 0.6) / 0.075));
    z = Math.max(z, smallCombU * smallCombV * cubeRelief);
  }

  // 4. Rustic oak tree stump front bark camber & foreground flowers
  const nxStump = Math.min(1, Math.abs(u - 0.5) / 0.4);
  const cylStump = Math.sqrt(Math.max(0, 1.0 - nxStump * nxStump));
  const barkMask = smoothstep(0.46, 0.62, imgY) * (1.0 - smoothstep(0.86, 0.99, imgY));
  z = Math.max(z, cylStump * 0.25 * barkMask);

  return z;
}

export default function HeroJar3D() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let isDisposed = false;
    let disposables = [];
    const track = (res) => {
      if (res) disposables.push(res);
      return res;
    };

    const rect = canvas.getBoundingClientRect();
    const initW = Math.max(260, rect.width || 440);
    const initH = Math.max(260, rect.height || 355);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, initW / initH, 0.1, 50);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(initW, initH, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;

    // Physical unit calibration for Three.js r173 (crisp sunlit studio key + warm rim sheen)
    const hemi = new THREE.HemisphereLight(0xffffff, 0xfff1c2, Math.PI * 0.94);
    scene.add(hemi);

    const sunKey = new THREE.DirectionalLight(0xfffdf6, Math.PI * 0.42);
    sunKey.position.set(2.0, 3.6, 4.4);
    scene.add(sunKey);

    const rimFill = new THREE.DirectionalLight(0xfff5d6, Math.PI * 0.16);
    rimFill.position.set(-3.2, 1.8, 3.2);
    scene.add(rimFill);

    let planeAspect = 1084 / 747;
    const planeH = 2.12;
    let planeW = planeH * planeAspect;

    const updateFraming = (w, h) => {
      const aspect = w / Math.max(1, h);
      camera.aspect = aspect;
      const halfFov = THREE.MathUtils.degToRad(16);
      const fitH = (planeH * 0.51) / Math.tan(halfFov);
      const fitW = (planeW * 0.505) / (aspect * Math.tan(halfFov));
      const camZ = Math.max(4.18, fitH, fitW);
      camera.position.set(0, -0.04, camZ);
      camera.updateProjectionMatrix();
    };
    updateFraming(initW, initH);

    // Firmly planted straight ensemble group (TABET — zero unnatural wobble)
    const ensembleGroup = new THREE.Group();
    ensembleGroup.position.set(0.04, -0.05, 0.08);
    scene.add(ensembleGroup);

    // Grounded soft meadow contact shadow beneath tree stump base
    const shadowCanvas = document.createElement('canvas');
    shadowCanvas.width = 512;
    shadowCanvas.height = 256;
    const sCtx = shadowCanvas.getContext('2d');
    const drawEllipse = (cx, cy, rx, ry, innerCol, midCol, outerCol) => {
      sCtx.save();
      sCtx.translate(cx, cy);
      sCtx.scale(1, ry / rx);
      const grad = sCtx.createRadialGradient(0, 0, rx * 0.08, 0, 0, rx);
      grad.addColorStop(0, innerCol);
      grad.addColorStop(0.5, midCol);
      grad.addColorStop(1, outerCol);
      sCtx.fillStyle = grad;
      sCtx.beginPath();
      sCtx.arc(0, 0, rx, 0, Math.PI * 2);
      sCtx.fill();
      sCtx.restore();
    };
    drawEllipse(256, 128, 228, 64, 'rgba(64, 26, 4, 0.34)', 'rgba(84, 38, 6, 0.14)', 'rgba(110, 58, 10, 0)');
    drawEllipse(256, 128, 152, 30, 'rgba(34, 12, 2, 0.48)', 'rgba(62, 26, 4, 0.18)', 'rgba(92, 42, 6, 0)');

    const shadowTex = track(new THREE.CanvasTexture(shadowCanvas));
    shadowTex.colorSpace = THREE.SRGBColorSpace;
    const shadowMesh = new THREE.Mesh(
      track(new THREE.PlaneGeometry(2.55, 0.84)),
      track(new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }))
    );
    shadowMesh.renderOrder = 1;
    shadowMesh.rotation.x = -Math.PI * 0.42;
    shadowMesh.position.set(0.04, -0.78, -0.08);
    scene.add(shadowMesh);

    // Load pristine natural cutout (NO animated dripping effects anywhere!)
    const loader = new THREE.TextureLoader();
    loader.load('/assets/zemzami_3d_cutout.webp?v=2', (tex) => {
      if (isDisposed) {
        tex.dispose();
        return;
      }
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy() || 4);
      track(tex);

      planeAspect = tex.image ? tex.image.width / tex.image.height : planeAspect;
      planeW = planeH * planeAspect;

      const curRect = canvas.getBoundingClientRect();
      updateFraming(Math.max(260, curRect.width || 440), Math.max(260, curRect.height || 355));

      const geo = track(new THREE.PlaneGeometry(planeW, planeH, 48, 56));
      const pos = geo.attributes.position;
      const uvs = geo.attributes.uv;
      for (let i = 0; i < pos.count; i += 1) {
        const u = uvs.getX(i);
        const imgY = 1.0 - uvs.getY(i);
        pos.setZ(i, sculptDepthAt(u, imgY));
      }
      geo.computeVertexNormals();

      const mat = track(
        new THREE.MeshStandardMaterial({
          map: tex,
          transparent: true,
          alphaTest: 0.012,
          roughness: 0.38,
          metalness: 0.04,
          side: THREE.FrontSide,
          depthWrite: true
        })
      );

      const jarMesh = new THREE.Mesh(geo, mat);
      jarMesh.renderOrder = 2;
      ensembleGroup.add(jarMesh);
      requestRender();
    });

    // Render-on-demand + IntersectionObserver: 0% GPU usage when idle or scrolled past hero!
    const targetLight = { x: 2.0, y: 3.6 };
    let isVisible = true;
    let rafId = 0;

    const renderLoop = () => {
      rafId = 0;
      if (!isVisible) return;
      const dx = targetLight.x - sunKey.position.x;
      const dy = targetLight.y - sunKey.position.y;
      sunKey.position.x += dx * 0.08;
      sunKey.position.y += dy * 0.08;
      renderer.render(scene, camera);
      if (Math.abs(dx) > 0.005 || Math.abs(dy) > 0.005) {
        rafId = requestAnimationFrame(renderLoop);
      }
    };

    const requestRender = () => {
      if (!isVisible || rafId) return;
      rafId = requestAnimationFrame(renderLoop);
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) requestRender();
      },
      { rootMargin: '120px' }
    );
    io.observe(canvas);

    const onMouseMove = (e) => {
      if (!isVisible) return;
      const nx = (e.clientX / window.innerWidth) * 2 - 1;
      const ny = -(e.clientY / window.innerHeight) * 2 + 1;
      targetLight.x = 2.0 + nx * 1.1;
      targetLight.y = 3.6 + ny * 0.6;
      requestRender();
    };

    const onResize = () => {
      const r = canvas.getBoundingClientRect();
      const w = Math.max(240, r.width);
      const h = Math.max(240, r.height);
      updateFraming(w, h);
      renderer.setSize(w, h, false);
      requestRender();
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('resize', onResize);
    requestRender();

    return () => {
      isDisposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('resize', onResize);
      disposables.forEach((res) => {
        if (res && typeof res.dispose === 'function') res.dispose();
      });
      disposables = [];
      renderer.dispose();
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      id="zemzami-hero-canvas"
      className="w-full h-full block select-none pointer-events-none"
      aria-label="3D ZEMZAMI Miel d'Oranger Honey Jar on Oak Tree Stump"
    />
  );
}
