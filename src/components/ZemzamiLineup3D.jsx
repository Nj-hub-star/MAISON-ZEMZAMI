import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// Refined, architecturally straight 3D surface curvature (gentle Z-relief catches dynamic sunlight WITHOUT ever bending vertical edges or lids!)
function sculptArchitecturalRelief(shape, u, imgY) {
  const nx = Math.max(-1, Math.min(1, (u - 0.5) / 0.48));
  if (shape === 'boxes') {
    // Crisp rigid planar carton faces: front-right box sits slightly ahead of back-left box with zero bowing
    const isFrontBox = smoothstep(0.47, 0.53, u) * smoothstep(0.24, 0.30, imgY);
    return 0.02 + isFrontBox * 0.045;
  }
  if (shape === 'portion') {
    // Sculpted 3D rectangular 20g honey barquette: front cup lip & amber base pop forward while foil lid recedes gently!
    const topSlope = (1.0 - smoothstep(0.04, 0.68, imgY)) * -0.045;
    const cupLip = smoothstep(0.54, 0.68, imgY) * (1.0 - smoothstep(0.74, 0.92, imgY)) * 0.065;
    const baseRound = Math.sqrt(Math.max(0, 1.0 - nx * nx * 0.65)) * 0.055;
    return baseRound + topSlope + cupLip;
  }
  if (shape === 'hex') {
    // Crisp 3-facet hexagonal glass jar: flat center face + gentle 60° side facets
    const absNx = Math.abs(nx);
    const hex = absNx < 0.44 ? 1.0 : Math.max(0, 1.0 - (absNx - 0.44) / 0.56);
    return hex * 0.095;
  }
  // Smooth true cylindrical surface for glass jars, squeeze bottle & collector tin
  return Math.sqrt(Math.max(0, 1.0 - nx * nx)) * 0.1;
}

// Create ultra-refined dual-layer studio floor contact shadow (crisp base ambient occlusion + directional sunlit cast shadow!)
function createStudioShadowTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');

  const drawEllipse = (cx, cy, rx, ry, innerCol, midCol, outerCol) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const grad = ctx.createRadialGradient(0, 0, rx * 0.06, 0, 0, rx);
    grad.addColorStop(0, innerCol);
    grad.addColorStop(0.48, midCol);
    grad.addColorStop(1, outerCol);
    ctx.fillStyle = grad;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };

  // Soft directional studio shadow trailing slightly left (key light from upper-right)
  drawEllipse(226, 134, 228, 58, 'rgba(60, 30, 8, 0.24)', 'rgba(80, 44, 12, 0.10)', 'rgba(110, 66, 20, 0)');
  // Tight crisp ambient-occlusion contact crease right where glass/box meets the polished floor
  drawEllipse(256, 128, 174, 24, 'rgba(30, 12, 2, 0.54)', 'rgba(56, 26, 6, 0.20)', 'rgba(92, 48, 12, 0)');

  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Create a soft vertical-fade floor reflection material (polished warm-ivory luxury studio surface!)
function createReflectionMaterial(tex) {
  const uniforms = {
    uMap: { value: tex },
    uOpacity: { value: 0.20 }
  };

  const mat = new THREE.ShaderMaterial({
    uniforms,
    transparent: true,
    depthWrite: false,
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,
    fragmentShader: `
      uniform sampler2D uMap;
      uniform float uOpacity;
      varying vec2 vUv;
      void main() {
        // Flip vertically so bottom of jar mirrors directly below y = 0 and fades smoothly into the cream studio floor
        vec2 flippedUv = vec2(vUv.x, 1.0 - vUv.y);
        vec4 col = texture2D(uMap, flippedUv);
        // vUv.y = 1.0 at top edge (touching jar base), 0.0 at bottom edge (deep in floor)
        float fade = pow(smoothstep(0.68, 1.0, vUv.y), 1.85);
        float alpha = col.a * fade * uOpacity;
        if (alpha < 0.004) discard;
        // Blend softly toward #fcf9f2 alabaster silk studio floor tone for natural glossy counter bounce
        vec3 ivory = vec3(0.988, 0.976, 0.949);
        vec3 reflColor = mix(col.rgb, ivory, 0.20);
        gl_FragColor = vec4(reflColor, alpha);
      }
    `
  });

  mat.userData.reflUniforms = uniforms;
  return mat;
}

// Exact uniformly spaced 9-product ZEMZAMI studio lineup (identical 0.14 visual gap between every pair!)
const STUDIO_PRODUCT_SPECS = [
  {
    id: 'tea-4011',
    url: '/assets/products/hd_1_4011.webp?v=2',
    shape: 'boxes',
    aspect: 618 / 560,
    height: 1.52,
    x: -5.249,
    z: 0.0,
    bottomTrim: 0.018,
    shadowScale: 1.06
  },
  {
    id: 'petit-abi',
    url: '/assets/products/hd_2_petit_abi.webp?v=2',
    shape: 'bottle',
    aspect: 326 / 545,
    height: 1.86,
    x: -3.807,
    z: 0.0,
    bottomTrim: 0.018,
    shadowScale: 1.04
  },
  {
    id: 'oranger',
    url: '/assets/products/hd_3_oranger.webp?v=2',
    shape: 'jar',
    aspect: 305 / 555,
    height: 2.24,
    x: -2.573,
    z: 0.0,
    bottomTrim: 0.018,
    shadowScale: 1.08
  },
  {
    id: 'toutes-fleurs',
    url: '/assets/products/hd_4_toutes_fleurs.webp?v=2',
    shape: 'jar',
    aspect: 380 / 688,
    height: 2.66,
    x: -1.17,
    z: 0.0,
    bottomTrim: 0.015,
    shadowScale: 1.08
  },
  {
    id: 'thym',
    url: '/assets/products/hd_5_thym.webp?v=2',
    shape: 'jar',
    aspect: 341 / 598,
    height: 2.24,
    x: 0.263,
    z: 0.0,
    bottomTrim: 0.017,
    shadowScale: 1.08
  },
  {
    id: 'eucalyptus',
    url: '/assets/products/hd_6_eucalyptus.webp?v=2',
    shape: 'jar',
    aspect: 336 / 592,
    height: 2.24,
    x: 1.602,
    z: 0.0,
    bottomTrim: 0.017,
    shadowScale: 1.08
  },
  {
    id: 'gingembre',
    url: '/assets/products/hd_7_gingembre.webp?v=2',
    shape: 'hex',
    aspect: 345 / 463,
    height: 1.68,
    x: 2.926,
    z: 0.0,
    bottomTrim: 0.022,
    shadowScale: 1.08
  },
  {
    id: 'toutes-fleurs-tin',
    url: '/assets/products/hd_8_tin.webp?v=2',
    shape: 'tin',
    aspect: 0.77,
    height: 1.88,
    x: 4.336,
    z: 0.0,
    bottomTrim: 0.019,
    shadowScale: 1.08
  },
  {
    id: 'portion-20g',
    url: '/assets/products/hd_9_portion_20g.webp?v=2',
    shape: 'portion',
    aspect: 640 / 386,
    height: 0.56,
    x: 5.614,
    z: 0.0,
    bottomTrim: 0.025,
    shadowScale: 0.96
  }
];

export default function ZemzamiLineup3D({ onSelectProduct }) {
  const canvasRef = useRef(null);
  const onSelectProductRef = useRef(onSelectProduct);
  onSelectProductRef.current = onSelectProduct;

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
    const initW = Math.max(320, rect.width || 1280);
    const initH = Math.max(260, rect.height || 500);

    const scene = new THREE.Scene();
    // 135mm ARCHITECTURAL TELEPHOTO LENS (fov = 13.5°) — ZERO wide-angle fisheye lean, 100% razor-vertical jars & boxes!
    const camera = new THREE.PerspectiveCamera(13.5, initW / initH, 0.5, 90);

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

    // Bright, crisp, commercial studio lighting calibrated for Three.js r173
    const hemi = new THREE.HemisphereLight(0xffffff, 0xfff5dc, Math.PI * 0.94);
    scene.add(hemi);

    const sunKey = new THREE.DirectionalLight(0xfffdf8, Math.PI * 0.40);
    sunKey.position.set(4.5, 6.5, 10.0);
    scene.add(sunKey);

    const rimFill = new THREE.DirectionalLight(0xfff6de, Math.PI * 0.18);
    rimFill.position.set(-6.0, 2.5, 6.0);
    scene.add(rimFill);

    // Stage floor at y = 0; eye-level horizontal camera keeps all vertical edges 100% dead-parallel!
    const stageGroup = new THREE.Group();
    scene.add(stageGroup);

    const camLookY = 1.18;
    let baseCamZ = 21.5;

    const updateFraming = (w, h) => {
      const aspect = w / Math.max(1, h);
      camera.aspect = aspect;
      const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
      // Fit full horizontal span (~12.4 units including 20g portion on the side) & vertical span
      const fitW = (6.32 / aspect) / Math.tan(halfFov);
      const fitH = 1.92 / Math.tan(halfFov);
      baseCamZ = Math.max(fitW, fitH, 16.5);
      camera.position.set(0, camLookY, baseCamZ);
      camera.lookAt(0, camLookY, 0);
      camera.updateProjectionMatrix();
    };
    updateFraming(initW, initH);

    // Subtle hairline horizon sheen anchoring the polished warm-ivory studio surface seamlessly into #fffdf7
    const sheenCanvas = document.createElement('canvas');
    sheenCanvas.width = 512;
    sheenCanvas.height = 64;
    const shCtx = sheenCanvas.getContext('2d');
    const shGrad = shCtx.createRadialGradient(256, 32, 20, 256, 32, 250);
    shGrad.addColorStop(0.0, 'rgba(180, 128, 52, 0.09)');
    shGrad.addColorStop(0.55, 'rgba(180, 128, 52, 0.035)');
    shGrad.addColorStop(1.0, 'rgba(180, 128, 52, 0.0)');
    shCtx.fillStyle = shGrad;
    shCtx.fillRect(0, 0, 512, 64);
    const sheenTex = track(new THREE.CanvasTexture(sheenCanvas));
    sheenTex.colorSpace = THREE.SRGBColorSpace;
    const floorSheen = new THREE.Mesh(
      track(new THREE.PlaneGeometry(12.6, 0.95)),
      track(new THREE.MeshBasicMaterial({ map: sheenTex, transparent: true, depthWrite: false }))
    );
    floorSheen.rotation.x = -Math.PI * 0.48;
    floorSheen.position.set(0, -0.02, 0.0);
    floorSheen.renderOrder = 0;
    stageGroup.add(floorSheen);

    const shadowTex = track(createStudioShadowTexture());
    const loader = new THREE.TextureLoader();
    const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy() || 4);

    const entries = [];
    const pickTargets = [];

    STUDIO_PRODUCT_SPECS.forEach((spec, idx) => {
      const planeH = spec.height;
      const planeW = planeH * spec.aspect;
      // Exact sub-pixel floor contact offset so every jar base sits flush at y = 0!
      const trimOffset = planeH * spec.bottomTrim;

      const tex = track(
        loader.load(spec.url, () => {
          if (!isDisposed) requestRender();
        })
      );
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = maxAniso;

      // 1) Main sculpted 3D studio product mesh
      const root = new THREE.Group();
      root.position.set(spec.x, 0, spec.z);
      root.userData.productId = spec.id;
      stageGroup.add(root);

      const geo = track(new THREE.PlaneGeometry(planeW, planeH, 16, 24));
      geo.translate(0, planeH * 0.5 - trimOffset, 0);
      const pos = geo.attributes.position;
      const uvs = geo.attributes.uv;
      for (let i = 0; i < pos.count; i += 1) {
        const u = uvs.getX(i);
        const imgY = 1.0 - uvs.getY(i);
        pos.setZ(i, sculptArchitecturalRelief(spec.shape, u, imgY));
      }
      geo.computeVertexNormals();

      const mat = track(
        new THREE.MeshStandardMaterial({
          map: tex,
          transparent: true,
          alphaTest: 0.025,
          roughness: spec.shape === 'boxes' ? 0.50 : 0.31,
          metalness: spec.shape === 'tin' ? 0.14 : 0.03,
          side: THREE.FrontSide,
          depthWrite: true
        })
      );

      const mesh = new THREE.Mesh(geo, mat);
      mesh.userData.productId = spec.id;
      mesh.renderOrder = 10 + idx;
      root.add(mesh);
      pickTargets.push(mesh);

      // 2) Polished warm-ivory studio floor reflection right below y = 0 (moves inversely & fades when hovered!)
      const reflGeo = track(new THREE.PlaneGeometry(planeW, planeH));
      reflGeo.translate(0, -planeH * 0.5 + trimOffset, 0);
      const reflMat = track(createReflectionMaterial(tex));
      const reflMesh = new THREE.Mesh(reflGeo, reflMat);
      reflMesh.position.set(spec.x, 0, spec.z - 0.01);
      reflMesh.renderOrder = 1;
      stageGroup.add(reflMesh);

      // 3) Crisp dual-layer ambient-occlusion contact crease + soft sunlit directional shadow on the floor
      const sMat = track(
        new THREE.MeshBasicMaterial({
          map: shadowTex,
          transparent: true,
          opacity: 0.94,
          depthWrite: false
        })
      );
      const sMesh = new THREE.Mesh(
        track(new THREE.PlaneGeometry(planeW * spec.shadowScale, spec.shape === 'portion' ? 0.24 : 0.42)),
        sMat
      );
      sMesh.rotation.x = -Math.PI * 0.47;
      sMesh.position.set(spec.x, 0.005 + idx * 0.0005, spec.z + 0.01);
      sMesh.renderOrder = 2;
      stageGroup.add(sMesh);

      entries.push({
        id: spec.id,
        root,
        reflMesh,
        reflUniforms: reflMat.userData.reflUniforms,
        shadowMesh: sMesh,
        shadowMat: sMat,
        baseX: spec.x,
        baseZ: spec.z,
        curY: 0,
        curZ: spec.z,
        curScale: 1
      });
    });

    const raycaster = new THREE.Raycaster();
    const pointer = new THREE.Vector2(-9, -9);
    const targetCam = { x: 0, y: camLookY };
    const targetLight = { x: 4.5, y: 6.5 };
    let hoveredId = null;

    const getHitProductId = (clientX, clientY) => {
      const r = canvas.getBoundingClientRect();
      if (r.width < 10 || r.height < 10) return null;
      pointer.x = ((clientX - r.left) / r.width) * 2 - 1;
      pointer.y = -((clientY - r.top) / r.height) * 2 + 1;
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(pickTargets, false);
      return hits.length > 0 ? hits[0].object.userData.productId || null : null;
    };

    let rafId = 0;
    let isVisible = false;
    let lastTime = performance.now();

    const animate = (now) => {
      rafId = 0;
      if (!isVisible) return;

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const camLerp = 1 - Math.exp(-3.8 * dt);
      const dCamX = targetCam.x - camera.position.x;
      const dCamY = targetCam.y - camera.position.y;
      camera.position.x += dCamX * camLerp;
      camera.position.y += dCamY * camLerp;
      camera.position.z = baseCamZ;
      camera.lookAt(0, camLookY, 0);

      const dLightX = targetLight.x - sunKey.position.x;
      const dLightY = targetLight.y - sunKey.position.y;
      sunKey.position.x += dLightX * camLerp;
      sunKey.position.y += dLightY * camLerp;

      const itemLerp = 1 - Math.exp(-8.0 * dt);
      let needsMoreFrames =
        Math.abs(dCamX) > 0.002 ||
        Math.abs(dCamY) > 0.002 ||
        Math.abs(dLightX) > 0.005 ||
        Math.abs(dLightY) > 0.005;

      entries.forEach((entry) => {
        const isHovered = entry.id === hoveredId;

        const goalY = isHovered ? 0.14 : 0.0;
        const goalZ = entry.baseZ + (isHovered ? 0.24 : 0.0);
        const goalScale = isHovered ? 1.04 : 1.0;

        const dy = goalY - entry.curY;
        const dz = goalZ - entry.curZ;
        const ds = goalScale - entry.curScale;
        if (Math.abs(dy) > 0.001 || Math.abs(dz) > 0.001 || Math.abs(ds) > 0.001) {
          needsMoreFrames = true;
        }

        entry.curY += dy * itemLerp;
        entry.curZ += dz * itemLerp;
        entry.curScale += ds * itemLerp;

        entry.root.position.set(entry.baseX, entry.curY, entry.curZ);
        entry.root.scale.setScalar(entry.curScale);

        const liftNorm = Math.min(1, entry.curY / 0.14);
        entry.reflMesh.position.set(entry.baseX, -entry.curY * 0.85, entry.curZ - 0.01);
        entry.reflMesh.scale.setScalar(entry.curScale);
        entry.reflUniforms.uOpacity.value = 0.20 - liftNorm * 0.10;

        entry.shadowMesh.position.z = entry.curZ + 0.01;
        entry.shadowMesh.scale.setScalar(1.0 + liftNorm * 0.18);
        entry.shadowMat.opacity = 0.94 - liftNorm * 0.36;
      });

      renderer.render(scene, camera);

      if (needsMoreFrames) {
        rafId = requestAnimationFrame(animate);
      }
    };

    function requestRender() {
      if (!isVisible || rafId) return;
      lastTime = performance.now();
      rafId = requestAnimationFrame(animate);
    }

    // Keep 3D camera & studio lighting TABET (steady — zero shifting when moving the mouse)
    const onCanvasPointerMove = (e) => {
      const hit = getHitProductId(e.clientX, e.clientY);
      if (hit !== hoveredId) {
        hoveredId = hit;
        canvas.style.cursor = hit ? 'pointer' : 'default';
        requestRender();
      }
    };

    const onCanvasPointerLeave = () => {
      hoveredId = null;
      canvas.style.cursor = 'default';
      requestRender();
    };

    const onCanvasClick = (e) => {
      const hit = getHitProductId(e.clientX, e.clientY);
      if (hit && onSelectProductRef.current) {
        onSelectProductRef.current(hit);
      }
    };

    const onResize = () => {
      const r = canvas.getBoundingClientRect();
      const w = Math.max(280, r.width);
      const h = Math.max(240, r.height);
      updateFraming(w, h);
      renderer.setSize(w, h, false);
      requestRender();
    };

    canvas.addEventListener('pointermove', onCanvasPointerMove, { passive: true });
    canvas.addEventListener('pointerleave', onCanvasPointerLeave, { passive: true });
    canvas.addEventListener('click', onCanvasClick);
    window.addEventListener('resize', onResize);

    const ro = new ResizeObserver(onResize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) requestRender();
      },
      { rootMargin: '160px' }
    );
    io.observe(canvas);

    return () => {
      isDisposed = true;
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      canvas.removeEventListener('pointermove', onCanvasPointerMove);
      canvas.removeEventListener('pointerleave', onCanvasPointerLeave);
      canvas.removeEventListener('click', onCanvasClick);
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
      id="zemzami-lineup-3d-canvas"
      className="w-full h-full block select-none"
      aria-label="Telephoto 3D luxury studio showcase of all 8 authentic Zemzami products"
    />
  );
}
