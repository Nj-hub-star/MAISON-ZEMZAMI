import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { Pause, Play, RotateCw } from 'lucide-react';

/* ============================================================================
   INTERACTIVE 360° STUDIO TURNTABLE VIEWER (Opens ONLY on Product Click!)
   Renders ALL 8 official ZEMZAMI products as crisp 2x-Retina studio-lit 3D
   models with authentic 300-DPI front labels + matching ZEMZAMI 1960 backs,
   smooth auto-spin 360° + drag-to-rotate with momentum inertia!
   ============================================================================ */

const VIEWER_CONFIGS = {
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

function createStudioEnv(renderer) {
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envScene = new THREE.Scene();
  envScene.background = new THREE.Color(0x2a1c12);
  const addPanel = (w, h, color, pos, rx = 0, ry = 0) => {
    const m = new THREE.Mesh(
      new THREE.PlaneGeometry(w, h),
      new THREE.MeshBasicMaterial({ color, side: THREE.DoubleSide })
    );
    m.position.set(pos[0], pos[1], pos[2]);
    m.rotation.set(rx, ry, 0);
    envScene.add(m);
  };
  addPanel(14, 14, 0xfffaf0, [0, 9, 2], Math.PI / 2, 0);
  addPanel(2.0, 14, 0xffffff, [-7.2, 1.5, 5.2], 0, Math.PI / 3.1);
  addPanel(1.7, 13, 0xfff8eb, [7.6, 2.0, 4.5], 0, -Math.PI / 3.0);
  addPanel(12, 12, 0x7c4a24, [0, -7, 2], -Math.PI / 2, 0);
  const rt = pmrem.fromScene(envScene, 0.03);
  pmrem.dispose();
  envScene.traverse((o) => {
    if (o.geometry) o.geometry.dispose();
    if (o.material) o.material.dispose();
  });
  return rt;
}

function drawHoneycomb(ctx, w, h, strokeStyle) {
  ctx.save();
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = 2;
  const r = 28;
  const dx = r * 1.5;
  const dy = r * Math.sqrt(3);
  for (let col = -1; col <= w / dx + 2; col += 1) {
    for (let row = -1; row <= h / dy + 2; row += 1) {
      const cx = col * dx;
      const cy = row * dy + (col % 2 === 0 ? 0 : dy / 2);
      ctx.beginPath();
      for (let k = 0; k < 6; k += 1) {
        const a = (Math.PI / 3) * k;
        const px = cx + r * Math.cos(a);
        const py = cy + r * Math.sin(a);
        if (k === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.stroke();
    }
  }
  ctx.restore();
}

function drawBackCopy(ctx, cx, y0, w, h, cfg, product) {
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
  ctx.fillText(cfg.subtitle, cx, y0 + h * 0.65);
  ctx.fillText(
    cfg.type === 'tea-box' ? 'Origine : Chine · Idéal pour le thé à la menthe' : 'Autorisation Sanitaire ONSSA : MA M.3.8.13',
    cx,
    y0 + h * 0.72
  );
  ctx.fillText(`Formats : ${cfg.netWeight}`, cx, y0 + h * 0.78);
  ctx.globalAlpha = 0.82;
  const bw = 176;
  const bh = 36;
  const bx = cx - bw / 2;
  const by = y0 + h * 0.83;
  const pat = [2, 1, 3, 1, 1, 2, 1, 4, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 3, 1, 2, 1, 2, 1, 3, 1, 2];
  let cur = bx;
  pat.forEach((p, idx) => {
    const sw = p * 2.95;
    if (idx % 2 === 0 && cur + sw <= bx + bw) ctx.fillRect(cur, by, sw, bh);
    cur += sw;
  });
  ctx.restore();
}

function createWrapTex(frontImg, cfg, product, isTin = false) {
  const cw = 2048;
  const ch = isTin ? 1024 : 768;
  const c = document.createElement('canvas');
  c.width = cw;
  c.height = ch;
  const ctx = c.getContext('2d');
  ctx.fillStyle = cfg.backBg;
  ctx.fillRect(0, 0, cw, ch);
  if (cfg.honeycombBack || isTin) {
    drawHoneycomb(ctx, cw, ch, cfg.backBg === '#74483a' ? 'rgba(255,232,190,0.16)' : 'rgba(255,255,255,0.28)');
  }
  if (cfg.goldBands) {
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
  const frontW = Math.round(cw * (isTin ? 0.54 : 0.52));
  const frontX = Math.round((cw - frontW) / 2);
  drawBackCopy(ctx, 0, 0, cw * 0.44, ch, cfg, product);
  drawBackCopy(ctx, cw, 0, cw * 0.44, ch, cfg, product);
  if (frontImg) {
    ctx.drawImage(frontImg, frontX, 0, frontW, ch);
    const f = 34;
    const gL = ctx.createLinearGradient(frontX, 0, frontX + f, 0);
    gL.addColorStop(0, cfg.backBg);
    gL.addColorStop(1, 'rgba(255,255,255,0)');
    ctx.fillStyle = gL;
    ctx.fillRect(frontX, 0, f, ch);
    const gR = ctx.createLinearGradient(frontX + frontW - f, 0, frontX + frontW, 0);
    gR.addColorStop(0, 'rgba(255,255,255,0)');
    gR.addColorStop(1, cfg.backBg);
    ctx.fillStyle = gR;
    ctx.fillRect(frontX + frontW - f, 0, f, ch);
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.anisotropy = 8;
  return tex;
}

function createBackCardTex(cfg, product, w = 1024, h = 768) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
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
    drawBackCopy(ctx, w / 2, h * 0.08, w * 0.9, h * 0.85, { ...cfg, backText: '#fff5e0' }, product);
  } else {
    ctx.save();
    ctx.beginPath();
    if (cfg.type === 'hex-jar') {
      ctx.moveTo(190, h - 20);
      ctx.lineTo(190, h * 0.24);
      ctx.quadraticCurveTo(w * 0.5, -h * 0.04, w - 190, h * 0.24);
      ctx.lineTo(w - 190, h - 20);
      ctx.closePath();
    } else {
      ctx.roundRect(24, 24, w - 48, h - 48, [160, 160, 120, 120]);
    }
    ctx.clip();
    ctx.fillStyle = cfg.backBg;
    ctx.fillRect(0, 0, w, h);
    if (cfg.type === 'hex-jar') drawHoneycomb(ctx, w, h, 'rgba(130, 58, 8, 0.22)');
    drawBackCopy(ctx, w / 2, h * 0.05, w * 0.82, h * 0.88, cfg, product);
    ctx.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

function createTeaTopTex() {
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

function buildProduct3DModel(cfg, product, frontImg, sideImg, track) {
  const group = new THREE.Group();

  if (cfg.type === 'glass-cyl') {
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
    group.add(new THREE.Mesh(track(new THREE.LatheGeometry(honeyPts, 64)), honeyMat));

    const heel = new THREE.Mesh(
      track(
        new THREE.LatheGeometry(
          [
            new THREE.Vector2(0.0, -1.265),
            new THREE.Vector2(0.60, -1.265),
            new THREE.Vector2(0.735, -1.205),
            new THREE.Vector2(0.76, -1.14),
            new THREE.Vector2(0.71, -1.14)
          ],
          56
        )
      ),
      track(
        new THREE.MeshPhysicalMaterial({
          color: 0xd9a85a,
          roughness: 0.06,
          metalness: 0.05,
          transparent: true,
          opacity: 0.45,
          clearcoat: 1.0,
          envMapIntensity: 1.8
        })
      )
    );
    group.add(heel);

    const neck = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.655, 0.675, 0.14, 48)),
      track(
        new THREE.MeshPhysicalMaterial({
          color: 0xffe4b8,
          roughness: 0.08,
          metalness: 0.08,
          transparent: true,
          opacity: 0.52,
          clearcoat: 1.0,
          envMapIntensity: 1.8
        })
      )
    );
    neck.position.y = 1.04;
    group.add(neck);

    const lidPts = [
      new THREE.Vector2(0.695, 1.06),
      new THREE.Vector2(0.742, 1.08),
      new THREE.Vector2(0.746, 1.245),
      new THREE.Vector2(0.712, 1.29),
      new THREE.Vector2(0.64, 1.30),
      new THREE.Vector2(0.0, 1.30)
    ];
    group.add(
      new THREE.Mesh(
        track(new THREE.LatheGeometry(lidPts, 64)),
        track(
          new THREE.MeshStandardMaterial({
            color: 0xd29c2b,
            metalness: 0.88,
            roughness: 0.20,
            envMapIntensity: 1.55
          })
        )
      )
    );

    const wrapTex = track(createWrapTex(frontImg, cfg, product, false));
    const lbl = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.795, 0.795, 1.18, 64, 1, true)),
      track(
        new THREE.MeshPhysicalMaterial({
          map: wrapTex,
          roughness: 0.28,
          metalness: cfg.goldBands ? 0.10 : 0.02,
          clearcoat: 0.22,
          clearcoatRoughness: 0.30,
          envMapIntensity: 0.8
        })
      )
    );
    lbl.position.y = -0.05;
    lbl.rotation.y = Math.PI;
    group.add(lbl);
    return group;
  }

  if (cfg.type === 'hex-jar') {
    const coreMat = track(
      new THREE.MeshPhysicalMaterial({
        color: cfg.honeyColor,
        emissive: cfg.honeyGlow,
        emissiveIntensity: 0.28,
        roughness: 0.06,
        metalness: 0.02,
        clearcoat: 1.0,
        clearcoatRoughness: 0.04,
        envMapIntensity: 1.75
      })
    );
    const core = new THREE.Mesh(track(new THREE.CylinderGeometry(0.88, 0.86, 1.80, 6)), coreMat);
    core.position.y = -0.14;
    core.rotation.y = Math.PI / 6;
    group.add(core);

    const shoulder = new THREE.Mesh(track(new THREE.CylinderGeometry(0.60, 0.85, 0.24, 6)), coreMat);
    shoulder.position.y = 0.84;
    shoulder.rotation.y = Math.PI / 6;
    group.add(shoulder);

    group.add(
      new THREE.Mesh(
        track(
          new THREE.LatheGeometry(
            [
              new THREE.Vector2(0.64, 0.94),
              new THREE.Vector2(0.70, 0.96),
              new THREE.Vector2(0.705, 1.14),
              new THREE.Vector2(0.66, 1.18),
              new THREE.Vector2(0.0, 1.18)
            ],
            48
          )
        ),
        track(
          new THREE.MeshStandardMaterial({
            color: 0xd29c2b,
            metalness: 0.88,
            roughness: 0.20,
            envMapIntensity: 1.55
          })
        )
      )
    );

    const sealMat = track(new THREE.MeshStandardMaterial({ color: 0xf4cd2a, roughness: 0.34 }));
    const sealFront = new THREE.Mesh(track(new THREE.BoxGeometry(0.24, 0.62, 0.04)), sealMat);
    sealFront.position.set(0, 0.86, 0.71);
    sealFront.rotation.x = -0.16;
    group.add(sealFront);
    const sealTop = new THREE.Mesh(track(new THREE.BoxGeometry(0.24, 0.03, 0.72)), sealMat);
    sealTop.position.set(0, 1.185, 0.35);
    group.add(sealTop);

    if (frontImg) {
      const padC = document.createElement('canvas');
      padC.width = 1024;
      padC.height = 768;
      padC.getContext('2d').drawImage(frontImg, 172, 16, 680, 736);
      const fTex = track(new THREE.CanvasTexture(padC));
      fTex.colorSpace = THREE.SRGBColorSpace;
      fTex.anisotropy = 8;
      const fLbl = new THREE.Mesh(
        track(new THREE.CylinderGeometry(0.896, 0.876, 1.32, 3, 1, true, -Math.PI / 2, Math.PI)),
        track(new THREE.MeshPhysicalMaterial({ map: fTex, transparent: true, alphaTest: 0.05, roughness: 0.30, clearcoat: 0.18 }))
      );
      fLbl.position.y = -0.14;
      group.add(fLbl);
    }

    const bTex = track(createBackCardTex(cfg, product, 1024, 768));
    const bLbl = new THREE.Mesh(
      track(new THREE.CylinderGeometry(0.896, 0.876, 1.24, 3, 1, true, Math.PI / 2, Math.PI)),
      track(new THREE.MeshPhysicalMaterial({ map: bTex, transparent: true, alphaTest: 0.05, roughness: 0.32, clearcoat: 0.16 }))
    );
    bLbl.position.y = -0.15;
    group.add(bLbl);
    return group;
  }

  if (cfg.type === 'metal-tin') {
    const pts = [];
    for (let i = 0; i <= 44; i += 1) {
      const t = i / 44;
      const y = -1.06 + t * 2.12;
      const rib = t > 0.12 && t < 0.88 ? Math.sin(t * Math.PI * 16) * 0.014 : 0;
      pts.push(new THREE.Vector2(0.88 + rib, y));
    }
    const body = new THREE.Mesh(
      track(new THREE.LatheGeometry(pts, 64)),
      track(
        new THREE.MeshPhysicalMaterial({
          map: track(createWrapTex(frontImg, cfg, product, true)),
          roughness: 0.24,
          metalness: 0.22,
          clearcoat: 0.38,
          clearcoatRoughness: 0.20,
          envMapIntensity: 1.15
        })
      )
    );
    body.rotation.y = Math.PI;
    group.add(body);

    const silverMat = track(
      new THREE.MeshStandardMaterial({ color: 0xd8dce0, metalness: 0.90, roughness: 0.20, envMapIntensity: 1.55 })
    );
    const rimT = new THREE.Mesh(track(new THREE.TorusGeometry(0.885, 0.042, 16, 64)), silverMat);
    rimT.rotation.x = Math.PI / 2;
    rimT.position.y = 1.07;
    group.add(rimT);
    const capT = new THREE.Mesh(track(new THREE.CylinderGeometry(0.86, 0.86, 0.04, 48)), silverMat);
    capT.position.y = 1.045;
    group.add(capT);
    const rimB = new THREE.Mesh(track(new THREE.TorusGeometry(0.885, 0.038, 16, 64)), silverMat);
    rimB.rotation.x = Math.PI / 2;
    rimB.position.y = -1.07;
    group.add(rimB);
    const capB = new THREE.Mesh(track(new THREE.CylinderGeometry(0.86, 0.86, 0.04, 48)), silverMat);
    capB.position.y = -1.05;
    group.add(capB);
    return group;
  }

  if (cfg.type === 'squeeze-bottle') {
    const bottle = new THREE.Mesh(
      track(
        new THREE.LatheGeometry(
          [
            new THREE.Vector2(0.0, -1.24),
            new THREE.Vector2(0.56, -1.24),
            new THREE.Vector2(0.75, -1.14),
            new THREE.Vector2(0.86, -0.82),
            new THREE.Vector2(0.88, -0.34),
            new THREE.Vector2(0.80, 0.24),
            new THREE.Vector2(0.64, 0.72),
            new THREE.Vector2(0.56, 0.84),
            new THREE.Vector2(0.0, 0.84)
          ],
          56
        )
      ),
      track(
        new THREE.MeshPhysicalMaterial({
          color: cfg.honeyColor,
          emissive: cfg.honeyGlow,
          emissiveIntensity: 0.28,
          roughness: 0.07,
          clearcoat: 1.0,
          clearcoatRoughness: 0.04,
          envMapIntensity: 1.75
        })
      )
    );
    bottle.scale.set(1.0, 1.0, 0.62);
    group.add(bottle);

    const cap = new THREE.Mesh(
      track(
        new THREE.LatheGeometry(
          [
            new THREE.Vector2(0.58, 0.82),
            new THREE.Vector2(0.56, 0.90),
            new THREE.Vector2(0.45, 1.24),
            new THREE.Vector2(0.39, 1.28),
            new THREE.Vector2(0.0, 1.28)
          ],
          48
        )
      ),
      track(
        new THREE.MeshPhysicalMaterial({
          color: 0xb07c1e,
          roughness: 0.20,
          metalness: 0.24,
          clearcoat: 0.85,
          envMapIntensity: 1.35
        })
      )
    );
    cap.scale.set(1.0, 1.0, 0.64);
    group.add(cap);

    const seal = new THREE.Mesh(
      track(new THREE.BoxGeometry(0.24, 0.56, 0.04)),
      track(new THREE.MeshStandardMaterial({ color: 0xf7d11e, roughness: 0.35 }))
    );
    seal.position.set(-0.04, 0.94, 0.34);
    seal.rotation.x = -0.22;
    group.add(seal);

    if (frontImg) {
      const fTex = track(new THREE.Texture(frontImg));
      fTex.colorSpace = THREE.SRGBColorSpace;
      fTex.needsUpdate = true;
      fTex.anisotropy = 8;
      const lblGeo = track(new THREE.PlaneGeometry(1.36, 1.62, 16, 16));
      const pos = lblGeo.attributes.position;
      for (let i = 0; i < pos.count; i += 1) {
        const px = pos.getX(i);
        const py = pos.getY(i);
        pos.setZ(i, Math.cos((px / 0.85) * 0.95) * 0.56 - (py > 0.3 ? (py - 0.3) * 0.22 : 0));
      }
      lblGeo.computeVertexNormals();
      const lbl = new THREE.Mesh(
        lblGeo,
        track(new THREE.MeshPhysicalMaterial({ map: fTex, transparent: true, alphaTest: 0.06, roughness: 0.26, clearcoat: 0.20 }))
      );
      lbl.position.set(0, -0.22, 0.02);
      group.add(lbl);
    }

    const bTex = track(createBackCardTex(cfg, product, 640, 768));
    const bGeo = track(new THREE.PlaneGeometry(1.20, 1.42, 16, 16));
    const bp = bGeo.attributes.position;
    for (let i = 0; i < bp.count; i += 1) {
      const px = bp.getX(i);
      const py = bp.getY(i);
      bp.setZ(i, Math.cos((px / 0.85) * 0.90) * 0.55 - (py > 0.3 ? (py - 0.3) * 0.20 : 0));
    }
    bGeo.computeVertexNormals();
    const back = new THREE.Mesh(
      bGeo,
      track(new THREE.MeshPhysicalMaterial({ map: bTex, transparent: true, alphaTest: 0.06, roughness: 0.28, clearcoat: 0.20 }))
    );
    back.position.set(0, -0.22, -0.02);
    back.rotation.y = Math.PI;
    group.add(back);
    return group;
  }

  // Tea box 4011
  const fTex = frontImg ? track(new THREE.Texture(frontImg)) : null;
  if (fTex) {
    fTex.colorSpace = THREE.SRGBColorSpace;
    fTex.needsUpdate = true;
    fTex.anisotropy = 8;
  }
  const sTex = sideImg ? track(new THREE.Texture(sideImg)) : null;
  if (sTex) {
    sTex.colorSpace = THREE.SRGBColorSpace;
    sTex.needsUpdate = true;
    sTex.anisotropy = 8;
  }
  const bTex = track(createBackCardTex(cfg, product, 768, 1024));
  const tTex = track(createTeaTopTex());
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
  group.add(
    new THREE.Mesh(track(new THREE.BoxGeometry(1.42, 1.98, 0.54)), [
      makeFace(sTex || bTex),
      makeFace(sTex || bTex),
      makeFace(tTex),
      makeFace(tTex),
      makeFace(fTex || bTex),
      makeFace(bTex)
    ])
  );
  return group;
}

function loadImg(url) {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => resolve(img);
    img.onerror = () => resolve(null);
    img.src = url;
  });
}

export default function Product360Viewer({ product, ink, accent }) {
  const canvasRef = useRef(null);
  const autoSpinRef = useRef(true);
  const [spinning, setSpinning] = useState(true);
  const [mode, setMode] = useState('360'); // Opens right into smooth 360° spin as requested!

  useEffect(() => {
    autoSpinRef.current = spinning;
  }, [spinning]);

  useEffect(() => {
    if (mode !== '360') return undefined;
    const canvas = canvasRef.current;
    if (!canvas) return undefined;

    let cancelled = false;
    let rafId = 0;
    const disposables = [];
    const track = (r) => {
      if (r) disposables.push(r);
      return r;
    };

    const rect = canvas.getBoundingClientRect();
    let w = Math.max(220, rect.width || 280);
    let h = Math.max(260, rect.height || 340);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(28, w / h, 0.1, 40);
    camera.position.set(0, 0.05, 6.2);
    camera.lookAt(0, -0.02, 0);

    const renderer = new THREE.WebGLRenderer({
      canvas,
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance'
    });
    renderer.setSize(w, h, false);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.04;

    const envRT = createStudioEnv(renderer);
    scene.environment = envRT.texture;
    track(envRT);

    scene.add(new THREE.HemisphereLight(0xfff9f0, 0x5c2218, 0.72));
    const key = new THREE.DirectionalLight(0xfffaf0, 2.2);
    key.position.set(-4, 5, 8);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0xffeed6, 1.35);
    rim.position.set(6, 3, 5);
    scene.add(rim);

    const holder = new THREE.Group();
    scene.add(holder);

    const cfg = VIEWER_CONFIGS[product.id] || VIEWER_CONFIGS.oranger;
    Promise.all([loadImg(cfg.labelUrl), cfg.sideUrl ? loadImg(cfg.sideUrl) : Promise.resolve(null)]).then(
      ([fImg, sImg]) => {
        if (cancelled) return;
        const model = buildProduct3DModel(cfg, product, fImg, sImg, track);
        holder.add(model);
      }
    );

    // Interactive drag-to-spin 360° with smooth inertia
    let dragging = false;
    let lastX = 0;
    let velY = 0;
    let rotY = 0;

    const onDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      canvas.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      lastX = e.clientX;
      velY = dx * 0.014;
      rotY += velY;
    };
    const onUp = () => {
      dragging = false;
    };

    canvas.addEventListener('pointerdown', onDown);
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);

    const onResize = () => {
      const r = canvas.getBoundingClientRect();
      w = Math.max(200, r.width);
      h = Math.max(240, r.height);
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h, false);
    };
    const ro = new ResizeObserver(onResize);
    ro.observe(canvas);

    let prev = performance.now();
    const animate = (now) => {
      if (cancelled) return;
      rafId = requestAnimationFrame(animate);
      const dt = Math.min(0.05, (now - prev) / 1000);
      prev = now;

      if (!dragging) {
        if (Math.abs(velY) > 0.001) {
          rotY += velY;
          velY *= Math.exp(-5 * dt);
        } else if (autoSpinRef.current) {
          rotY += 0.68 * dt; // Smooth full 360° turntable rotation!
        }
      }
      holder.rotation.y = rotY;
      holder.rotation.x = 0.08;
      renderer.render(scene, camera);
    };
    rafId = requestAnimationFrame(animate);

    return () => {
      cancelled = true;
      cancelAnimationFrame(rafId);
      ro.disconnect();
      canvas.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      disposables.forEach((d) => {
        if (d && typeof d.dispose === 'function') d.dispose();
      });
      renderer.dispose();
    };
  }, [product, mode]);

  return (
    <div className="flex flex-col items-center">
      <div className="relative w-full h-[290px] sm:h-[340px] flex items-center justify-center">
        {mode === '360' ? (
          <canvas
            ref={canvasRef}
            className="w-full h-full block cursor-grab active:cursor-grabbing select-none"
            aria-label={`Vue 360° — ${product.name}`}
          />
        ) : (
          <img
            src={product.image}
            alt={product.name}
            className="h-60 sm:h-72 w-auto object-contain drop-shadow-[0_22px_28px_rgba(52,20,6,0.22)] select-none"
          />
        )}

        {/* Grounded soft elliptical studio shadow */}
        <div
          aria-hidden="true"
          className="absolute bottom-2 w-36 h-4 rounded-full blur-md pointer-events-none opacity-35"
          style={{
            background: 'radial-gradient(ellipse at center, rgba(45,18,6,0.65) 0%, transparent 75%)'
          }}
        />
      </div>

      {/* Clean Minimal Controls: 360° Auto-Spin Play/Pause + Instant Photo Studio Toggle */}
      <div className="mt-2 flex items-center gap-2">
        <div className="inline-flex items-center rounded-full bg-white/75 border border-stone-900/10 p-0.5 backdrop-blur-sm">
          <button
            type="button"
            onClick={() => setMode('360')}
            style={mode === '360' ? { backgroundColor: ink, color: '#fff' } : { color: ink }}
            className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer"
          >
            <RotateCw className="w-3 h-3" />
            <span>Vue 360°</span>
          </button>
          <button
            type="button"
            onClick={() => setMode('photo')}
            style={mode === 'photo' ? { backgroundColor: ink, color: '#fff' } : { color: ink }}
            className="px-3 py-1 rounded-full text-[11px] font-bold transition-colors cursor-pointer"
          >
            Photo
          </button>
        </div>

        {mode === '360' && (
          <button
            type="button"
            onClick={() => setSpinning((s) => !s)}
            aria-label={spinning ? 'Pause rotation' : 'Lancer rotation'}
            style={{ borderColor: `${ink}30`, color: accent }}
            className="w-7 h-7 rounded-full border bg-white/80 hover:bg-white flex items-center justify-center transition-colors cursor-pointer"
          >
            {spinning ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3 ml-0.5" />}
          </button>
        )}
      </div>
      {mode === '360' && (
        <span style={{ color: ink }} className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] opacity-55">
          Glissez pour tourner 360°
        </span>
      )}
    </div>
  );
}
