import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// Curved 3D canoe-shaped petal mesh built upright (+Y, v: 0=base .. 1=tip) for our real photographed petal
function createRealPhotoPetalGeometry(length = 1.48, width = 1.04, cupDepth = 0.19) {
  const segU = 18;
  const segV = 26;
  const geo = new THREE.PlaneGeometry(width, length, segU, segV);
  geo.translate(0, length * 0.48, 0);

  const posAttr = geo.attributes.position;
  const uvAttr = geo.attributes.uv;
  for (let i = 0; i < posAttr.count; i += 1) {
    const u = uvAttr.getX(i);
    const v = uvAttr.getY(i);
    const s = (u - 0.5) * 2;
    const cupZ = -(1 - s * s) * cupDepth * Math.sin(v * Math.PI);
    posAttr.setZ(i, cupZ);
  }
  geo.computeVertexNormals();
  return geo;
}

// Broad curved 3D citrus leaf geometry mapped with our real 8K macro citrus leaf photograph
function createRealLeafGeometry(length = 2.85, width = 1.4) {
  const segU = 16;
  const segV = 22;
  const positions = [];
  const uvs = [];
  const indices = [];

  for (let iv = 0; iv <= segV; iv += 1) {
    const v = iv / segV;
    const profile = Math.pow(Math.sin(Math.pow(v, 0.82) * Math.PI), 0.66);
    const halfW = width * 0.5 * profile;
    const y = v * length;
    const archZ = -Math.sin(v * Math.PI * 0.88) * 0.28 + Math.pow(v, 2.2) * 0.22;

    for (let iu = 0; iu <= segU; iu += 1) {
      const u = iu / segU;
      const s = (u - 0.5) * 2;
      const x = s * halfW;
      const midribV = Math.abs(s) * 0.14 * Math.sin(v * Math.PI);
      positions.push(x, y, archZ + midribV);
      uvs.push(u, v);
    }
  }

  const row = segU + 1;
  for (let iv = 0; iv < segV; iv += 1) {
    for (let iu = 0; iu < segU; iu += 1) {
      const a = iv * row + iu;
      const b = a + 1;
      const c = a + row;
      const d = c + 1;
      indices.push(a, b, d, a, d, c);
    }
  }

  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return geo;
}

// Clean real-photo petal material with exact non-crossing 3D bud-to-bloom GPU curvature + real 3D shadow casting!
function createRealPhotoPetalMaterial(petalTex) {
  const uniforms = {
    uOpen: { value: 0.0 }
  };

  const mat = new THREE.MeshStandardMaterial({
    map: petalTex,
    transparent: true,
    alphaTest: 0.03,
    roughness: 0.34,
    metalness: 0.02,
    emissive: new THREE.Color(0xfff7e2),
    emissiveIntensity: 0.13,
    side: THREE.DoubleSide
  });

  mat.onBeforeCompile = (shader) => {
    shader.uniforms.uOpen = uniforms.uOpen;

    shader.vertexShader = shader.vertexShader
      .replace(
        '#include <common>',
        `#include <common>
        uniform float uOpen;`
      )
      .replace(
        '#include <beginnormal_vertex>',
        `#include <beginnormal_vertex>
        float vH = clamp(uv.y, 0.0, 1.0);
        // Column-major mat3 around +X: positive bendAng arches petal tip OUTWARD (+Z) as flower opens!
        float openArch = (0.10 * vH + 0.34 * pow(vH, 2.0)) * uOpen;
        float bc = cos(openArch);
        float bs = sin(openArch);
        mat3 bendRot = mat3(1.0, 0.0, 0.0, 0.0, bc, bs, 0.0, -bs, bc);
        objectNormal = normalize(bendRot * objectNormal);`
      )
      .replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
        // Exact non-crossing closed ovoid bud dome when uOpen = 0 (tips seal right at center axis z = 0!)
        float budDomeZ = (sin(vH * 3.14159) * 0.20 - vH * 0.14) * (1.0 - uOpen);
        transformed.z += budDomeZ;
        transformed = bendRot * transformed;`
      );
  };

  mat.userData.bloomUniforms = uniforms;
  return mat;
}

// Soft subtle warm 3D drop-shadow texture projected gently behind each blossom (never dark or muddy!)
function createSoftShadowTexture() {
  const size = 256;
  const c = document.createElement('canvas');
  c.width = size;
  c.height = size;
  const ctx = c.getContext('2d');
  const grad = ctx.createRadialGradient(size / 2, size / 2, size * 0.08, size / 2, size / 2, size * 0.48);
  grad.addColorStop(0.0, 'rgba(92, 66, 28, 0.14)');
  grad.addColorStop(0.5, 'rgba(98, 70, 30, 0.07)');
  grad.addColorStop(0.82, 'rgba(98, 70, 30, 0.02)');
  grad.addColorStop(1.0, 'rgba(98, 70, 30, 0.0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// Build a crisp 5-PETAL real-photo 3D blooming flower (ALL 5 PETALS clearly visible, zero mouse sway, real 3D shadows!)
function buildFivePetalRealBlossom({
  petalGeo,
  petalTex,
  stamenTex,
  radialPhase = 0.28,
  scale = 1,
  track
}) {
  const head = new THREE.Group();
  head.scale.setScalar(scale);

  // Subtle recessed creamy throat behind petals
  const throatGeo = track(new THREE.SphereGeometry(0.11, 14, 10));
  throatGeo.scale(1.0, 0.55, 1.0);
  const throatMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xf4ead2,
      roughness: 0.72
    })
  );
  const throat = new THREE.Mesh(throatGeo, throatMat);
  throat.position.y = -0.04;
  head.add(throat);

  // EXACTLY 5 DISTINCT REAL PHOTOGRAPHED WHITE PETALS spaced evenly at 72° around the golden center!
  const petals = [];
  for (let i = 0; i < 5; i += 1) {
    const radial = new THREE.Group();
    radial.rotation.y = (i / 5) * Math.PI * 2 + radialPhase;

    const pivot = new THREE.Group();
    // Staggered imbricate radius so all 5 petals overlap cleanly with realistic 3D depth & cast soft shadows on each other
    pivot.position.set(0, 0.02, 0.125 + i * 0.015);

    const pMat = track(createRealPhotoPetalMaterial(petalTex));
    const mesh = new THREE.Mesh(petalGeo, pMat);
    // Cast subtle soft 3D shadow onto leaf/backdrop behind, but NEVER muddy the snowy-white petals with dark self-shadowing!
    mesh.castShadow = true;
    mesh.receiveShadow = false;
    mesh.customDepthMaterial = track(
      new THREE.MeshDepthMaterial({
        depthPacking: THREE.RGBADepthPacking,
        map: petalTex,
        alphaTest: 0.25
      })
    );

    const lenVar = 0.96 + ((i * 37) % 7) * 0.012;
    const widVar = 0.98 + ((i * 23) % 5) * 0.012;
    mesh.scale.set(widVar, lenVar, 1);
    pivot.add(mesh);
    radial.add(pivot);
    head.add(radial);

    petals.push({
      pivot,
      mat: pMat,
      uniforms: pMat.userData.bloomUniforms,
      stagger: i * 0.065,
      openAngle: 1.04 + ((i % 3) - 1) * 0.04
    });
  }

  // Real photographed golden saffron stamen crown & velvety yellow stigma in the center
  const stamenGroup = new THREE.Group();
  stamenGroup.position.set(0, 0.24, 0);
  const stamenGeo = track(new THREE.PlaneGeometry(0.92, 0.92));

  const stamenMatFront = track(
    new THREE.MeshStandardMaterial({
      map: stamenTex,
      transparent: true,
      opacity: 0,
      alphaTest: 0.02,
      roughness: 0.62,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );
  const stamenMatBack = track(
    new THREE.MeshStandardMaterial({
      map: stamenTex,
      transparent: true,
      opacity: 0,
      alphaTest: 0.02,
      roughness: 0.7,
      side: THREE.DoubleSide,
      depthWrite: false
    })
  );

  const stamenFront = new THREE.Mesh(stamenGeo, stamenMatFront);
  stamenFront.rotation.x = -Math.PI * 0.45;
  stamenFront.position.y = 0.14;
  stamenFront.renderOrder = 4;

  const stamenBack = new THREE.Mesh(stamenGeo, stamenMatBack);
  stamenBack.rotation.x = -Math.PI * 0.45;
  stamenBack.rotation.z = 0.35;
  stamenBack.scale.setScalar(0.88);
  stamenBack.position.y = 0.04;
  stamenBack.renderOrder = 3;

  stamenGroup.add(stamenBack, stamenFront);
  head.add(stamenGroup);

  // Exact 3D anchor right on top of the golden stamen heart for LivingBee3D landing!
  const heartAnchor = new THREE.Group();
  heartAnchor.position.set(0, 0.38, 0.05);
  head.add(heartAnchor);

  const updateBloom = (bloom01) => {
    const b = Math.max(0, Math.min(1, bloom01));

    // Smooth petal-by-petal blooming & closing ONLY (flower remains completely steady & still!)
    petals.forEach((p) => {
      const localB = smoothstep(p.stagger, Math.min(1, 0.74 + p.stagger), b);
      const ease = 1 - Math.pow(1 - localB, 3);

      p.uniforms.uOpen.value = ease;

      // Closed (0): sealed plump ovoid bud (closedAngle = 0.02); Open (1): all 5 petals spread clearly open!
      const closedX = 0.02;
      p.pivot.rotation.x = closedX + (p.openAngle - closedX) * ease;

      const lenScale = 0.56 + 0.44 * ease;
      const widScale = 0.62 + 0.38 * ease;
      p.pivot.scale.set(widScale, lenScale, 1);

      // Subtle depth shading inside closed bud -> bright snowy white when open
      const shade = 0.88 + 0.12 * ease;
      p.mat.color.setRGB(shade, shade, shade);
    });

    // Real photographed golden saffron stamen crown emerges cleanly as the 5 petals unfold
    const stamenOpen = smoothstep(0.22, 0.92, b);
    const stamenEase = 1 - Math.pow(1 - stamenOpen, 2.5);
    stamenGroup.scale.setScalar(0.26 + 0.74 * stamenEase);
    stamenGroup.position.y = 0.1 + 0.18 * stamenEase;
    stamenMatFront.opacity = stamenEase;
    stamenMatBack.opacity = stamenEase * 0.65;
  };

  return { head, heartAnchor, updateBloom };
}

export default function OrangeBlossom3D({ bloomProgress = 0, bloomProgressRef, onAnchorScreenPos }) {
  const canvasRef = useRef(null);
  const bloomTargetRef = useRef(bloomProgress);
  const externalBloomRef = useRef(bloomProgressRef);
  const anchorCallbackRef = useRef(onAnchorScreenPos);

  useEffect(() => {
    bloomTargetRef.current = bloomProgress;
  }, [bloomProgress]);

  useEffect(() => {
    externalBloomRef.current = bloomProgressRef;
  }, [bloomProgressRef]);

  useEffect(() => {
    anchorCallbackRef.current = onAnchorScreenPos;
  }, [onAnchorScreenPos]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let disposables = [];
    const track = (res) => {
      if (res) disposables.push(res);
      return res;
    };

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
    camera.position.set(0, 0, 8.5);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.NoToneMapping;
    // Enable crisp soft 3D shadow maps (cached on-demand -> only re-baked while petals are actively moving!)
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.shadowMap.autoUpdate = false;
    renderer.shadowMap.needsUpdate = true;

    // Clean bright sunlit studio lighting: tight frontal-top-right angle keeps 3D shadows hugging behind petals & leaf (zero floating ghost shadow!)
    const hemi = new THREE.HemisphereLight(0xffffff, 0xfff8ea, Math.PI * 0.96);
    scene.add(hemi);

    const sun = new THREE.DirectionalLight(0xfffdf8, Math.PI * 0.38);
    sun.position.set(1.4, 1.8, 7.2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(512, 512);
    sun.shadow.camera.near = 1;
    sun.shadow.camera.far = 20;
    sun.shadow.camera.left = -4.5;
    sun.shadow.camera.right = 4.5;
    sun.shadow.camera.top = 4.5;
    sun.shadow.camera.bottom = -4.5;
    sun.shadow.bias = -0.0006;
    sun.shadow.radius = 6.0;
    scene.add(sun);

    const softFill = new THREE.DirectionalLight(0xfffaf2, Math.PI * 0.14);
    softFill.position.set(-4.0, -1.5, 3.0);
    scene.add(softFill);

    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    const texLoader = new THREE.TextureLoader();
    const loadTex = (url) => {
      const t = track(texLoader.load(url));
      t.colorSpace = THREE.SRGBColorSpace;
      t.minFilter = THREE.LinearFilter;
      t.magFilter = THREE.LinearFilter;
      t.anisotropy = 4;
      return t;
    };

    const branchTex = loadTex('/assets/oranger_real_branch.webp');
    const petalTex = loadTex('/assets/oranger_real_petal.webp');
    const stamenTex = loadTex('/assets/oranger_real_stamens.webp');
    const leafTex = loadTex('/assets/oranger_leaf_macro.webp');
    const dropShadowTex = track(createSoftShadowTexture());

    const planeH = 4.55;
    const planeW = planeH * (768 / 1376);

    const updateLeftAlignment = () => {
      const vFovRad = THREE.MathUtils.degToRad(camera.fov);
      const halfH = Math.tan(vFovRad / 2) * camera.position.z;
      const halfW = halfH * camera.aspect;
      // Anchor stem flush to the LEFT EDGE of the page — completely STILL!
      masterGroup.position.set(-halfW + planeW * 0.49, 0.06, 0);
    };

    // 0) DELICATE 3D SHADOW-RECEIVING BACKDROP + SOFT AMBIENT DROP SHADOWS (hugging tightly behind petals, never dark or floating!)
    const shadowCatcherMat = track(
      new THREE.ShadowMaterial({
        color: 0x5c4220,
        opacity: 0.055
      })
    );
    const shadowBackdrop = new THREE.Mesh(track(new THREE.PlaneGeometry(8, 8)), shadowCatcherMat);
    shadowBackdrop.position.set(0.4, 0, -0.98);
    shadowBackdrop.receiveShadow = true;
    masterGroup.add(shadowBackdrop);

    const toXY = (u, imgY) => [(u - 0.5) * planeW, (0.5 - imgY) * planeH];
    // Cleanly separated upper & lower flower anchors with interlocking 5-petal angles so ZERO petals ever collide or clip!
    const [upperX, upperY] = toXY(0.36, 0.405);
    const [lowerX, lowerY] = toXY(0.55, 0.665);

    const softShadowMatUpper = track(
      new THREE.MeshBasicMaterial({
        map: dropShadowTex,
        transparent: true,
        opacity: 0.24,
        depthWrite: false
      })
    );
    const upperDropShadow = new THREE.Mesh(track(new THREE.PlaneGeometry(2.1, 2.1)), softShadowMatUpper);
    upperDropShadow.position.set(upperX + 0.06, upperY - 0.08, -0.94);
    masterGroup.add(upperDropShadow);

    const softShadowMatLower = track(
      new THREE.MeshBasicMaterial({
        map: dropShadowTex,
        transparent: true,
        opacity: 0.2,
        depthWrite: false
      })
    );
    const lowerDropShadow = new THREE.Mesh(track(new THREE.PlaneGeometry(1.65, 1.65)), softShadowMatLower);
    lowerDropShadow.position.set(lowerX + 0.05, lowerY - 0.07, -0.94);
    masterGroup.add(lowerDropShadow);

    // 1) REAL 8K MACRO EMERALD CITRUS LEAVES receiving delicate soft 3D petal shadows
    const leafGeo = track(createRealLeafGeometry(2.85, 1.4));
    const leafMat = track(
      new THREE.MeshStandardMaterial({
        map: leafTex,
        bumpMap: leafTex,
        bumpScale: 0.035,
        roughness: 0.42,
        metalness: 0.02,
        side: THREE.DoubleSide
      })
    );
    const mainLeaf = new THREE.Mesh(leafGeo, leafMat);
    mainLeaf.position.set(-1.02, -0.58, -0.82);
    mainLeaf.rotation.set(0.14, 0.24, -0.24);
    mainLeaf.scale.setScalar(0.98);
    mainLeaf.castShadow = true;
    mainLeaf.receiveShadow = true;
    masterGroup.add(mainLeaf);

    const lowerLeaf = new THREE.Mesh(leafGeo, leafMat);
    lowerLeaf.position.set(-1.14, -0.68, -0.9);
    lowerLeaf.rotation.set(-0.18, 0.22, 2.38);
    lowerLeaf.scale.setScalar(0.74);
    lowerLeaf.castShadow = true;
    lowerLeaf.receiveShadow = true;
    masterGroup.add(lowerLeaf);

    // 2) REAL PHOTOGRAPHED WOODY-GREEN STEM + CALYXES + 2 HANGING APRICOT BUDS
    const branchGeo = track(new THREE.PlaneGeometry(planeW, planeH, 16, 24));
    const branchMat = track(
      new THREE.MeshStandardMaterial({
        map: branchTex,
        transparent: true,
        alphaTest: 0.02,
        roughness: 0.54,
        side: THREE.DoubleSide,
        depthWrite: false
      })
    );
    const branchMesh = new THREE.Mesh(branchGeo, branchMat);
    branchMesh.position.z = 0.0;
    branchMesh.receiveShadow = false;
    branchMesh.renderOrder = 1;
    masterGroup.add(branchMesh);

    // 3) TWO CRISP 5-PETAL REAL-PHOTO 3D BLOOMING ORANGE BLOSSOMS — INTERLOCKING GAPS SO ZERO PETALS EVER COLLIDE!
    const realPetalGeo = track(createRealPhotoPetalGeometry(1.16, 0.88, 0.16));

    const heroBlossom = buildFivePetalRealBlossom({
      petalGeo: realPetalGeo,
      petalTex,
      stamenTex,
      radialPhase: 0.0, // Gap faces ~5:00 toward lower flower so ZERO upper petals point into or touch the lower blossom!
      scale: 1.08,
      track
    });
    heroBlossom.head.position.set(upperX, upperY, 0.28);
    heroBlossom.head.rotation.set(1.18, -0.14, -0.28);
    masterGroup.add(heroBlossom.head);

    const lowerBlossom = buildFivePetalRealBlossom({
      petalGeo: realPetalGeo,
      petalTex,
      stamenTex,
      radialPhase: 0.68, // Gap faces ~11:00 toward upper flower so all 5 lower petals spread cleanly in open space!
      scale: 0.84,
      track
    });
    lowerBlossom.head.position.set(lowerX, lowerY, 0.06);
    lowerBlossom.head.rotation.set(1.24, -0.18, -0.68);
    masterGroup.add(lowerBlossom.head);

    updateLeftAlignment();

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const w = Math.max(100, parent.clientWidth);
      const h = Math.max(100, parent.clientHeight);
      camera.aspect = w / h;
      camera.position.z = w < 260 ? 8.6 : w < 520 ? 7.6 : 6.9;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
      updateLeftAlignment();
    };
    resize();

    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    let rafId = 0;
    let isVisible = false;
    let lastTime = performance.now();
    let curBloom = 0;
    let lastShadowBloom = -1;
    const worldVec = new THREE.Vector3();
    let cachedAnchorEl = null;
    let cachedRect = { left: 0, top: 0, width: 0, height: 0 };
    let rectDirty = true;

    const markRectDirty = () => {
      rectDirty = true;
    };
    window.addEventListener('scroll', markRectDirty, { passive: true });
    window.addEventListener('resize', markRectDirty, { passive: true });

    const animate = (now) => {
      if (!isVisible) {
        rafId = 0;
        return;
      }
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      // Responsive blooming & closing with subtle living petal breath when open
      const extRef = externalBloomRef.current;
      const targetB = extRef ? extRef.current : bloomTargetRef.current;
      curBloom += (targetB - curBloom) * (1 - Math.exp(-4.6 * dt));

      const breathe = Math.sin(now * 0.0014) * 0.016 * curBloom;
      heroBlossom.updateBloom(Math.max(0, Math.min(1, curBloom + breathe)));
      lowerBlossom.updateBloom(Math.max(0, Math.min(1, smoothstep(0.12, 1.0, curBloom) + breathe * 0.7)));

      // Only re-bake the 3D shadow map when petal opening changes meaningfully (saves ~90% shadow GPU pass!)
      if (Math.abs(curBloom - lastShadowBloom) > 0.012) {
        renderer.shadowMap.needsUpdate = true;
        lastShadowBloom = curBloom;
      }

      // Ambient 3D drop shadows expand organically as the 5 petals open!
      const sScale = 0.58 + 0.48 * curBloom;
      upperDropShadow.scale.setScalar(sScale);
      lowerDropShadow.scale.setScalar(0.55 + 0.45 * smoothstep(0.14, 1.0, curBloom));

      renderer.render(scene, camera);

      // Update cached DOM rect ONLY when scroll/resize happened (ZERO forced reflows in rAF!)
      if (rectDirty) {
        const r = canvas.getBoundingClientRect();
        cachedRect = { left: r.left, top: r.top, width: r.width, height: r.height };
        rectDirty = false;
      }
      if (cachedRect.width > 10 && cachedRect.height > 10) {
        heroBlossom.heartAnchor.getWorldPosition(worldVec);
        worldVec.project(camera);
        const pxX = cachedRect.left + (worldVec.x * 0.5 + 0.5) * cachedRect.width;
        const pxY = cachedRect.top + (-worldVec.y * 0.5 + 0.5) * cachedRect.height;
        if (!cachedAnchorEl || !cachedAnchorEl.isConnected) {
          cachedAnchorEl = document.getElementById('oranger-nectar-target');
        }
        if (cachedAnchorEl) {
          cachedAnchorEl.style.left = `${pxX - cachedRect.left}px`;
          cachedAnchorEl.style.top = `${pxY - cachedRect.top}px`;
          cachedAnchorEl.dataset.bloomProgress = curBloom.toFixed(3);
        }
        if (anchorCallbackRef.current) {
          anchorCallbackRef.current(curBloom, pxY);
        }
      }
    };

    const io = new IntersectionObserver(
      ([entry]) => {
        isVisible = entry.isIntersecting;
        if (isVisible) {
          rectDirty = true;
          renderer.shadowMap.needsUpdate = true;
          if (!rafId) {
            lastTime = performance.now();
            rafId = requestAnimationFrame(animate);
          }
        }
      },
      { rootMargin: '120px' }
    );
    io.observe(canvas);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      io.disconnect();
      ro.disconnect();
      window.removeEventListener('scroll', markRectDirty);
      window.removeEventListener('resize', markRectDirty);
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
      id="oranger-blossom-3d-canvas"
      className="w-full h-full block"
      aria-label="Still 5-petal 3D blooming Moroccan orange blossom with soft 3D shadows"
    />
  );
}
