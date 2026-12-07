import { useEffect, useRef } from 'react';
import * as THREE from 'three';

/* ============================================================================
   STUDIO 3D PRODUCT STREAM ENGINE (Three.js PBR + 300-DPI Authentic Labels)
   Mounts ONCE (zero flicker/teardown on scroll or click) and renders all 8
   official ZEMZAMI products with deep luminous crystal-glass liquid honey,
   gleaming brushed gold lug caps, corrugated metal tin, hexagonal glass jar,
   sculpted beehive squeeze bottle, & 3D tea box flowing along Agrumea's
   +10° diagonal stream with smooth 360° 3D rotation!
   ============================================================================ */

const JAR_CONFIGS = {
  oranger: {
    type: 'glass-cyl',
    labelUrl: '/assets/catalog_labels/label_oranger.png',
    honeyColor: 0xc96606,
    honeyGlow: 0x421a00,
    backBg: '#fae018',
    backText: '#4d1f0a',
    goldBands: false,
    subtitle: '100% PUR MIEL NATUREL DU MAROC',
    netWeight: '900 g · 450 g · 250 g'
  },
  'toutes-fleurs': {
    type: 'glass-cyl',
    labelUrl: '/assets/catalog_labels/label_toutes_fleurs.png',
    honeyColor: 0x852807,
    honeyGlow: 0x2d0a00,
    backBg: '#f08935',
    backText: '#4a1808',
    goldBands: true,
    honeycombBack: true,
    subtitle: '100% PUR MIEL NATUREL DU MAROC',
    netWeight: '900 g · 450 g · 250 g · 125 g'
  },
  thym: {
    type: 'glass-cyl',
    labelUrl: '/assets/catalog_labels/label_thym.png',
    honeyColor: 0x701c0a,
    honeyGlow: 0x260602,
    backBg: '#fae018',
    backText: '#442052',
    goldBands: false,
    subtitle: '100% PUR MIEL NATUREL DU MAROC',
    netWeight: '900 g · 450 g · 250 g'
  },
  eucalyptus: {
    type: 'glass-cyl',
    labelUrl: '/assets/catalog_labels/label_eucalyptus.png',
    honeyColor: 0x521508,
    honeyGlow: 0x1c0401,
    backBg: '#74483a',
    backText: '#fff3df',
    goldBands: true,
    honeycombBack: true,
    subtitle: '100% PUR MIEL NATUREL DU MAROC',
    netWeight: '900 g · 450 g · 250 g'
  },
  gingembre: {
    type: 'hex-jar',
    labelUrl: '/assets/catalog_labels/label_gingembre.png',
    honeyColor: 0x782708,
    honeyGlow: 0x280a01,
    backBg: '#f4cc38',
    backText: '#4d220a',
    subtitle: 'MIEL PUR AU GINGEMBRE NATUREL',
    netWeight: '450 g · 250 g'
  },
  boite: {
    type: 'metal-tin',
    labelUrl: '/assets/catalog_labels/label_boite.png',
    backBg: '#ec822b',
    backText: '#4d1709',
    subtitle: '100% PUR MIEL NATUREL DU MAROC',
    netWeight: '850 g · 450 g · 225 g'
  },
  'petit-abi': {
    type: 'squeeze-bottle',
    labelUrl: '/assets/catalog_labels/label_petit_abi.png',
    honeyColor: 0xb24e06,
    honeyGlow: 0x3b1600,
    backBg: '#1da1da',
    backText: '#ffffff',
    subtitle: 'MIEL MULTIFLEURS · FLACON SOUPLE',
    netWeight: '350 g'
  },
  'the-4011': {
    type: 'tea-box',
    labelUrl: '/assets/catalog_labels/label_the_4011_front.png',
    sideUrl: '/assets/catalog_labels/label_the_4011_side.png',
    subtitle: 'THÉ VERT DE CHINE · CHAÂRA SUPÉRIEURE',
    netWeight: '500 g · 200 g'
  }
};

// High-contrast studio softbox HDRI environment (crisp glass specular strips + gleaming brushed gold lids!)
function createStudioEnvironment(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x2a1c12);

  const addPanel = (w, h, color, pos, rx = 0, ry = 0) => {
    const mesh = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
    );
    mesh.position.set(pos[0], pos[1], pos[2]);
    mesh.rotation.set(rx, ry, 0);
    envScene.add(mesh);
  };

  // Bright overhead softbox for gleaming gold caps
  addPanel(14, 14, 0xfffaf0, [0, 9, 2], Math.PI / 2, 0);
  // Crisp narrow vertical left studio strip-light (iconic commercial glass highlight!)
  addPanel(1.9, 14, 0xffffff, [-7.2, 1.5, 5.2], 0, Math.PI / 3.1);
  // Crisp narrow vertical right rim-light
  addPanel(1.6, 13, 0xfff8eb, [7.6, 2.0, 4.5], 0, -Math.PI / 3.0);
  // Subtle warm amber floor bounce
  addPanel(12, 12, 0x7c4a24, [0, -7, 2], -Math.PI / 2, 0);

  const rt = pmrem.fromScene(envScene, 0.03);
  pmrem.dispose();
  envScene.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) o.material.dispose();
  });
  return rt;
}

function drawHoneycombPattern(ctx, x0, y0, w, h, strokeStyle) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x0, y0, w, h);
  ctx.clip();
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = 2;
  const r = 28;
  const dx = r * 1.5;
  const dy = r * Math.sqrt(3);
  for (let col = -1; col <= w / dx + 2; col += 1) {
    for (let row = -1; row <= h / dy + 2; row += 1) {
      const cx = x0 + col * dx;
      const cy = y0 + row * dy + (col % 2 === 0 ? 0 : dy / 2);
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

function drawBackLabelCopy(ctx, cx, y0, w, h, cfg, product) {
  ctx.save();
  ctx.textAlign = 'center';
  ctx.fillStyle = cfg.backText || '#4d1f0a';

  ctx.font = '700 40px "Playfair Display", Georgia, serif';
  ctx.fillText('MAISON ZEMZAMI', cx, y0 + h * 0.24);

  ctx.font = '600 18px "Plus Jakarta Sans", sans-serif';
  ctx.globalAlpha = 0.78;
  ctx.fillText(
    cfg.type === 'tea-box' ? 'SÉLECTION TRADITION · DEPUIS 1960' : 'MAÎTRE APICULTEUR · DEPUIS 1960',
    cx,
    y0 + h * 0.32
  );
  ctx.globalAlpha = 1;

  ctx.strokeStyle = cfg.backText || '#4d1f0a';
  ctx.globalAlpha = 0.28;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.moveTo(cx - w * 0.26, y0 + h * 0.37);
  ctx.lineTo(cx + w * 0.26, y0 + h * 0.37);
  ctx.stroke();
  ctx.globalAlpha = 1;

  ctx.font = '700 32px "Playfair Display", Georgia, serif';
  ctx.fillText(product.name, cx, y0 + h * 0.47);
  ctx.font = '700 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillText(product.arabic, cx, y0 + h * 0.55);

  ctx.font = '600 17px "Plus Jakarta Sans", sans-serif';
  ctx.globalAlpha = 0.86;
  ctx.fillText(cfg.subtitle || '100% PUR MIEL NATUREL DU MAROC', cx, y0 + h * 0.65);
  ctx.fillText(
    cfg.type === 'tea-box' ? 'Origine : Chine · Idéal pour le thé à la menthe' : 'Autorisation Sanitaire ONSSA : MA M.3.8.13',
    cx,
    y0 + h * 0.72
  );
  ctx.fillText(`Formats : ${cfg.netWeight}`, cx, y0 + h * 0.78);

  // Clean crisp miniature barcode
  ctx.globalAlpha = 0.82;
  const bw = 176;
  const bh = 36;
  const bx = cx - bw / 2;
  const by = y0 + h * 0.83;
  const pattern = [2, 1, 3, 1, 1, 2, 1, 4, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 1, 3, 1, 2];
  let cur = bx;
  pattern.forEach((p, idx) => {
    const sw = p * 2.95;
    if (idx % 2 === 0 && cur + sw <= bx + bw) ctx.fillRect(cur, by, sw, bh);
    cur += sw;
  });
  ctx.restore();
}

function createWrapLabelTexture(frontImg, cfg, product, isTin = false) {
  const cw = 2048;
  const ch = isTin ? 1024 : 768;
  const canvas = document.createElement('canvas');
  canvas.width = cw;
  canvas.height = ch;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = cfg.backBg;
  ctx.fillRect(0, 0, cw, ch);

  if (cfg.honeycombBack || isTin) {
    drawHoneycombPattern(
      ctx,
      0,
      0,
      cw,
      ch,
      cfg.backBg === '#74483a' ? 'rgba(255,232,190,0.16)' : 'rgba(255,255,255,0.28)'
    );
  }

  if (cfg.goldBands) {
    const gradTop = ctx.createLinearGradient(0, 0, cw, 0);
    gradTop.addColorStop(0, '#c89b3c');
    gradTop.addColorStop(0.25, '#f5df8c');
    gradTop.addColorStop(0.5, '#b68629');
    gradTop.addColorStop(0.75, '#f7e498');
    gradTop.addColorStop(1, '#c89b3c');
    ctx.fillStyle = gradTop;
    ctx.fillRect(0, 0, cw, Math.round(ch * 0.055));
    ctx.fillRect(0, Math.round(ch * 0.945), cw, Math.round(ch * 0.055));
  }

  const frontW = Math.round(cw * (isTin ? 0.54 : 0.52));
  const frontX = Math.round((cw - frontW) / 2);

  drawBackLabelCopy(ctx, 0, 0, cw * 0.44, ch, cfg, product);
  drawBackLabelCopy(ctx, cw, 0, cw * 0.44, ch, cfg, product);

  if (frontImg) {
    ctx.drawImage(frontImg, frontX, 0, frontW, ch);
    const feather = 34;
    const gL = ctx.createLinearGradient(frontX, 0, frontX + feather, 0);
    gL.addColorStop(0, cfg.backBg);
    gL.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gL;
    ctx.fillRect(frontX, 0, feather, ch);

    const gR = ctx.createLinearGradient(frontX + frontW - feather, 0, frontX + frontW, 0);
    gR.addColorStop(0, 'rgba(255,255,255,0)');
    gR.addColorStop(1, cfg.backBg);
    ctx.fillStyle = gR;
    ctx.fillRect(frontX + frontW - feather, 0, feather, ch);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

// Die-cut rounded/arched matching back card texture (clean silhouette for Gingembre, Petit Abi & Tea Box!)
function createBackCardTexture(cfg, product, w = 768, h = 768) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  const ctx = canvas.getContext('2d');

  if (cfg.type === 'tea-box') {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#6a1b19');
    g.addColorStop(0.11, '#6a1b19');
    g.addColorStop(0.111, '#e89c1c');
    g.addColorStop(0.68, '#d47412');
    g.addColorStop(0.82, '#7d3419');
    g.addColorStop(1, '#5e2114');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
    drawBackLabelCopy(ctx, w / 2, h * 0.08, w * 0.9, h * 0.85, { ...cfg, backText: '#fff5e0' }, product);
  } else {
    // Die-cut rounded/arched mask matching front label contour!
    ctx.save();
    ctx.beginPath();
    if (cfg.type === 'hex-jar') {
      ctx.moveTo(190, h - 20);
      ctx.lineTo(190, h * 0.24);
      ctx.quadraticCurveTo(w * 0.5, -h * 0.04, w - 190, h * 0.24);
      ctx.lineTo(w - 190, h - 20);
      ctx.closePath();
    } else {
      // Soft die-cut oval shield for Petit Abi
      ctx.roundRect(24, 24, w - 48, h - 48, [160, 160, 120, 120]);
    }
    ctx.clip();

    ctx.fillStyle = cfg.backBg;
    ctx.fillRect(0, 0, w, h);
    if (cfg.type === 'hex-jar') {
      drawHoneycombPattern(ctx, 0, 0, w, h, 'rgba(130, 58, 8, 0.22)');
    }
    drawBackLabelCopy(ctx, w / 2, h * 0.05, w * 0.86, h * 0.88, cfg, product);
    ctx.restore();
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createTeaTopTexture() {
  const c = document.createElement('canvas');
  c.width = 512;
  c.height = 256;
  const ctx = c.getContext('2d');
  ctx.fillStyle = '#6c1e1b';
  ctx.fillRect(0, 0, 512, 256);
  ctx.strokeStyle = '#eab238';
  ctx.lineWidth = 6;
  ctx.strokeRect(18, 18, 476, 220);
  ctx.fillStyle = '#fff3d2';
  ctx.textAlign = 'center';
  ctx.font = '700 44px "Playfair Display", Georgia, serif';
  ctx.fillText('ZEMZAMI · 4011', 256, 122);
  ctx.font = '600 26px "Plus Jakarta Sans", sans-serif';
  ctx.fillStyle = '#f5ca64';
  ctx.fillText('شاي الصين الأخضر', 256, 174);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

// ============================================================================
// BUILD INDIVIDUAL REAL 3D STUDIO CONTAINERS (RICH GLASS HONEY, ZERO MILKY FOG!)
// ============================================================================
function buildGlassCylJar(cfg, product, frontImg, track) {
  const group = new THREE.Group();

  // 1. Rich jewel-like translucent liquid honey with crystal-glass clearcoat specular directly on the body!
  const honeyPts = [
    new THREE.Vector2(0.0, -1.20),
    new THREE.Vector2(0.62, -1.20),
    new THREE.Vector2(0.74, -1.14),
    new THREE.Vector2(0.78, -1.00),
    new THREE.Vector2(0.788, 0.78),
    new THREE.Vector2(0.75, 0.92),
    new THREE.Vector2(0.66, 0.99),
    new THREE.Vector2(0.0, 0.98)
  ];
  const honeyGeo = track(new THREE.LatheGeometry(honeyPts, 64));
  const honeyMat = track(
    new THREE.MeshPhysicalMaterial({
      color: cfg.honeyColor,
      emissive: cfg.honeyGlow,
      emissiveIntensity: 0.28,
      roughness: 0.06,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.03,
      reflectivity: 1.0,
      envMapIntensity: 1.75
    })
  );
  const honeyMesh = new THREE.Mesh(honeyGeo, honeyMat);
  honeyMesh.renderOrder = 1;
  group.add(honeyMesh);

  // Subtle dark crystal glass bottom heel bevel (grounds jar base like real thick glass!)
  const heelGeo = track(new THREE.LatheGeometry([
    new THREE.Vector2(0.0, -1.265),
    new THREE.Vector2(0.60, -1.265),
    new THREE.Vector2(0.735, -1.205),
    new THREE.Vector2(0.76, -1.14),
    new THREE.Vector2(0.71, -1.14)
  ], 56));
  const heelMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xd9a85a,
      roughness: 0.06,
      metalness: 0.05,
      transparent: true,
      opacity: 0.45,
      clearcoat: 1.0,
      envMapIntensity: 1.8
    })
  );
  group.add(new THREE.Mesh(heelGeo, heelMat));

  // Real clear glass neck & screw threads between honey shoulder & gold cap
  const neckGeo = track(new THREE.CylinderGeometry(0.655, 0.675, 0.14, 48));
  const neckMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xffe4b8,
      roughness: 0.08,
      metalness: 0.08,
      transparent: true,
      opacity: 0.52,
      clearcoat: 1.0,
      envMapIntensity: 1.8
    })
  );
  const neck = new THREE.Mesh(neckGeo, neckMat);
  neck.position.y = 1.04;
  group.add(neck);

  // 2. Brushed metallic gold twist-off lug lid!
  const lidPts = [
    new THREE.Vector2(0.695, 1.06),
    new THREE.Vector2(0.742, 1.08),
    new THREE.Vector2(0.746, 1.245),
    new THREE.Vector2(0.712, 1.29),
    new THREE.Vector2(0.64, 1.30),
    new THREE.Vector2(0.0, 1.30)
  ];
  const lidGeo = track(new THREE.LatheGeometry(lidPts, 64));
  const lidMat = track(
    new THREE.MeshStandardMaterial({
      color: 0xd29c2b,
      metalness: 0.88,
      roughness: 0.20,
      envMapIntensity: 1.55
    })
  );
  const lidMesh = new THREE.Mesh(lidGeo, lidMat);
  lidMesh.renderOrder = 2;
  group.add(lidMesh);

  // 3. Razor-sharp 360° cylindrical label OUTSIDE glass (zero milky film covering artwork!)
  const wrapTex = track(createWrapLabelTexture(frontImg, cfg, product, false));
  const labelGeo = track(new THREE.CylinderGeometry(0.795, 0.795, 1.18, 64, 1, true));
  const labelMat = track(
    new THREE.MeshPhysicalMaterial({
      map: wrapTex,
      roughness: 0.28,
      metalness: cfg.goldBands ? 0.10 : 0.02,
      clearcoat: 0.22,
      clearcoatRoughness: 0.30,
      envMapIntensity: 0.8
    })
  );
  const labelMesh = new THREE.Mesh(labelGeo, labelMat);
  labelMesh.position.y = -0.05;
  labelMesh.rotation.y = Math.PI;
  labelMesh.renderOrder = 2;
  group.add(labelMesh);

  return group;
}

function buildHexJar(cfg, product, frontImg, track) {
  const group = new THREE.Group();

  // Rich 6-sided faceted liquid amber honey crystal jar (no milky white fog!)
  const coreGeo = track(new THREE.CylinderGeometry(0.88, 0.86, 1.80, 6));
  const coreMat = track(
    new THREE.MeshPhysicalMaterial({
      color: cfg.honeyColor,
      emissive: cfg.honeyGlow,
      emissiveIntensity: 0.28,
      roughness: 0.06,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      reflectivity: 1.0,
      envMapIntensity: 1.75
    })
  );
  const core = new THREE.Mesh(coreGeo, coreMat);
  core.position.y = -0.14;
  core.rotation.y = Math.PI / 6;
  group.add(core);

  // Beveled glass shoulder + gold twist-off lid
  const shoulderGeo = track(new THREE.CylinderGeometry(0.60, 0.85, 0.24, 6));
  const shoulder = new THREE.Mesh(shoulderGeo, coreMat);
  shoulder.position.y = 0.84;
  shoulder.rotation.y = Math.PI / 6;
  group.add(shoulder);

  const lidPts = [
    new THREE.Vector2(0.64, 0.94),
    new THREE.Vector2(0.70, 0.96),
    new THREE.Vector2(0.705, 1.14),
    new THREE.Vector2(0.66, 1.18),
    new THREE.Vector2(0.0, 1.18)
  ];
  const lidGeo = track(new THREE.LatheGeometry(lidPts, 48));
  const lidMat = track(
    new THREE.MeshStandardMaterial({ color: 0xd29c2b, metalness: 0.88, roughness: 0.20, envMapIntensity: 1.55 })
  );
  group.add(new THREE.Mesh(lidGeo, lidMat));

  // Authentic yellow tamper-evident neck seal strap going cleanly up over the gold lid
  const sealMat = track(new THREE.MeshStandardMaterial({ color: 0xf4cd2a, roughness: 0.34, metalness: 0.04 }));
  const sealFront = new THREE.Mesh(track(new THREE.BoxGeometry(0.24, 0.62, 0.04)), sealMat);
  sealFront.position.set(0, 0.86, 0.71);
  sealFront.rotation.x = -0.16;
  group.add(sealFront);
  const sealTop = new THREE.Mesh(track(new THREE.BoxGeometry(0.24, 0.03, 0.72)), sealMat);
  sealTop.position.set(0, 1.185, 0.35);
  group.add(sealTop);

  // Die-cut arched front label hugging the exact 3 front hex facets vertex-for-vertex (zero clipping!)
  if (frontImg) {
    // Pad horizontally onto a transparent canvas so the arch spans realistic width across the 180° 3-facet wrap
    const padC = document.createElement('canvas');
    padC.width = 1024;
    padC.height = 768;
    const pctx = padC.getContext('2d');
    pctx.drawImage(frontImg, 172, 16, 680, 736);
    const frontTex = track(new THREE.CanvasTexture(padC));
    frontTex.colorSpace = THREE.SRGBColorSpace;
    frontTex.anisotropy = 8;

    // 3 segments spanning -90°..+90° puts vertices at -90°, -30°, +30°, +90° — exact match to core's hex vertices!
    const frontLblGeo = track(new THREE.CylinderGeometry(0.896, 0.876, 1.32, 3, 1, true, -Math.PI / 2, Math.PI));
    const frontLblMat = track(
      new THREE.MeshPhysicalMaterial({
        map: frontTex,
        transparent: true,
        alphaTest: 0.05,
        roughness: 0.30,
        clearcoat: 0.18
      })
    );
    const frontLbl = new THREE.Mesh(frontLblGeo, frontLblMat);
    frontLbl.position.y = -0.14;
    frontLbl.renderOrder = 3;
    group.add(frontLbl);
  }

  // Die-cut arched matching honeycomb back label hugging the rear 3 hex facets vertex-for-vertex!
  const backTex = track(createBackCardTexture(cfg, product, 1024, 768));
  const backLblGeo = track(new THREE.CylinderGeometry(0.896, 0.876, 1.24, 3, 1, true, Math.PI / 2, Math.PI));
  const backLblMat = track(
    new THREE.MeshPhysicalMaterial({
      map: backTex,
      transparent: true,
      alphaTest: 0.05,
      roughness: 0.32,
      clearcoat: 0.16
    })
  );
  const backLbl = new THREE.Mesh(backLblGeo, backLblMat);
  backLbl.position.y = -0.15;
  backLbl.renderOrder = 3;
  group.add(backLbl);

  return group;
}

function buildMetalTin(cfg, product, frontImg, track) {
  const group = new THREE.Group();

  const pts = [];
  const ribSteps = 44;
  for (let i = 0; i <= ribSteps; i += 1) {
    const t = i / ribSteps;
    const y = -1.06 + t * 2.12;
    const ribZone = t > 0.12 && t < 0.88 ? Math.sin(t * Math.PI * 16) * 0.014 : 0;
    pts.push(new THREE.Vector2(0.88 + ribZone, y));
  }
  const bodyGeo = track(new THREE.LatheGeometry(pts, 64));
  const wrapTex = track(createWrapLabelTexture(frontImg, cfg, product, true));
  const bodyMat = track(
    new THREE.MeshPhysicalMaterial({
      map: wrapTex,
      roughness: 0.24,
      metalness: 0.22,
      clearcoat: 0.38,
      clearcoatRoughness: 0.20,
      envMapIntensity: 1.15
    })
  );
  const body = new THREE.Mesh(bodyGeo, bodyMat);
  body.rotation.y = Math.PI;
  group.add(body);

  const silverMat = track(
    new THREE.MeshStandardMaterial({ color: 0xd8dce0, metalness: 0.90, roughness: 0.20, envMapIntensity: 1.55 })
  );
  const rimTop = new THREE.Mesh(track(new THREE.TorusGeometry(0.885, 0.042, 16, 64)), silverMat);
  rimTop.rotation.x = Math.PI / 2;
  rimTop.position.y = 1.07;
  group.add(rimTop);

  const capTop = new THREE.Mesh(track(new THREE.CylinderGeometry(0.86, 0.86, 0.04, 48)), silverMat);
  capTop.position.y = 1.045;
  group.add(capTop);

  const rimBot = new THREE.Mesh(track(new THREE.TorusGeometry(0.885, 0.038, 16, 64)), silverMat);
  rimBot.rotation.x = Math.PI / 2;
  rimBot.position.y = -1.07;
  group.add(rimBot);

  const capBot = new THREE.Mesh(track(new THREE.CylinderGeometry(0.86, 0.86, 0.04, 48)), silverMat);
  capBot.position.y = -1.05;
  group.add(capBot);

  return group;
}

function buildSqueezeBottle(cfg, product, frontImg, track) {
  const group = new THREE.Group();

  const bottlePts = [
    new THREE.Vector2(0.0, -1.24),
    new THREE.Vector2(0.56, -1.24),
    new THREE.Vector2(0.75, -1.14),
    new THREE.Vector2(0.86, -0.82),
    new THREE.Vector2(0.88, -0.34),
    new THREE.Vector2(0.80, 0.24),
    new THREE.Vector2(0.64, 0.72),
    new THREE.Vector2(0.56, 0.84),
    new THREE.Vector2(0.0, 0.84)
  ];
  const bottleGeo = track(new THREE.LatheGeometry(bottlePts, 56));
  const bottleMat = track(
    new THREE.MeshPhysicalMaterial({
      color: cfg.honeyColor,
      emissive: cfg.honeyGlow,
      emissiveIntensity: 0.28,
      roughness: 0.07,
      metalness: 0.02,
      clearcoat: 1.0,
      clearcoatRoughness: 0.04,
      envMapIntensity: 1.75
    })
  );
  const bottle = new THREE.Mesh(bottleGeo, bottleMat);
  bottle.scale.set(1.0, 1.0, 0.62);
  group.add(bottle);

  const capPts = [
    new THREE.Vector2(0.58, 0.82),
    new THREE.Vector2(0.56, 0.90),
    new THREE.Vector2(0.45, 1.24),
    new THREE.Vector2(0.39, 1.28),
    new THREE.Vector2(0.0, 1.28)
  ];
  const capGeo = track(new THREE.LatheGeometry(capPts, 48));
  const capMat = track(
    new THREE.MeshPhysicalMaterial({
      color: 0xb07c1e,
      roughness: 0.20,
      metalness: 0.24,
      clearcoat: 0.85,
      envMapIntensity: 1.35
    })
  );
  const cap = new THREE.Mesh(capGeo, capMat);
  cap.scale.set(1.0, 1.0, 0.64);
  group.add(cap);

  const sealMat = track(new THREE.MeshStandardMaterial({ color: 0xf7d11e, roughness: 0.35 }));
  const seal = new THREE.Mesh(track(new THREE.BoxGeometry(0.24, 0.56, 0.04)), sealMat);
  seal.position.set(-0.04, 0.94, 0.34);
  seal.rotation.x = -0.22;
  group.add(seal);

  if (frontImg) {
    const frontTex = track(new THREE.Texture(frontImg));
    frontTex.colorSpace = THREE.SRGBColorSpace;
    frontTex.needsUpdate = true;
    frontTex.anisotropy = 8;

    const lblGeo = track(new THREE.PlaneGeometry(1.36, 1.62, 16, 16));
    const pos = lblGeo.attributes.position;
    for (let i = 0; i < pos.count; i += 1) {
      const px = pos.getX(i);
      const py = pos.getY(i);
      const curveZ = Math.cos((px / 0.85) * 0.95) * 0.56 - (py > 0.3 ? (py - 0.3) * 0.22 : 0);
      pos.setZ(i, curveZ);
    }
    lblGeo.computeVertexNormals();
    const lblMat = track(
      new THREE.MeshPhysicalMaterial({
        map: frontTex,
        transparent: true,
        alphaTest: 0.06,
        roughness: 0.26,
        clearcoat: 0.20
      })
    );
    const lblMesh = new THREE.Mesh(lblGeo, lblMat);
    lblMesh.position.set(0, -0.22, 0.02);
    group.add(lblMesh);
  }

  // Die-cut rounded sky-blue back shield contoured smoothly onto rear face!
  const backTex = track(createBackCardTexture(cfg, product, 640, 768));
  const backGeo = track(new THREE.PlaneGeometry(1.20, 1.42, 16, 16));
  const bPos = backGeo.attributes.position;
  for (let i = 0; i < bPos.count; i += 1) {
    const px = bPos.getX(i);
    const py = bPos.getY(i);
    bPos.setZ(i, Math.cos((px / 0.85) * 0.90) * 0.55 - (py > 0.3 ? (py - 0.3) * 0.20 : 0));
  }
  backGeo.computeVertexNormals();
  const backMesh = new THREE.Mesh(
    backGeo,
    track(
      new THREE.MeshPhysicalMaterial({
        map: backTex,
        transparent: true,
        alphaTest: 0.06,
        roughness: 0.28,
        clearcoat: 0.20
      })
    )
  );
  backMesh.position.set(0, -0.22, -0.02);
  backMesh.rotation.y = Math.PI;
  group.add(backMesh);

  return group;
}

function buildTeaBox(cfg, product, frontImg, sideImg, track) {
  const group = new THREE.Group();

  const frontTex = frontImg ? track(new THREE.Texture(frontImg)) : null;
  if (frontTex) {
    frontTex.colorSpace = THREE.SRGBColorSpace;
    frontTex.needsUpdate = true;
    frontTex.anisotropy = 8;
  }
  const sideTex = sideImg ? track(new THREE.Texture(sideImg)) : null;
  if (sideTex) {
    sideTex.colorSpace = THREE.SRGBColorSpace;
    sideTex.needsUpdate = true;
    sideTex.anisotropy = 8;
  }
  const backTex = track(createBackCardTexture(cfg, product, 768, 1024));
  const topTex = track(createTeaTopTexture());

  const makeFace = (map) =>
    track(
      new THREE.MeshPhysicalMaterial({
        map,
        roughness: 0.28,
        metalness: 0.06,
        clearcoat: 0.24,
        clearcoatRoughness: 0.26,
        envMapIntensity: 0.85
      })
    );

  const mats = [
    makeFace(sideTex || backTex),
    makeFace(sideTex || backTex),
    makeFace(topTex),
    makeFace(topTex),
    makeFace(frontTex || backTex),
    makeFace(backTex)
  ];

  const boxGeo = track(new THREE.BoxGeometry(1.42, 1.98, 0.54));
  group.add(new THREE.Mesh(boxGeo, mats));
  return group;
}

function loadImage(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

function wrapDelta(delta, N) {
  let d = ((delta % N) + N) % N;
  if (d >= N / 2) d -= N;
  return d;
}

export default function ZemzamiProducts3DCanvas({
  products,
  progressRef,
  mouseRef,
  hoveredIdRef,
  onHoverChange,
  onSelectProduct
}) {
  const canvasRef = useRef(null);
  // Keep callbacks in refs so Three.js WebGL context NEVER unmounts or flickers on product change!
  const onHoverRef = useRef(onHoverChange);
  const onSelectRef = useRef(onSelectProduct);
  onHoverRef.current = onHoverChange;
  onSelectRef.current = onSelectProduct;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let cancelled = false;
    let rafId = 0;
    const disposables = [];
    const track = (res) => {
      if (res) disposables.push(res);
      return res;
    };

    const rect = canvas.getBoundingClientRect();
    let width = Math.max(300, rect.width || window.innerWidth);
    let height = Math.max(300, rect.height || window.innerHeight);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(30, width / height, 0.1, 60);
    camera.position.set(0, 0.1, 10.8);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(width, height, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.02;

    const envRT = createStudioEnvironment(renderer);
    scene.environment = envRT.texture;
    track(envRT);

    // High-contrast warm commercial photography lighting (rich deep shadows + gleaming studio highlights!)
    const hemi = new THREE.HemisphereLight(0xfff9f0, 0x5c2218, 0.72);
    scene.add(hemi);

    const keyLight = new THREE.DirectionalLight(0xfffaf0, 2.15);
    keyLight.position.set(-4.2, 5.2, 8.2);
    scene.add(keyLight);

    const rimLight = new THREE.DirectionalLight(0xffeed6, 1.35);
    rimLight.position.set(6.5, 2.8, 5.2);
    scene.add(rimLight);

    const bottomFill = new THREE.DirectionalLight(0xffbe7a, 0.42);
    bottomFill.position.set(0, -5, 4);
    scene.add(bottomFill);

    const rootGroup = new THREE.Group();
    scene.add(rootGroup);

    const items = [];
    const N = products.length;

    Promise.all(
      products.map(async (p) => {
        const cfg = JAR_CONFIGS[p.id] || JAR_CONFIGS.oranger;
        const [frontImg, sideImg] = await Promise.all([
          loadImage(cfg.labelUrl),
          cfg.sideUrl ? loadImage(cfg.sideUrl) : Promise.resolve(null)
        ]);
        return { product: p, cfg, frontImg, sideImg };
      })
    ).then((loaded) => {
      if (cancelled) return;

      loaded.forEach(({ product, cfg, frontImg, sideImg }, idx) => {
        let model;
        if (cfg.type === 'glass-cyl') model = buildGlassCylJar(cfg, product, frontImg, track);
        else if (cfg.type === 'hex-jar') model = buildHexJar(cfg, product, frontImg, track);
        else if (cfg.type === 'metal-tin') model = buildMetalTin(cfg, product, frontImg, track);
        else if (cfg.type === 'squeeze-bottle') model = buildSqueezeBottle(cfg, product, frontImg, track);
        else model = buildTeaBox(cfg, product, frontImg, sideImg, track);

        model.traverse((obj) => {
          if (obj.isMesh) {
            obj.userData.productIndex = idx;
            obj.userData.productId = product.id;
          }
        });

        const holder = new THREE.Group();
        holder.add(model);
        rootGroup.add(holder);

        items.push({
          idx,
          product,
          holder,
          model,
          spinY: idx === 0 ? 0 : idx * 0.35,
          hoverScale: 1
        });
      });
    });

    const raycaster = new THREE.Raycaster();
    const ndc = new THREE.Vector2(99, 99);
    let pointerDownX = 0;
    let pointerDownY = 0;
    let lastHoverId = null;

    const pickProduct = (clientX, clientY) => {
      const r = canvas.getBoundingClientRect();
      ndc.x = ((clientX - r.left) / r.width) * 2 - 1;
      ndc.y = -((clientY - r.top) / r.height) * 2 + 1;
      raycaster.setFromCamera(ndc, camera);
      const hits = raycaster.intersectObjects(rootGroup.children, true);
      for (let i = 0; i < hits.length; i += 1) {
        const pid = hits[i].object.userData?.productId;
        const pidx = hits[i].object.userData?.productIndex;
        if (pid !== undefined) return { id: pid, idx: pidx };
      }
      return null;
    };

    const onPointerMove = (e) => {
      const hit = pickProduct(e.clientX, e.clientY);
      const nextId = hit ? hit.id : null;
      if (nextId !== lastHoverId) {
        lastHoverId = nextId;
        hoveredIdRef.current = nextId;
        if (onHoverRef.current) onHoverRef.current(hit ? products[hit.idx] : null);
      }
    };

    const onPointerLeave = () => {
      if (lastHoverId !== null) {
        lastHoverId = null;
        hoveredIdRef.current = null;
        if (onHoverRef.current) onHoverRef.current(null);
      }
    };

    const onPointerDown = (e) => {
      pointerDownX = e.clientX;
      pointerDownY = e.clientY;
    };

    const onPointerUp = (e) => {
      if (Math.hypot(e.clientX - pointerDownX, e.clientY - pointerDownY) < 7) {
        const hit = pickProduct(e.clientX, e.clientY);
        if (hit && onSelectRef.current) {
          onSelectRef.current(products[hit.idx], hit.idx);
        }
      }
    };

    canvas.addEventListener('pointermove', onPointerMove);
    canvas.addEventListener('pointerleave', onPointerLeave);
    canvas.addEventListener('pointerdown', onPointerDown);
    canvas.addEventListener('pointerup', onPointerUp);

    const onResize = () => {
      const r = canvas.getBoundingClientRect();
      width = Math.max(300, r.width);
      height = Math.max(300, r.height);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);
    window.addEventListener('resize', onResize);

    let prevTime = performance.now();
    let smoothedProgress = progressRef.current || 0;
    let prevSmoothed = smoothedProgress;
    let smoothMouseX = 0;
    let smoothMouseY = 0;

    const animate = (now) => {
      if (cancelled) return;
      rafId = requestAnimationFrame(animate);

      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      const targetProgress = progressRef.current || 0;
      const lerpAlpha = 1 - Math.exp(-8.8 * dt);
      smoothedProgress += (targetProgress - smoothedProgress) * lerpAlpha;
      const velocity = Math.max(-4.5, Math.min(4.5, (smoothedProgress - prevSmoothed) / Math.max(0.008, dt)));
      prevSmoothed = smoothedProgress;

      const mx = mouseRef.current?.x || 0;
      const my = mouseRef.current?.y || 0;
      const mAlpha = 1 - Math.exp(-6.0 * dt);
      smoothMouseX += (mx - smoothMouseX) * mAlpha;
      smoothMouseY += (my - smoothMouseY) * mAlpha;

      const isNarrow = width < 768;
      const spacingX = isNarrow ? 3.2 : Math.min(4.2, Math.max(3.5, (width / height) * 2.52));
      const baseScale = isNarrow ? 0.86 : 0.99;

      camera.position.x = smoothMouseX * 0.40;
      camera.position.y = 0.08 - smoothMouseY * 0.22;
      camera.lookAt(0, -0.04, 0);

      for (let i = 0; i < items.length; i += 1) {
        const it = items[i];
        const offset = wrapDelta(it.idx - smoothedProgress, N);
        const absOff = Math.abs(offset);

        if (absOff > 2.65) {
          it.holder.visible = false;
          continue;
        }
        it.holder.visible = true;

        // 1. AGRUMEA DIAGONAL +10° BELT + PENDULUM WAVE POSITION (cleanly framed below ZEMZAMI top title!)
        const x = offset * spacingX;
        const diagonalY = -offset * (isNarrow ? 0.34 : 0.46);
        const arcLift = Math.cos(Math.min(1.5, absOff) * (Math.PI * 0.65)) * 0.24;
        const y = diagonalY + arcLift - 0.14;
        const z = 1.05 - Math.pow(absOff, 1.38) * 2.30;

        // 2. DRAMATIC AGRUMEA HERO SCALE + HOVER SCALE BOOST
        const focusBell = Math.exp(-absOff * absOff * 1.45);
        const isHovered = hoveredIdRef.current === it.product.id;
        const targetHover = isHovered ? 1.065 : 1.0;
        it.hoverScale += (targetHover - it.hoverScale) * (1 - Math.exp(-10 * dt));
        const sc = baseScale * (0.58 + 0.76 * focusBell) * it.hoverScale;

        // 3. SIGNATURE HEROIC DIAGONAL PENDULUM LEAN (Agrumea Arance / Sinfonia Barocca signature!)
        const heroTilt = -0.33 * focusBell;
        const swingTilt = Math.sin(offset * 1.12) * 0.14;
        const tiltZ = heroTilt + swingTilt - smoothMouseX * 0.045 * focusBell;
        const tiltX = 0.05 + smoothMouseY * 0.055 * focusBell;

        // 4. SILKY 360° CONTINUOUS 3D ROTATION + SCROLL MOMENTUM TWIRL (front-facing gently on hover!)
        if (isHovered) {
          const nearestFront = Math.round(it.spinY / (Math.PI * 2)) * Math.PI * 2;
          it.spinY += (nearestFront - it.spinY) * (1 - Math.exp(-6.0 * dt));
        } else {
          const baseSpinSpeed = 0.42;
          const momentumSpin = velocity * 1.45;
          it.spinY += (baseSpinSpeed + momentumSpin) * dt;
        }

        it.holder.position.set(x, y, z);
        it.holder.scale.setScalar(sc);
        it.holder.rotation.set(tiltX, 0, tiltZ);
        it.model.rotation.y = it.spinY;
      }

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      window.removeEventListener('resize', onResize);
      canvas.removeEventListener('pointermove', onPointerMove);
      canvas.removeEventListener('pointerleave', onPointerLeave);
      canvas.removeEventListener('pointerdown', onPointerDown);
      canvas.removeEventListener('pointerup', onPointerUp);
      disposables.forEach((d) => {
        if (d && typeof d.dispose === 'function') d.dispose();
      });
      renderer.dispose();
    };
  }, [products, progressRef, mouseRef, hoveredIdRef]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full block select-none"
      style={{ touchAction: 'pan-y' }}
    />
  );
}
