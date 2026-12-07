import { useEffect, useRef } from 'react';
import * as THREE from 'three';

function smoothstep(edge0, edge1, x) {
  const t = Math.max(0, Math.min(1, (x - edge0) / (edge1 - edge0)));
  return t * t * (3 - 2 * t);
}

// Deeper, sculptural 3D anatomical vertex relief for museum-grade 3D volume (100% STILL — tabet!)
function sculptStillRelief(mode, u, imgY) {
  if (mode === 'orange') {
    let z = 0;

    // 1) Whole plump Moroccan orange sphere
    const dxWhole = (u - 0.27) / 0.19;
    const dyWhole = (imgY - 0.65) / 0.24;
    const rWhole = Math.hypot(dxWhole, dyWhole);
    if (rWhole < 1.0) {
      z = Math.max(z, Math.sqrt(1.0 - rWhole * rWhole) * 0.36);
    }

    // 2) Sliced juicy orange half stepping proudly forward in 3D
    const dxHalf = (u - 0.545) / 0.21;
    const dyHalf = (imgY - 0.71) / 0.24;
    const rHalf = Math.hypot(dxHalf, dyHalf);
    if (rHalf < 1.0) {
      z = Math.max(z, 0.16 + Math.sqrt(1.0 - rHalf * rHalf) * 0.32);
    }

    // 3) Sculpted 5-petal snowy-white orange blossom resting in front of upper-left orange
    const dxFlw = (u - 0.25) / 0.22;
    const dyFlw = (imgY - 0.43) / 0.24;
    const rFlw = Math.hypot(dxFlw, dyFlw);
    if (rFlw < 1.0) {
      const petalCup = Math.cos(rFlw * Math.PI * 0.5) * 0.30 + 0.16;
      z = Math.max(z, petalCup);
    }

    // 4) Front peeled juicy orange segment
    const dxSeg = (u - 0.365) / 0.10;
    const dySeg = (imgY - 0.90) / 0.08;
    const rSeg = Math.hypot(dxSeg, dySeg);
    if (rSeg < 1.0) {
      z = Math.max(z, 0.28 + Math.sqrt(1.0 - rSeg * rSeg) * 0.22);
    }

    // 5) Lush arched emerald citrus leaves behind
    const leafZone = smoothstep(0.45, 0.56, u) * (1.0 - smoothstep(0.95, 1.0, u));
    if (leafZone > 0.01) {
      z = Math.max(z, leafZone * 0.14 * Math.sin(imgY * Math.PI));
    }

    return z;
  }

  // mode === 'honeycomb': Dual thick sculptural raw golden honeycomb blocks standing in bold 3D perspective!
  let z = 0;

  // Left tall upright honeycomb slab stepping boldly forward with angled 3D face
  const leftU = smoothstep(0.03, 0.10, u) * (1.0 - smoothstep(0.48, 0.56, u));
  const leftV = smoothstep(0.03, 0.12, imgY) * (1.0 - smoothstep(0.88, 0.96, imgY));
  if (leftU > 0.01 && leftV > 0.01) {
    const slabAngle = 0.34 + (0.36 - Math.abs(u - 0.30)) * 0.28;
    z = Math.max(z, leftU * leftV * slabAngle);
  }

  // Right chunky horizontal honeycomb cube tucked cleanly behind-right with distinct front honey wall
  const rightU = smoothstep(0.47, 0.55, u) * (1.0 - smoothstep(0.90, 0.97, u));
  const rightV = smoothstep(0.20, 0.30, imgY) * (1.0 - smoothstep(0.80, 0.89, imgY));
  if (rightU > 0.01 && rightV > 0.01) {
    const cubeDepth = 0.16 + smoothstep(0.22, 0.54, imgY) * 0.18;
    z = Math.max(z, rightU * rightV * cubeDepth);
  }

  return z;
}

// Rich layered warm studio contact shadow (grounds the 3D sculptural object firmly onto the cream page!)
function createSoftContactShadow() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  const draw = (cx, cy, rx, ry, c0, c1, c2) => {
    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(1, ry / rx);
    const g = ctx.createRadialGradient(0, 0, rx * 0.05, 0, 0, rx);
    g.addColorStop(0, c0);
    g.addColorStop(0.48, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(0, 0, rx, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();
  };
  // Soft directional ambient drop shadow
  draw(235, 134, 226, 66, 'rgba(92, 46, 10, 0.26)', 'rgba(116, 64, 16, 0.11)', 'rgba(130, 76, 22, 0)');
  // Tight dark ambient-occlusion contact crease right underneath the 3D base
  draw(256, 128, 165, 32, 'rgba(48, 20, 4, 0.38)', 'rgba(84, 42, 8, 0.15)', 'rgba(110, 60, 16, 0)');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export default function SculptedStill3D({
  src,
  mode = 'honeycomb',
  aspect = 820 / 604,
  ariaLabel = '3D Botanical Showcase'
}) {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let disposables = [];
    const track = (res) => {
      if (res) disposables.push(res);
      return res;
    };

    const rect = canvas.getBoundingClientRect();
    const initW = Math.max(180, rect.width || 280);
    const initH = Math.max(140, rect.height || 220);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(24, initW / initH, 0.1, 40);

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
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;

    // Pure neutral studio lighting calibrated for Three.js r173 so 100% EXACT ORIGINAL PHOTO COLORS stay completely faithful!
    const hemi = new THREE.HemisphereLight(0xffffff, 0xffffff, Math.PI * 0.96);
    scene.add(hemi);

    const sunKey = new THREE.DirectionalLight(0xffffff, Math.PI * 0.34);
    sunKey.position.set(2.8, 4.0, 4.8);
    sunKey.castShadow = true;
    sunKey.shadow.mapSize.set(1024, 1024);
    sunKey.shadow.camera.near = 0.5;
    sunKey.shadow.camera.far = 16;
    sunKey.shadow.camera.left = -2.5;
    sunKey.shadow.camera.right = 2.5;
    sunKey.shadow.camera.top = 2.5;
    sunKey.shadow.camera.bottom = -2.5;
    sunKey.shadow.radius = 6;
    scene.add(sunKey);

    const warmRim = new THREE.DirectionalLight(0xffffff, Math.PI * 0.12);
    warmRim.position.set(-3.2, -1.0, 3.0);
    scene.add(warmRim);

    const planeH = 2.0;
    const planeW = planeH * aspect;

    const updateFraming = (w, h) => {
      const viewAspect = w / Math.max(1, h);
      camera.aspect = viewAspect;
      const halfFov = THREE.MathUtils.degToRad(camera.fov / 2);
      const fitH = (planeH * 0.62) / Math.tan(halfFov);
      const fitW = (planeW * 0.58) / (viewAspect * Math.tan(halfFov));
      const camZ = Math.max(fitH, fitW, 4.8);
      camera.position.set(0, -0.02, camZ);
      camera.lookAt(0, -0.02, 0);
      camera.updateProjectionMatrix();
    };
    updateFraming(initW, initH);

    // Subtle real 3D cast-shadow catcher behind the sculpted mesh
    const shadowCatcher = new THREE.Mesh(
      track(new THREE.PlaneGeometry(planeW * 1.5, planeH * 1.5)),
      track(new THREE.ShadowMaterial({ color: 0x5c2e0a, opacity: 0.11 }))
    );
    shadowCatcher.position.set(0, 0, -0.22);
    shadowCatcher.receiveShadow = true;
    scene.add(shadowCatcher);

    // Grounded dual-ellipse studio contact shadow right beneath the 3D base
    const shadowTex = track(createSoftContactShadow());
    const shadowMesh = new THREE.Mesh(
      track(new THREE.PlaneGeometry(planeW * 0.98, 0.72)),
      track(new THREE.MeshBasicMaterial({ map: shadowTex, transparent: true, depthWrite: false }))
    );
    shadowMesh.rotation.x = -Math.PI * 0.42;
    shadowMesh.position.set(0, -planeH * 0.47, -0.05);
    shadowMesh.renderOrder = 1;
    scene.add(shadowMesh);

    const renderOnce = () => {
      renderer.render(scene, camera);
    };

    const loader = new THREE.TextureLoader();
    loader.load(src, (tex) => {
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy() || 4);
      track(tex);

      const geo = track(new THREE.PlaneGeometry(planeW, planeH, 112, 96));
      const pos = geo.attributes.position;
      const uvs = geo.attributes.uv;
      for (let i = 0; i < pos.count; i += 1) {
        const u = uvs.getX(i);
        const imgY = 1.0 - uvs.getY(i);
        pos.setZ(i, sculptStillRelief(mode, u, imgY));
      }
      geo.computeVertexNormals();

      // Clean Standard material preserves 100% EXACT ORIGINAL PHOTO COLORS while subtle bumpMap & vertex normals deliver crisp 3D depth!
      const mat = track(
        new THREE.MeshStandardMaterial({
          map: tex,
          bumpMap: tex,
          bumpScale: mode === 'honeycomb' ? 0.032 : 0.022,
          transparent: true,
          alphaTest: 0.025,
          roughness: mode === 'honeycomb' ? 0.44 : 0.48,
          metalness: 0.0,
          side: THREE.FrontSide,
          depthWrite: true
        })
      );

      const mesh = new THREE.Mesh(geo, mat);
      mesh.position.set(0, 0.03, 0);
      mesh.castShadow = true;
      mesh.customDepthMaterial = track(
        new THREE.MeshDepthMaterial({
          depthPacking: THREE.RGBADepthPacking,
          map: tex,
          alphaTest: 0.25
        })
      );
      mesh.renderOrder = 2;
      scene.add(mesh);
      renderOnce();
    });

    const onResize = () => {
      const r = canvas.getBoundingClientRect();
      const w = Math.max(140, r.width);
      const h = Math.max(120, r.height);
      updateFraming(w, h);
      renderer.setSize(w, h, false);
      renderOnce();
    };

    const ro = new ResizeObserver(onResize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);
    window.addEventListener('resize', onResize);

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', onResize);
      disposables.forEach((res) => {
        if (res && typeof res.dispose === 'function') res.dispose();
      });
      disposables = [];
      renderer.dispose();
    };
  }, [src, mode, aspect]);

  return (
    <canvas
      ref={canvasRef}
      className="w-full h-full block select-none pointer-events-none"
      aria-label={ariaLabel}
    />
  );
}
