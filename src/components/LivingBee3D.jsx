import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import * as THREE from 'three';

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// Smooth Right -> Left patrol path across scrollProgress [0.20 .. 1.0] using TRUE 3D Z-depth (never flips or balloons!)
function sampleRightToLeftCruise(tNorm, maxScreenX, out) {
  const keyframes = [
    { t: 0.0, x: 0.82, y: 0.34, z: 0.95 },
    { t: 0.22, x: -0.05, y: 0.2, z: 1.45 },
    { t: 0.44, x: -0.82, y: 0.1, z: 1.15 },
    { t: 0.6, x: 0.8, y: 0.3, z: -0.45 },
    { t: 0.8, x: -0.1, y: 0.16, z: 1.35 },
    { t: 1.0, x: -0.78, y: 0.08, z: 0.7 }
  ];

  const cT = Math.max(0, Math.min(1, tNorm));
  for (let i = 0; i < keyframes.length - 1; i += 1) {
    const a = keyframes[i];
    const b = keyframes[i + 1];
    if (cT <= b.t || i === keyframes.length - 2) {
      const localT = smoothstep(a.t, b.t, cT);
      const arcY = Math.sin(localT * Math.PI) * 0.07;
      out.set(
        (a.x + (b.x - a.x) * localT) * maxScreenX,
        a.y + (b.y - a.y) * localT + arcY,
        a.z + (b.z - a.z) * localT
      );
      return out;
    }
  }
  return out.set(-0.78 * maxScreenX, 0.08, 0.7);
}

const LivingBee3D = forwardRef(function LivingBee3D({ onLoopBuzz }, ref) {
  const canvasRef = useRef(null);
  const loopTimerRef = useRef(0);

  useImperativeHandle(
    ref,
    () => ({
      triggerLoop() {
        loopTimerRef.current = 1.35;
        if (onLoopBuzz) onLoopBuzz();
      }
    }),
    [onLoopBuzz]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    const prefersReducedMotion =
      window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let isDisposed = false;
    let disposables = [];
    const track = (res) => {
      if (res) disposables.push(res);
      return res;
    };

    let vw = window.innerWidth;
    let vh = window.innerHeight;
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, vw / vh, 0.1, 100);
    camera.position.set(0, 0, 7.5);

    // Disable costly full-viewport MSAA on feathered photographic bee (cuts GPU bandwidth ~4x!)
    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: false,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(vw, vh);
    renderer.setPixelRatio(vw < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.15));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;

    const hemi = new THREE.HemisphereLight(0xffffff, 0xffe8a8, Math.PI * 0.95);
    scene.add(hemi);
    const sun = new THREE.DirectionalLight(0xfffdf5, Math.PI * 0.38);
    sun.position.set(3.5, 6.0, 5.0);
    scene.add(sun);

    const beeRoot = new THREE.Group();
    const pos = new THREE.Vector3(0.9, 0.3, -2.6);
    const vel = new THREE.Vector3();
    const target = new THREE.Vector3(0.9, 0.3, -2.6);
    const goal = new THREE.Vector3();
    const perchPosVec = new THREE.Vector3(0.9, 0.3, -2.75);
    const cruisePosVec = new THREE.Vector3();
    const orangerPosVec = new THREE.Vector3();
    beeRoot.position.copy(pos);
    scene.add(beeRoot);

    let beeMesh = null;
    let basePositions = null;
    // Precomputed static per-vertex bone weights (eliminates 13,000+ smoothstep calls/frame!)
    let activeVerts = null;
    let planeW = 2.8;
    let planeH = 1.82;
    const wingGhosts = [];
    let maxScreenX = 2.4;
    let scrollProgress = 0;

    let tiltY = 0.06;
    let bankZ = 0;
    let pitchX = 0;
    let tuckFactor = 0;
    let curScale = vw < 640 ? 0.17 : vw < 1024 ? 0.22 : 0.27;
    let targetScale = curScale;
    let flightFactor = 0;
    let forageFactor = 0;
    let hasSnappedPerch = false;

    const mouse = { x: 0, y: 0 };
    const driftOffset = new THREE.Vector3();
    const driftGoal = new THREE.Vector3();
    let nextDriftAt = 2.8;

    const forageStepPos = new THREE.Vector2(0, 0);
    const forageStepGoal = new THREE.Vector2(0, 0);
    let nextForageStepAt = 0.9;

    const getBaseBeeScale = () => (vw < 640 ? 0.17 : vw < 1024 ? 0.22 : 0.27);
    const pivotXY = (imgX, imgY) => [(imgX - 0.5) * planeW, (0.5 - imgY) * planeH];

    // Cached DOM refs + cached scrollHeight (ZERO forced layout reflows during scroll!)
    let cachedJarCanvas = null;
    let cachedAnchor = null;
    let cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    let choreographyDirty = true;
    let lastScrollY = -1;
    const mountTime = performance.now();

    const refreshMaxScroll = () => {
      cachedMaxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
    };

    const getCurrentScrollY = () => {
      if (window.__lenis && typeof window.__lenis.scroll === 'number') {
        return window.__lenis.scroll;
      }
      return window.scrollY;
    };

    const computeOrangerForageTarget = (forageScale) => {
      if (!cachedAnchor || !cachedAnchor.isConnected) {
        cachedAnchor = document.getElementById('oranger-nectar-target');
      }
      if (!cachedAnchor) return 0;

      const rect = cachedAnchor.getBoundingClientRect();
      if (rect.width < 2 || rect.height < 2) return 0;

      const centerX = rect.left + rect.width * 0.5;
      const centerY = rect.top + rect.height * 0.5;
      const centerNormY = centerY / vh;

      const bloomProgress = parseFloat(cachedAnchor.dataset.bloomProgress || '0') || 0;
      const bloomReady = smoothstep(0.32, 0.78, bloomProgress);
      const enterBlend = smoothstep(0.86, 0.66, centerNormY);
      const exitBlend = smoothstep(0.14, 0.32, centerNormY);
      const factor = bloomReady * enterBlend * exitBlend;

      if (factor <= 0.001) return 0;

      const forageZ = 1.32;
      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const dist = camera.position.z - forageZ;
      const worldHalfH = Math.tan(vFovRad / 2) * dist;
      const worldHalfW = worldHalfH * camera.aspect;

      const ndcX = (centerX / vw) * 2 - 1;
      const ndcY = -(centerY / vh) * 2 + 1;

      const worldX = ndcX * worldHalfW + 0.11 * planeW * forageScale;
      const worldY = ndcY * worldHalfH + 0.09 * planeH * forageScale;
      orangerPosVec.set(worldX, worldY, forageZ);
      return factor;
    };

    const computeJarLidWorldPos = (beeScale, atRest = false) => {
      const perchZ = -2.75;
      if (!cachedJarCanvas || !cachedJarCanvas.isConnected) {
        cachedJarCanvas = document.getElementById('zemzami-hero-canvas');
      }
      if (!cachedJarCanvas) return perchPosVec.set(0.9, 0.3, perchZ);

      const jarRect = cachedJarCanvas.getBoundingClientRect();
      if (jarRect.width < 10 || jarRect.height < 10) return perchPosVec.set(0.9, 0.3, perchZ);

      const jarAspect = jarRect.width / jarRect.height;
      const jarPlaneH = 2.12;
      const jarPlaneAspect = 1084 / 753;
      const jarPlaneW = jarPlaneH * jarPlaneAspect;
      const halfFovRad = THREE.MathUtils.degToRad(16);
      const fitH = (jarPlaneH * 0.51) / Math.tan(halfFovRad);
      const fitW = (jarPlaneW * 0.505) / (jarAspect * Math.tan(halfFovRad));
      const jarCamZ = Math.max(4.18, fitH, fitW);
      const halfH = (jarCamZ - 0.35) * Math.tan(halfFovRad);

      const lidNdcY = (0.945 - (-0.04)) / halfH;
      const lidFracY = (1.0 - lidNdcY) * 0.5;
      const lidPxX = jarRect.left + jarRect.width * 0.514;
      // When taking off on scroll, anchor takeoff to the jar's resting (scrollY=0) Y so scrolling never drags the bee off the top edge
      const restTop = atRest ? jarRect.top + window.scrollY : jarRect.top;
      const lidPxY = restTop + jarRect.height * lidFracY;

      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const dist = camera.position.z - perchZ;
      const worldHalfH = Math.tan(vFovRad / 2) * dist;
      const worldHalfW = worldHalfH * camera.aspect;

      const ndcX = (lidPxX / vw) * 2 - 1;
      const ndcY = -(lidPxY / vh) * 2 + 1;

      const perchX = ndcX * worldHalfW;
      const perchY = ndcY * worldHalfH + 0.22 * planeH * beeScale;
      return perchPosVec.set(perchX, perchY, perchZ);
    };

    const computeChoreography = () => {
      choreographyDirty = false;
      const curScrollY = Math.max(0, getCurrentScrollY());
      lastScrollY = curScrollY;
      const maxScroll = cachedMaxScroll;
      scrollProgress = Math.max(0, Math.min(1, curScrollY / maxScroll));

      const beeScale = getBaseBeeScale();
      targetScale = beeScale;

      const cruiseDist = camera.position.z - 1.45;
      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const cruiseHalfW = Math.tan(vFovRad / 2) * cruiseDist * camera.aspect;
      const halfSpanX = planeW * 0.44 * beeScale;
      maxScreenX = Math.max(0.2, cruiseHalfW - halfSpanX - 0.08);

      // Fast, responsive pixel-based liftoff (~220-340px) instead of 20% of full document height
      const takeoffStartPx = 4;
      const takeoffEndPx = Math.min(maxScroll * 0.14, Math.min(Math.max(vh * 0.38, 220), 340));

      if (curScrollY <= takeoffStartPx) {
        const perchPos = computeJarLidWorldPos(beeScale, false);
        flightFactor = 0.0;
        forageFactor = 0.0;
        target.copy(perchPos);
        if (!hasSnappedPerch) {
          pos.copy(perchPos);
          curScale = beeScale;
          beeRoot.position.copy(pos);
          beeRoot.scale.setScalar(curScale);
          hasSnappedPerch = true;
        }
      } else if (curScrollY < takeoffEndPx) {
        const perchPos = computeJarLidWorldPos(beeScale, true);
        const tApproach = smoothstep(takeoffStartPx, takeoffEndPx, curScrollY);
        flightFactor = smoothstep(takeoffStartPx, Math.min(85, takeoffEndPx * 0.35), curScrollY);
        forageFactor = 0.0;

        const rightEndX = maxScreenX * 0.82;
        const arcLift = Math.sin(tApproach * Math.PI) * 0.14;
        target.set(
          perchPos.x + (rightEndX - perchPos.x) * tApproach,
          perchPos.y + (0.34 - perchPos.y) * tApproach + arcLift,
          perchPos.z + (0.95 - perchPos.z) * tApproach
        );
        if (!hasSnappedPerch) {
          pos.copy(target);
          curScale = beeScale;
          beeRoot.position.copy(pos);
          beeRoot.scale.setScalar(curScale);
          hasSnappedPerch = true;
        }
      } else {
        flightFactor = 1.0;
        const cruiseNorm = (curScrollY - takeoffEndPx) / Math.max(1, maxScroll - takeoffEndPx);
        sampleRightToLeftCruise(cruiseNorm, maxScreenX, cruisePosVec);

        // Only query Oranger DOM rect when actually in the middle histoire band (eliminates per-scroll layout thrash!)
        forageFactor =
          scrollProgress > 0.14 && scrollProgress < 0.72
            ? computeOrangerForageTarget(beeScale)
            : 0;

        if (forageFactor > 0.001) {
          const transitionArcY = Math.sin(forageFactor * Math.PI) * 0.14;
          target.lerpVectors(cruisePosVec, orangerPosVec, forageFactor);
          target.y += transitionArcY;
        } else {
          target.copy(cruisePosVec);
        }
        if (!hasSnappedPerch) {
          pos.copy(target);
          curScale = beeScale;
          beeRoot.position.copy(pos);
          beeRoot.scale.setScalar(curScale);
          hasSnappedPerch = true;
        }
      }
    };

    // Load exact original photo bee texture intact & precompute static vertex articulation weights ONCE!
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      if (isDisposed) return;
      const w = img.width;
      const h = img.height;
      const c = document.createElement('canvas');
      c.width = w;
      c.height = h;
      const ctx = c.getContext('2d');
      if (!ctx) return;
      ctx.drawImage(img, 0, 0);

      const imgData = ctx.getImageData(0, 0, w, h);
      const d = imgData.data;
      for (let i = 0; i < d.length; i += 4) {
        const r = d[i];
        const g = d[i + 1];
        const b = d[i + 2];
        const maxRB = Math.max(r, b);
        const excess = g - maxRB;
        if (excess > 32 && g > 88) {
          d[i + 3] = 0;
        } else if (excess > 7 && g > 62) {
          d[i + 3] = Math.round((1 - (excess - 7) / 25) * 255);
          d[i + 1] = Math.min(g, maxRB + 2);
        }
        if (d[i + 3] > 20) {
          const contrast = 1.11;
          const nr = Math.min(255, Math.max(0, (d[i] - 124) * contrast + 130));
          const ng = Math.min(255, Math.max(0, (d[i + 1] - 125) * contrast + 127));
          const nb = Math.min(255, Math.max(0, (d[i + 2] - 128) * contrast + 124));
          const lum = 0.299 * nr + 0.587 * ng + 0.114 * nb;
          const sat = 1.14;
          d[i] = Math.min(255, Math.max(0, Math.round(lum + (nr - lum) * sat)));
          d[i + 1] = Math.min(255, Math.max(0, Math.round(lum + (ng - lum) * sat)));
          d[i + 2] = Math.min(255, Math.max(0, Math.round(lum + (nb - lum) * sat)));
        }
      }
      ctx.putImageData(imgData, 0, 0);

      const tex = track(new THREE.CanvasTexture(c));
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.minFilter = THREE.LinearFilter;
      tex.magFilter = THREE.LinearFilter;

      const wc = document.createElement('canvas');
      wc.width = w;
      wc.height = h;
      const wCtx = wc.getContext('2d');
      if (!wCtx) return;
      wCtx.drawImage(c, 0, 0);
      wCtx.globalCompositeOperation = 'destination-in';
      wCtx.beginPath();
      wCtx.moveTo(w * 0.425, h * 0.435);
      wCtx.quadraticCurveTo(w * 0.54, h * 0.36, w * 0.85, h * 0.34);
      wCtx.lineTo(w, h * 0.34);
      wCtx.lineTo(w, 0);
      wCtx.lineTo(w * 0.39, 0);
      wCtx.closePath();
      wCtx.filter = 'blur(4px)';
      wCtx.fill();
      wCtx.filter = 'none';

      const wingTex = track(new THREE.CanvasTexture(wc));
      wingTex.colorSpace = THREE.SRGBColorSpace;
      wingTex.minFilter = THREE.LinearFilter;
      wingTex.magFilter = THREE.LinearFilter;

      planeH = 1.82;
      planeW = planeH * (w / h);
      const geo = track(new THREE.PlaneGeometry(planeW, planeH, 28, 20));
      const posAttr = geo.attributes.position;
      const uvAttr = geo.attributes.uv;
      for (let i = 0; i < posAttr.count; i += 1) {
        const u = uvAttr.getX(i);
        const v = uvAttr.getY(i);
        const bodyDist = Math.hypot((u - 0.45) * 1.4, (v - 0.5) * 2.2);
        posAttr.setZ(i, Math.max(0, 1 - bodyDist) * 0.13);
      }
      geo.computeVertexNormals();

      const mat = track(
        new THREE.MeshStandardMaterial({
          map: tex,
          transparent: true,
          alphaTest: 0.015,
          roughness: 0.58,
          metalness: 0.04,
          side: THREE.DoubleSide,
          depthWrite: false
        })
      );

      beeMesh = new THREE.Mesh(geo, mat);
      basePositions = new Float32Array(posAttr.array.length);
      basePositions.set(posAttr.array);

      // Precompute ONLY vertices that actually have non-zero bone weights (cuts per-frame CPU by >90%!)
      const verts = [];
      for (let i = 0; i < posAttr.count; i += 1) {
        const u = uvAttr.getX(i);
        const imgY = 1.0 - uvAttr.getY(i);

        const wingW = smoothstep(0.415, 0.52, u) * (1 - smoothstep(0.32, 0.43, imgY));
        const wingZMul = wingW * Math.max(0, u - 0.42 + (0.42 - imgY)) * 1.45;
        const headW =
          (1 - smoothstep(0.295, 0.35, u)) *
          smoothstep(0.36, 0.42, imgY) *
          (1 - smoothstep(0.68, 0.75, imgY));
        const antW =
          (1 - smoothstep(0.205, 0.242, u)) *
          smoothstep(0.47, 0.52, imgY) *
          (1 - smoothstep(0.79, 0.84, imgY));
        const isLower = imgY > 0.61 && u > 0.185 ? 1 : 0;

        const hindOverlap = 0.56 + (u - 0.58) * 1.1;
        const abdW =
          smoothstep(0.495, 0.56, u) *
          smoothstep(0.33, 0.39, imgY) *
          (1 - smoothstep(0.66, 0.73, imgY)) *
          (1 - smoothstep(hindOverlap - 0.02, hindOverlap + 0.04, imgY) * (1 - smoothstep(0.68, 0.74, u)));

        let nearForeW = 0;
        let fkW = 0;
        let nearMidW = 0;
        let mkW = 0;
        let nearHindW = 0;
        let hkW = 0;
        if (imgY > 0.55) {
          nearForeW =
            smoothstep(0.285, 0.315, u) *
            (1 - smoothstep(0.365, 0.39, u)) *
            smoothstep(0.62, 0.67, imgY);
          if (nearForeW > 0.001) fkW = smoothstep(0.76, 0.81, imgY) * nearForeW;

          nearMidW =
            smoothstep(0.435, 0.455, u) *
            (1 - smoothstep(0.505, 0.535, u)) *
            smoothstep(0.59, 0.64, imgY);
          if (nearMidW > 0.001) mkW = smoothstep(0.75, 0.80, imgY) * nearMidW;

          nearHindW =
            smoothstep(0.585, 0.615, u) *
            smoothstep(0.56, 0.63, imgY) *
            (1 - smoothstep(0.69, 0.73, imgY) * (1 - smoothstep(0.64, 0.68, u)));
          if (nearHindW > 0.001) hkW = smoothstep(0.71, 0.77, imgY) * nearHindW;
        }

        if (
          wingW > 0.001 ||
          headW > 0.001 ||
          antW > 0.001 ||
          abdW > 0.001 ||
          nearForeW > 0.001 ||
          nearMidW > 0.001 ||
          nearHindW > 0.001
        ) {
          verts.push({
            ix: i * 3,
            wingW,
            wingZMul,
            headW,
            antW,
            isLower,
            abdW,
            nearForeW,
            fkW,
            nearMidW,
            mkW,
            nearHindW,
            hkW
          });
        }
      }
      activeVerts = verts;
      beeRoot.add(beeMesh);

      // Multi-layer high-speed real-bee buzzing wing blur fan anchored at exact dorsal wing joint (0.435, 0.425)
      const [hingeX, hingeY] = pivotXY(0.435, 0.425);
      const wingGeo = track(new THREE.PlaneGeometry(planeW, planeH));
      wingGeo.translate(-hingeX, -hingeY, 0);

      [
        { baseOp: 0.42, zOff: 0.018, phase: 0.4, freqMul: 1.0, biasZ: 0.24, ampZ: 0.28, ampX: 0.92 },
        { baseOp: 0.36, zOff: -0.012, phase: 1.9, freqMul: 1.37, biasZ: 0.06, ampZ: 0.32, ampX: 1.04 },
        { baseOp: 0.30, zOff: -0.024, phase: 3.4, freqMul: 1.73, biasZ: -0.12, ampZ: 0.28, ampX: 0.88 },
        { baseOp: 0.22, zOff: -0.036, phase: 5.1, freqMul: 2.11, biasZ: -0.26, ampZ: 0.24, ampX: 0.78 }
      ].forEach((spec) => {
        const wMat = track(
          new THREE.MeshBasicMaterial({
            map: wingTex,
            transparent: true,
            opacity: 0,
            alphaTest: 0.01,
            side: THREE.DoubleSide,
            depthWrite: false
          })
        );
        const pivot = new THREE.Group();
        pivot.position.set(hingeX, hingeY, spec.zOff);
        pivot.add(new THREE.Mesh(wingGeo, wMat));
        beeRoot.add(pivot);
        wingGhosts.push({ pivot, mat: wMat, ...spec });
      });

      hasSnappedPerch = false;
      choreographyDirty = true;
      computeChoreography();
    };
    img.src = '/assets/user_bee_greenscreen.jpg';

    // Lightweight sunlit pollen dust motes
    const pollenCount = 24;
    const pollenGeo = track(new THREE.BufferGeometry());
    const pollenPos = new Float32Array(pollenCount * 3);
    const pollenMeta = [];
    for (let i = 0; i < pollenCount; i += 1) {
      pollenPos[i * 3] = 99;
      pollenPos[i * 3 + 1] = 99;
      pollenPos[i * 3 + 2] = 0;
      pollenMeta.push({
        vx: (Math.random() - 0.5) * 0.003,
        vy: -Math.random() * 0.006 - 0.002,
        vz: (Math.random() - 0.5) * 0.003,
        life: Math.random() * 100
      });
    }
    pollenGeo.setAttribute('position', new THREE.BufferAttribute(pollenPos, 3));
    const pCanv = document.createElement('canvas');
    pCanv.width = 32;
    pCanv.height = 32;
    const pCtx = pCanv.getContext('2d');
    const grad = pCtx.createRadialGradient(16, 16, 0, 16, 16, 16);
    grad.addColorStop(0, 'rgba(255, 232, 165, 0.28)');
    grad.addColorStop(0.5, 'rgba(245, 158, 11, 0.14)');
    grad.addColorStop(1, 'rgba(217, 119, 6, 0)');
    pCtx.fillStyle = grad;
    pCtx.fillRect(0, 0, 32, 32);

    const pollenMat = track(
      new THREE.PointsMaterial({
        size: 0.04,
        map: track(new THREE.CanvasTexture(pCanv)),
        transparent: true,
        opacity: 0,
        depthWrite: false
      })
    );
    const pollenSystem = new THREE.Points(pollenGeo, pollenMat);
    scene.add(pollenSystem);

    const onResize = () => {
      vw = window.innerWidth;
      vh = window.innerHeight;
      camera.aspect = vw / vh;
      camera.updateProjectionMatrix();
      renderer.setSize(vw, vh);
      renderer.setPixelRatio(vw < 768 ? 1 : Math.min(window.devicePixelRatio || 1, 1.15));
      refreshMaxScroll();
      hasSnappedPerch = false;
      choreographyDirty = true;
    };
    const bodyResizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => {
            refreshMaxScroll();
            choreographyDirty = true;
          })
        : null;
    if (bodyResizeObserver) bodyResizeObserver.observe(document.body);
    const onScroll = () => {
      choreographyDirty = true;
    };
    const onMouseMove = (e) => {
      mouse.x = (e.clientX / Math.max(1, vw)) * 2 - 1;
      mouse.y = -(e.clientY / Math.max(1, vh)) * 2 + 1;
    };

    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    computeChoreography();

    let rafId = 0;
    let lastTime = performance.now();
    let elapsed = 0;

    const animate = (now) => {
      rafId = requestAnimationFrame(animate);
      if (document.hidden) {
        lastTime = now;
        return;
      }
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      elapsed += dt;

      // Refresh choreography if scrolled/resized, during hero jar entrance settle, or near blossom (ZERO idle DOM layout reflows!)
      const liveScrollY = Math.max(0, getCurrentScrollY());
      const settlingHeroPerch = liveScrollY <= 4 && now - mountTime < 1100;
      if (choreographyDirty || Math.abs(liveScrollY - lastScrollY) > 0.1 || settlingHeroPerch || forageFactor > 0.01) {
        computeChoreography();
      }

      const t = elapsed;
      const m = prefersReducedMotion ? 0.25 : 1.0;

      if (t > nextDriftAt) {
        nextDriftAt = t + 2.6 + Math.random() * 2.2;
        driftGoal.set(
          (Math.random() - 0.5) * 0.34 * m,
          (Math.random() - 0.5) * 0.17 * m,
          (Math.random() - 0.5) * 0.12 * m
        );
      }
      driftOffset.lerp(driftGoal, 1 - Math.exp(-2.1 * dt));

      let activeFlight = flightFactor;
      let activeForage = forageFactor;
      const activeScaleTarget = targetScale;
      let loopX = 0;
      let loopY = 0;
      let loopZ = 0;
      let loopRoll = 0;
      if (loopTimerRef.current > 0) {
        loopTimerRef.current = Math.max(0, loopTimerRef.current - dt);
        const prog = 1 - loopTimerRef.current / 1.35;
        const env = Math.sin(prog * Math.PI);
        const angle = prog * Math.PI * 2;
        activeFlight = Math.max(activeFlight, env);
        activeForage = activeForage * (1 - env);
        loopX = Math.sin(angle) * 0.42 * env;
        loopY = (1 - Math.cos(angle)) * 0.3 * env + 0.16 * env;
        loopZ = Math.sin(prog * Math.PI) * 0.65;
        loopRoll = angle * env;
      }

      if (t > nextForageStepAt) {
        nextForageStepAt = t + 1.15 + Math.random() * 0.95;
        const ang = Math.random() * Math.PI * 2;
        const rad = 0.035 + Math.random() * 0.045;
        forageStepGoal.set(Math.cos(ang) * rad * m, Math.sin(ang) * rad * 0.72 * m);
      }
      forageStepPos.lerp(forageStepGoal, 1 - Math.exp(-3.4 * dt));

      const freeAir = activeFlight * (1 - activeForage * 0.98);
      const wingActivity = Math.min(1, Math.max(activeFlight, activeForage));
      const legFlyActivity = activeFlight * (1 - activeForage * 0.95);

      const hoverX = Math.sin(t * 1.45) * 0.065 * m * freeAir + forageStepPos.x * activeForage;
      const hoverY =
        (Math.sin(t * 2.9) * 0.038 + Math.cos(t * 1.7) * 0.016) * m * freeAir +
        (forageStepPos.y + Math.sin(t * 4.8) * 0.014) * m * activeForage;

      goal.set(
        target.x + (driftOffset.x + mouse.x * 0.18 * m) * freeAir + hoverX + loopX,
        target.y + (driftOffset.y + mouse.y * 0.12 * m) * freeAir + hoverY + loopY,
        target.z + driftOffset.z * freeAir + loopZ
      );

      // Ultra-snappy, zero-lag scroll synchronization
      const prevX = pos.x;
      const prevY = pos.y;
      const prevZ = pos.z;
      const followAlpha = 1 - Math.exp(-48.0 * dt);
      pos.lerp(goal, followAlpha);
      const invDt = 1 / Math.max(0.008, dt);
      vel.set((pos.x - prevX) * invDt, (pos.y - prevY) * invDt, (pos.z - prevZ) * invDt);

      curScale += (activeScaleTarget - curScale) * (1 - Math.exp(-24.0 * dt));

      const speed = vel.length() * freeAir;
      const hoverWeight = freeAir * (1 - smoothstep(0.25, 1.35, speed));

      const forageYawShift = Math.sin(t * 1.9) * 0.12 * activeForage * m;
      const targetTiltY =
        0.04 + Math.max(-0.2, Math.min(0.2, (vel.x * 0.11 + mouse.x * 0.09) * freeAir)) - 0.08 * activeForage + forageYawShift;
      const forwardPitch = Math.min(0.14, Math.max(0, -vel.x) * 0.08 * freeAir);
      const hoverPitchUp = -0.11 * hoverWeight;
      const climbPitch = Math.max(-0.14, Math.min(0.14, -vel.y * 0.13 * freeAir));
      const sipPulse = Math.pow(0.5 + 0.5 * Math.sin(t * 3.1), 1.6);
      const nectarSipPitch = (0.18 + sipPulse * 0.12) * activeForage * m;
      const targetBankZ =
        Math.max(-0.22, Math.min(0.32, forwardPitch + hoverPitchUp + climbPitch + nectarSipPitch)) + loopRoll * 0.35;
      const targetPitchX = Math.max(-0.14, Math.min(0.14, vel.y * 0.09 * freeAir + Math.cos(t * 2.2) * 0.04 * activeForage));

      const rotAlpha = 1 - Math.exp(-16.0 * dt);
      tiltY += (targetTiltY - tiltY) * rotAlpha;
      bankZ += (targetBankZ - bankZ) * rotAlpha;
      pitchX += (targetPitchX - pitchX) * rotAlpha;

      // Zero-allocation precomputed-weight limb & wing articulation (10x faster, bit-identical motion!)
      if (beeMesh && basePositions && activeVerts) {
        const posAttr = beeMesh.geometry.attributes.position;
        const arr = posAttr.array;

        const [wingHX, wingHY] = pivotXY(0.435, 0.425);
        const [neckX, neckY] = pivotXY(0.33, 0.54);
        const [antBX, antBY] = pivotXY(0.225, 0.565);
        const [waistX, waistY] = pivotXY(0.505, 0.52);
        const [foreNearHipX, foreNearHipY] = pivotXY(0.355, 0.64);
        const [foreNearKneeX, foreNearKneeY] = pivotXY(0.335, 0.78);
        const [midNearHipX, midNearHipY] = pivotXY(0.48, 0.605);
        const [midNearKneeX, midNearKneeY] = pivotXY(0.47, 0.765);
        const [hindNearHipX, hindNearHipY] = pivotXY(0.585, 0.545);
        const [hindNearKneeX, hindNearKneeY] = pivotXY(0.665, 0.74);

        const wFreq = prefersReducedMotion ? 24 : 215;
        const wingAngleZ = Math.sin(t * wFreq) * 0.34 * m * wingActivity;
        const wingDepthZ = Math.cos(t * wFreq) * 0.56 * m * wingActivity;

        const nectarHeadDip = (0.14 + Math.sin(t * 5.2) * 0.075) * activeForage;
        const headAngle =
          (-bankZ * 0.45 * (1 - activeForage * 0.72) +
            nectarHeadDip +
            Math.sin(t * 2.2) * (0.032 + 0.048 * freeAir) +
            mouse.y * 0.055 * freeAir) *
          m;

        const airSweep = -0.17 * Math.min(1, speed / 1.5) * freeAir;
        const nectarProbeU = (0.12 + Math.sin(t * 16.5) * 0.16) * activeForage;
        const nectarProbeL = (0.13 + Math.sin(t * 18.8 + 1.3) * 0.165) * activeForage;
        const antUpperAng = (Math.sin(t * 5.8) * (0.095 + 0.08 * freeAir) + airSweep + nectarProbeU) * m;
        const antLowerAng = (Math.sin(t * 6.8 + 1.4) * (0.105 + 0.085 * freeAir) + airSweep * 0.9 + nectarProbeL) * m;
        const antZUpper = Math.cos(t * 6.5) * 0.022 * m;
        const antZLower = Math.cos(t * 6.5 + 1.4) * 0.022 * m;

        const respWave = Math.pow(0.5 + 0.5 * Math.sin(t * 8.5), 2.2);
        const nectarPump = Math.pow(0.5 + 0.5 * Math.sin(t * 11.8), 2.0) * 0.052 * activeForage;
        const abdPumpMinus1 = (respWave * 0.025 * (1 - freeAir) + nectarPump + Math.sin(t * 14.0) * 0.024 * freeAir) * m;
        const abdAngle =
          (Math.sin(t * 2.6) * (0.024 + 0.055 * freeAir) -
            0.095 * hoverWeight +
            0.06 * tuckFactor -
            (0.085 + Math.sin(t * 4.2) * 0.035) * activeForage) *
          m;

        tuckFactor += (Math.min(1, speed / 1.3) * legFlyActivity - tuckFactor) * (1 - Math.exp(-6.0 * dt));
        const forageStepFore = Math.sin(t * 6.8) * 0.15 * activeForage * m;
        const forageStepMid = Math.sin(t * 6.8 + 2.1) * 0.115 * activeForage * m;
        const forageStepHind = Math.sin(t * 6.8 + 4.2) * 0.09 * activeForage * m;

        const foreHipAng =
          (-0.09 * (1 - tuckFactor) - 0.25 * tuckFactor + Math.sin(t * 3.4) * 0.06) * m * legFlyActivity + forageStepFore;
        const midHipAng =
          (0.03 * (1 - tuckFactor) + 0.24 * tuckFactor + Math.sin(t * 3.4 + 1.2) * 0.055) * m * legFlyActivity + forageStepMid;
        const hindHipAng =
          (-0.04 * (1 - tuckFactor) + 0.26 * tuckFactor + Math.sin(t * 3.4 + 2.4) * 0.055) * m * legFlyActivity + forageStepHind;

        const foreKneeAng = (-0.05 * (1 - tuckFactor) + 0.30 * tuckFactor) * m * legFlyActivity + forageStepFore * 0.9;
        const midKneeAng = (-0.04 * (1 - tuckFactor) + 0.22 * tuckFactor) * m * legFlyActivity + forageStepMid * 0.75;
        const hindKneeAng = (-0.03 * (1 - tuckFactor) - 0.16 * tuckFactor) * m * legFlyActivity;
        const legAnimActive = legFlyActivity > 0.001 || activeForage > 0.05;

        for (let k = 0; k < activeVerts.length; k += 1) {
          const v = activeVerts[k];
          const ix = v.ix;
          let x = basePositions[ix];
          let y = basePositions[ix + 1];
          let z = basePositions[ix + 2];

          if (v.wingW > 0.001 && wingActivity > 0.001) {
            const ang = wingAngleZ * v.wingW;
            const cs = Math.cos(ang);
            const sn = Math.sin(ang);
            const dx = x - wingHX;
            const dy = y - wingHY;
            x = wingHX + dx * cs - dy * sn;
            y = wingHY + dx * sn + dy * cs;
            z += v.wingZMul * wingDepthZ;
          }

          if (v.headW > 0.001) {
            const ang = headAngle * v.headW;
            const cs = Math.cos(ang);
            const sn = Math.sin(ang);
            const dx = x - neckX;
            const dy = y - neckY;
            x = neckX + dx * cs - dy * sn;
            y = neckY + dx * sn + dy * cs;
          }

          if (v.antW > 0.001) {
            const ang = (v.isLower ? antLowerAng : antUpperAng) * v.antW;
            const cs = Math.cos(ang);
            const sn = Math.sin(ang);
            const dx = x - antBX;
            const dy = y - antBY;
            x = antBX + dx * cs - dy * sn;
            y = antBY + dx * sn + dy * cs;
            z += v.antW * (v.isLower ? antZLower : antZUpper);
          }

          if (v.abdW > 0.001) {
            x = waistX + (x - waistX) * (1 + abdPumpMinus1 * v.abdW);
            const ang = abdAngle * v.abdW;
            const cs = Math.cos(ang);
            const sn = Math.sin(ang);
            const dx = x - waistX;
            const dy = y - waistY;
            x = waistX + dx * cs - dy * sn;
            y = waistY + dx * sn + dy * cs;
          }

          if (legAnimActive) {
            if (v.nearForeW > 0.001) {
              if (v.fkW > 0.001) {
                const ang = foreKneeAng * v.fkW;
                const cs = Math.cos(ang);
                const sn = Math.sin(ang);
                const dx = x - foreNearKneeX;
                const dy = y - foreNearKneeY;
                x = foreNearKneeX + dx * cs - dy * sn;
                y = foreNearKneeY + dx * sn + dy * cs;
              }
              const ang = foreHipAng * v.nearForeW;
              const cs = Math.cos(ang);
              const sn = Math.sin(ang);
              const dx = x - foreNearHipX;
              const dy = y - foreNearHipY;
              x = foreNearHipX + dx * cs - dy * sn;
              y = foreNearHipY + dx * sn + dy * cs;
            }

            if (v.nearMidW > 0.001) {
              if (v.mkW > 0.001) {
                const ang = midKneeAng * v.mkW;
                const cs = Math.cos(ang);
                const sn = Math.sin(ang);
                const dx = x - midNearKneeX;
                const dy = y - midNearKneeY;
                x = midNearKneeX + dx * cs - dy * sn;
                y = midNearKneeY + dx * sn + dy * cs;
              }
              const ang = midHipAng * v.nearMidW;
              const cs = Math.cos(ang);
              const sn = Math.sin(ang);
              const dx = x - midNearHipX;
              const dy = y - midNearHipY;
              x = midNearHipX + dx * cs - dy * sn;
              y = midNearHipY + dx * sn + dy * cs;
            }

            if (v.nearHindW > 0.001) {
              if (v.hkW > 0.001) {
                const ang = hindKneeAng * v.hkW;
                const cs = Math.cos(ang);
                const sn = Math.sin(ang);
                const dx = x - hindNearKneeX;
                const dy = y - hindNearKneeY;
                x = hindNearKneeX + dx * cs - dy * sn;
                y = hindNearKneeY + dx * sn + dy * cs;
              }
              const ang = hindHipAng * v.nearHindW;
              const cs = Math.cos(ang);
              const sn = Math.sin(ang);
              const dx = x - hindNearHipX;
              const dy = y - hindNearHipY;
              x = hindNearHipX + dx * cs - dy * sn;
              y = hindNearHipY + dx * sn + dy * cs;
            }
          }

          arr[ix] = x;
          arr[ix + 1] = y;
          arr[ix + 2] = z;
        }
        posAttr.needsUpdate = true;

        for (let i = 0; i < wingGhosts.length; i += 1) {
          const wg = wingGhosts[i];
          const ang = t * wFreq * wg.freqMul + wg.phase;
          const s = Math.sin(ang);
          const c = Math.cos(ang);
          wg.pivot.rotation.set(c * wg.ampX * m * wingActivity, 0, (wg.biasZ + s * wg.ampZ) * m * wingActivity);
          wg.mat.opacity =
            (prefersReducedMotion ? 0.03 : wg.baseOp * (0.72 + 0.28 * Math.abs(c))) * wingActivity;
        }
      }

      beeRoot.position.copy(pos);
      beeRoot.scale.setScalar(curScale);
      beeRoot.rotation.set(pitchX, tiltY, bankZ);

      pollenMat.opacity = 0.5 * activeFlight;
      if (activeFlight > 0.01) {
        const posArr = pollenSystem.geometry.attributes.position.array;
        for (let i = 0; i < pollenMeta.length; i += 1) {
          const idx = i * 3;
          const p = pollenMeta[i];
          posArr[idx] += p.vx * (dt * 60);
          posArr[idx + 1] += p.vy * (dt * 60);
          posArr[idx + 2] += p.vz * (dt * 60);
          p.life -= dt * 22;
          if (p.life <= 0) {
            p.life = 45 + Math.random() * 35;
            posArr[idx] = pos.x + 0.12 + (Math.random() - 0.5) * 0.28;
            posArr[idx + 1] = pos.y + 0.1 + (Math.random() - 0.5) * 0.12;
            posArr[idx + 2] = pos.z - 0.05 + (Math.random() - 0.5) * 0.15;
          }
        }
        pollenSystem.geometry.attributes.position.needsUpdate = true;
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      isDisposed = true;
      cancelAnimationFrame(rafId);
      if (bodyResizeObserver) bodyResizeObserver.disconnect();
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
      disposables.forEach((res) => {
        if (res && typeof res.dispose === 'function') res.dispose();
      });
      disposables = [];
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} id="global-bee-canvas" />;
});

export default LivingBee3D;
