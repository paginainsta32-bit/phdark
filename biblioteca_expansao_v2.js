/**
 * BIBLIOTECA EXPANSÃO V2 — CENÁRIOS VIVOS + ÂNCORAS INTELIGENTES + GOKU & VEGETA (2-BONE IK)
 * Plugue no index.html após `motor_esqueleto_pro.js`:
 *   Carregue motor_esqueleto_pro.js antes de biblioteca_expansao_v2.js
 *
 * Adiciona:
 * - 8 Cenários Vivos (imagem oficial + camadas atmosféricas animadas + âncoras interativas + oclusão de primeiro plano):
 *   `ruinas_penhasco`, `bunker_comando`, `bunker_comando_holo`, `cabana_neve`,
 *   `hospital_corredor`, `hospital_decadente`, `escritorio_detetive`, `escritorio_detetive_neon`
 * - 2 Personagens 2-Bone IK com transformações e VFX de Ki:
 *   `goku_stick`, `vegeta_2d`
 */

window.ANIM_LIB = window.ANIM_LIB || {
  cenarios: {},
  personagens: {},
  objetos: {},
  climas: {}
};

(function () {
  const OUTLINE = '#0b0d12';
  const imgCache = {};

  function getExpansionImage(key) {
    const customSrc = (window.CENARIOS_EXPANSAO_ASSETS && window.CENARIOS_EXPANSAO_ASSETS[key]) || ('cenarios/' + key + '.jpg');
    if (imgCache[key] && imgCache[key].src === customSrc) return imgCache[key];
    const img = new Image();
    const entry = { src: customSrc, img, ready: false, error: false };
    img.onload = () => { entry.ready = true; };
    img.onerror = () => { entry.error = true; };
    img.src = customSrc;
    imgCache[key] = entry;
    return entry;
  }

  function drawCoverParallax(ctx, img, w, h, t, driftAmp = 0.008) {
    const margin = 1.04;
    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight) * margin;
    const dw = img.naturalWidth * scale;
    const dh = img.naturalHeight * scale;
    const dx = Math.sin(t * 0.32) * (w * driftAmp);
    const dy = Math.cos(t * 0.41) * (h * (driftAmp * 0.45));
    ctx.drawImage(img, (w - dw) * 0.5 + dx, (h - dh) * 0.5 + dy, dw, dh);
    return { x: (w - dw) * 0.5 + dx, y: (h - dh) * 0.5 + dy, w: dw, h: dh };
  }

  function drawFallbackBackdrop(ctx, w, h, c1, c2) {
    const g = ctx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, c1);
    g.addColorStop(1, c2);
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, w, h);
  }

  // ============================================================================
  // 1. CAMADAS ATMOSFÉRICAS VIVAS PARA OS 8 CENÁRIOS
  // ============================================================================

  function drawFloatingEmbers(ctx, w, h, t, count = 26) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < count; i++) {
      const seed = i * 97.31;
      const life = ((t * (0.14 + (i % 5) * 0.03) + (seed % 1)) % 1);
      const x = ((seed * 13.7) % 1) * w + Math.sin(t * 1.4 + i) * 28;
      const y = h * (1.02 - life * 0.85);
      const alpha = Math.sin(life * Math.PI) * 0.85;
      const r = 1.8 + (i % 3) * 1.4;
      ctx.fillStyle = `rgba(255, ${140 + (i % 4) * 25}, 50, ${alpha.toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawSunsetBirds(ctx, w, h, t) {
    ctx.save();
    ctx.strokeStyle = 'rgba(42, 22, 18, 0.72)';
    ctx.lineWidth = 2;
    for (let i = 0; i < 6; i++) {
      const bx = ((w * 0.1 + t * (22 + i * 4) + i * 110) % (w * 1.15)) - w * 0.08;
      const by = h * (0.18 + (i % 3) * 0.06) + Math.sin(t * 2 + i) * 8;
      const flap = Math.sin(t * 7 + i * 1.7) * 5;
      ctx.beginPath();
      ctx.moveTo(bx - 8, by + flap);
      ctx.quadraticCurveTo(bx - 3, by - 4, bx, by);
      ctx.quadraticCurveTo(bx + 3, by - 4, bx + 8, by + flap);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawWaterfallMist(ctx, w, h, t, spots) {
    ctx.save();
    spots.forEach(([sx, sy, sw, sh], idx) => {
      const x = sx * w;
      const y = sy * h;
      for (let i = 0; i < 4; i++) {
        const p = (t * 0.9 + i * 0.25 + idx * 0.17) % 1;
        ctx.fillStyle = `rgba(255, 240, 220, ${(0.22 * (1 - p)).toFixed(3)})`;
        ctx.fillRect(x - sw * w * 0.3 + Math.sin(p * 6 + i) * 3, y + p * sh * h, sw * w * 0.6, sh * h * 0.18);
      }
      const glow = ctx.createRadialGradient(x, y + sh * h, 4, x, y + sh * h, sw * w * 1.8);
      glow.addColorStop(0, 'rgba(255, 228, 200, 0.25)');
      glow.addColorStop(1, 'rgba(255, 228, 200, 0)');
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(x, y + sh * h, sw * w * 1.8, 0, Math.PI * 2);
      ctx.fill();
    });
    ctx.restore();
  }

  function drawBunkerLife(ctx, w, h, t, isHolo) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // Feixes de poeira nas luzes do teto
    const lampSpots = isHolo ? [[0.38, 0.12], [0.61, 0.22]] : [[0.38, 0.18], [0.61, 0.08]];
    lampSpots.forEach(([lx, ly], idx) => {
      const pulse = 0.85 + Math.sin(t * 3.1 + idx * 2) * 0.15;
      const g = ctx.createRadialGradient(lx * w, ly * h, 4, lx * w, (ly + 0.25) * h, w * 0.16);
      g.addColorStop(0, `rgba(255, 242, 195, ${(0.18 * pulse).toFixed(3)})`);
      g.addColorStop(1, 'rgba(255, 242, 195, 0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(lx * w, (ly + 0.12) * h, w * 0.16, 0, Math.PI * 2);
      ctx.fill();
    });

    // Poeira flutuando nos feixes
    for (let i = 0; i < 22; i++) {
      const px = w * (0.28 + ((i * 37.1) % 44) / 100) + Math.sin(t * 0.7 + i) * 14;
      const py = h * (0.14 + ((i * 53.7 + t * 4) % 42) / 100);
      const a = 0.22 + 0.25 * Math.sin(t * 2.1 + i);
      ctx.fillStyle = `rgba(255, 245, 210, ${Math.max(0, a).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(px, py, 1.3 + (i % 2) * 0.9, 0, Math.PI * 2);
      ctx.fill();
    }

    // Varredura de radar nos monitores verdes
    const radars = isHolo
      ? [[0.26, 0.42, 0.024], [0.72, 0.40, 0.025]]
      : [[0.075, 0.34, 0.025], [0.25, 0.35, 0.025], [0.71, 0.34, 0.024]];
    radars.forEach(([rx, ry, rr], idx) => {
      const cx = rx * w;
      const cy = ry * h;
      const r = rr * w;
      const ang = t * (1.8 + idx * 0.35) + idx;
      ctx.strokeStyle = 'rgba(74, 222, 128, 0.55)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(ang) * r, cy + Math.sin(ang) * r);
      ctx.stroke();
    });

    // Pulso de sonar no mapa tático central
    const mapX = w * 0.50;
    const mapY = h * 0.72;
    const ringP = (t * 0.55) % 1;
    ctx.strokeStyle = isHolo
      ? `rgba(56, 255, 210, ${(0.55 * (1 - ringP)).toFixed(3)})`
      : `rgba(250, 204, 21, ${(0.42 * (1 - ringP)).toFixed(3)})`;
    ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.ellipse(mapX, mapY, ringP * w * 0.14, ringP * h * 0.055, 0, 0, Math.PI * 2);
    ctx.stroke();

    // LEDs piscando nos painéis laterais
    const leds = [
      [0.16, 0.31], [0.18, 0.44], [0.21, 0.38], [0.63, 0.39], [0.66, 0.45], [0.85, 0.35], [0.88, 0.48]
    ];
    leds.forEach(([lx, ly], idx) => {
      const on = Math.sin(t * (4 + (idx % 3) * 2.5) + idx * 1.9) > 0.25;
      if (!on) return;
      ctx.fillStyle = idx % 2 === 0 ? 'rgba(248, 113, 113, 0.78)' : 'rgba(74, 222, 128, 0.78)';
      ctx.beginPath();
      ctx.arc(lx * w, ly * h, 2.8, 0, Math.PI * 2);
      ctx.fill();
    });

    ctx.restore();
  }

  function drawSnowAndCabinLife(ctx, w, h, t) {
    ctx.save();
    // Fumaça subindo da chaminé
    for (let i = 0; i < 8; i++) {
      const p = (t * 0.28 + i / 8) % 1;
      const sx = w * 0.545 + p * w * 0.08 + Math.sin(p * 6 + i) * 10;
      const sy = h * 0.43 - p * h * 0.24;
      const r = 10 + p * 34;
      ctx.fillStyle = `rgba(215, 225, 240, ${(0.22 * (1 - p)).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Brilho quente da janela tremulando (lareira interna)
    ctx.globalCompositeOperation = 'lighter';
    const flicker = 0.84 + Math.sin(t * 9.5) * 0.1 + Math.cos(t * 15) * 0.06;
    const wg = ctx.createRadialGradient(w * 0.52, h * 0.62, 4, w * 0.52, h * 0.62, w * 0.09);
    wg.addColorStop(0, `rgba(255, 200, 95, ${(0.36 * flicker).toFixed(3)})`);
    wg.addColorStop(1, 'rgba(255, 180, 60, 0)');
    ctx.fillStyle = wg;
    ctx.beginPath();
    ctx.arc(w * 0.52, h * 0.62, w * 0.09, 0, Math.PI * 2);
    ctx.fill();
    ctx.globalCompositeOperation = 'source-over';

    // Neve em 2 camadas de profundidade
    for (let i = 0; i < 65; i++) {
      const far = i < 38;
      const speed = far ? 0.10 : 0.22;
      const p = (t * speed + (i * 0.137) % 1) % 1;
      const x = (((i * 73.1) % 100) / 100) * w + Math.sin(t * (far ? 1.2 : 2.1) + i) * (far ? 14 : 32) - p * w * 0.08;
      const y = p * h;
      const r = far ? 1.5 + (i % 2) : 3.2 + (i % 3) * 1.1;
      ctx.fillStyle = `rgba(241, 245, 255, ${far ? 0.55 : 0.85})`;
      ctx.beginPath();
      ctx.arc((x + w) % w, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawHospitalLife(ctx, w, h, t, withSparks) {
    ctx.save();
    // Pisca-pisca irregular de lâmpada fluorescente
    const flick = Math.sin(t * 23) * Math.sin(t * 7.3) > 0.55 ? 0.25 : 0.92;
    const lx = w * (withSparks ? 0.57 : 0.50);
    const ly = h * (withSparks ? 0.29 : 0.27);

    // Escurecimento dramático quando a lâmpada falha
    if (flick < 0.5) {
      ctx.fillStyle = 'rgba(4, 10, 10, 0.34)';
      ctx.fillRect(0, 0, w, h);
    }

    ctx.globalCompositeOperation = 'lighter';
    const cone = ctx.createRadialGradient(lx, ly, 8, lx, ly + h * 0.25, w * 0.28);
    cone.addColorStop(0, `rgba(220, 255, 240, ${(0.28 * flick).toFixed(3)})`);
    cone.addColorStop(1, 'rgba(180, 230, 210, 0)');
    ctx.fillStyle = cone;
    ctx.beginPath();
    ctx.arc(lx, ly + h * 0.1, w * 0.28, 0, Math.PI * 2);
    ctx.fill();

    // Faíscas elétricas caindo da luminária
    if (withSparks && flick < 0.5) {
      for (let i = 0; i < 8; i++) {
        const sp = ((t * 3.5 + i * 0.13) % 1);
        const sx = lx + Math.sin(i * 4.2) * 35 * sp;
        const sy = ly + sp * h * 0.22;
        ctx.strokeStyle = `rgba(255, 224, 130, ${(1 - sp).toFixed(2)})`;
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx + Math.sin(i * 4.2) * 5, sy + 9);
        ctx.stroke();
      }
    }

    // Poeira no ar sombrio
    for (let i = 0; i < 18; i++) {
      const px = ((i * 61.3) % 100) / 100 * w + Math.sin(t * 0.8 + i) * 16;
      const py = ((i * 39.7) % 100) / 100 * h + Math.cos(t * 0.6 + i) * 10;
      ctx.fillStyle = 'rgba(200, 225, 215, 0.18)';
      ctx.beginPath();
      ctx.arc(px, py, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  function drawDetectiveLife(ctx, w, h, t, isNeon) {
    ctx.save();

    // Chuva escorrendo na área da janela (lado esquerdo)
    ctx.save();
    ctx.beginPath();
    ctx.rect(w * 0.06, h * 0.10, w * 0.29, h * 0.50);
    ctx.clip();
    ctx.strokeStyle = 'rgba(186, 220, 255, 0.34)';
    ctx.lineWidth = 1.5;
    for (let i = 0; i < 36; i++) {
      const rx = w * (0.06 + ((i * 19.3) % 29) / 100);
      const ry = h * (0.10 + ((t * (0.65 + (i % 4) * 0.18) + (i * 0.23)) % 0.52));
      ctx.beginPath();
      ctx.moveTo(rx, ry);
      ctx.lineTo(rx - 4, ry + 18);
      ctx.stroke();
    }
    ctx.restore();

    // Fumaça viva subindo do cigarro no cinzeiro
    const cigX = w * (isNeon ? 0.77 : 0.635);
    const cigY = h * (isNeon ? 0.83 : 0.69);
    for (let i = 0; i < 12; i++) {
      const p = (t * 0.32 + i / 12) % 1;
      const sx = cigX + Math.sin(p * 8 + t * 1.8) * (10 + p * 26) - p * 18;
      const sy = cigY - p * h * 0.42;
      const r = 6 + p * 28;
      ctx.fillStyle = `rgba(210, 225, 240, ${(0.16 * Math.sin(p * Math.PI)).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(sx, sy, r, 0, Math.PI * 2);
      ctx.fill();
    }

    // Brilho quente pulsante do abajur verde
    ctx.globalCompositeOperation = 'lighter';
    const lx = w * (isNeon ? 0.37 : 0.37);
    const ly = h * (isNeon ? 0.47 : 0.50);
    const lg = ctx.createRadialGradient(lx, ly, 6, lx, ly + 30, w * 0.15);
    const lp = 0.88 + Math.sin(t * 2.4) * 0.12;
    lg.addColorStop(0, `rgba(110, 255, 150, ${(0.22 * lp).toFixed(3)})`);
    lg.addColorStop(1, 'rgba(70, 200, 110, 0)');
    ctx.fillStyle = lg;
    ctx.beginPath();
    ctx.arc(lx, ly + 20, w * 0.15, 0, Math.PI * 2);
    ctx.fill();

    // Neon piscando na janela (versão neon)
    if (isNeon) {
      const neonOn = Math.sin(t * 11) > -0.75 ? 1 : 0.35;
      const ng = ctx.createRadialGradient(w * 0.17, h * 0.34, 4, w * 0.17, h * 0.34, w * 0.14);
      ng.addColorStop(0, `rgba(255, 70, 90, ${(0.22 * neonOn).toFixed(3)})`);
      ng.addColorStop(1, 'rgba(255, 70, 90, 0)');
      ctx.fillStyle = ng;
      ctx.beginPath();
      ctx.arc(w * 0.17, h * 0.34, w * 0.14, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // Oclusão de primeiro plano: desenha a borda inferior da escrivaninha/mesa na frente das pernas
  // quando o personagem está sentado na âncora atrás da mesa!
  function drawForegroundClip(ctx, imgEntry, w, h, t, clipRect) {
    if (!imgEntry || !imgEntry.ready || !imgEntry.img.naturalWidth) return;
    ctx.save();
    ctx.beginPath();
    ctx.rect(clipRect.x * w, clipRect.y * h, clipRect.w * w, clipRect.h * h);
    ctx.clip();
    drawCoverParallax(ctx, imgEntry.img, w, h, t, 0.008);
    ctx.restore();
  }

  // ============================================================================
  // 2. REGISTRO DOS 8 CENÁRIOS + ÂNCORAS INTELIGENTES
  // ============================================================================
  const ANCHOR_MAPS = {
    ruinas_penhasco: {
      ponte: { x: 0.36, y: 0.77, scale: 0.92, flipX: false, acao: 'andando' },
      escadaria: { x: 0.62, y: 0.68, scale: 0.78, flipX: true, acao: 'parado' },
      arco_topo: { x: 0.56, y: 0.49, scale: 0.54, flipX: false, acao: 'meditando' },
      penhasco_esq: { x: 0.24, y: 0.84, scale: 1.04, flipX: false, acao: 'super_saiyan' }
    },
    bunker_comando: {
      cadeira_esquerda: { x: 0.16, y: 0.78, scale: 0.86, flipX: false, acao: 'sentado_mesa' },
      cadeira_fundo_esq: { x: 0.28, y: 0.68, scale: 0.70, flipX: false, acao: 'sentado_mesa', layer: 'behind_table' },
      cadeira_fundo_dir: { x: 0.72, y: 0.72, scale: 0.74, flipX: true, acao: 'sentado_mesa', layer: 'behind_table' },
      cadeira_direita: { x: 0.92, y: 0.86, scale: 0.94, flipX: true, acao: 'sentado_mesa' },
      mesa_mapa: { x: 0.52, y: 0.82, scale: 0.92, flipX: false, acao: 'analisando_mapa', layer: 'behind_table' }
    },
    bunker_comando_holo: {
      mesa_mapa: { x: 0.48, y: 0.80, scale: 0.90, flipX: false, acao: 'analisando_mapa', layer: 'behind_table' },
      console_esq: { x: 0.20, y: 0.76, scale: 0.82, flipX: true, acao: 'sentado_mesa' },
      console_dir: { x: 0.80, y: 0.78, scale: 0.84, flipX: false, acao: 'sentado_mesa' },
      centro_fundo: { x: 0.49, y: 0.65, scale: 0.66, flipX: false, acao: 'bracos_cruzados', layer: 'behind_table' }
    },
    cabana_neve: {
      entrada_cabana: { x: 0.56, y: 0.70, scale: 0.52, flipX: false, acao: 'parado' },
      trilha_neve: { x: 0.46, y: 0.86, scale: 0.95, flipX: false, acao: 'andando' },
      esquerda_neve: { x: 0.26, y: 0.84, scale: 0.92, flipX: false, acao: 'andando' },
      direita_neve: { x: 0.74, y: 0.84, scale: 0.92, flipX: true, acao: 'andando' }
    },
    hospital_corredor: {
      corredor_fundo: { x: 0.50, y: 0.64, scale: 0.46, flipX: false, acao: 'andando' },
      maca_centro: { x: 0.46, y: 0.76, scale: 0.76, flipX: false, acao: 'sorrateiro' },
      corredor_frente: { x: 0.52, y: 0.92, scale: 1.12, flipX: false, acao: 'andando' },
      porta_esquerda: { x: 0.27, y: 0.82, scale: 0.96, flipX: false, acao: 'espiando' },
      porta_direita: { x: 0.73, y: 0.82, scale: 0.96, flipX: true, acao: 'espiando' }
    },
    hospital_decadente: {
      corredor_fundo: { x: 0.50, y: 0.64, scale: 0.46, flipX: false, acao: 'andando' },
      corredor_frente: { x: 0.50, y: 0.92, scale: 1.12, flipX: false, acao: 'andando' },
      porta_esquerda: { x: 0.30, y: 0.82, scale: 0.94, flipX: false, acao: 'espiando' },
      porta_direita: { x: 0.70, y: 0.82, scale: 0.94, flipX: true, acao: 'espiando' }
    },
    escritorio_detetive: {
      cadeira_mesa: { x: 0.53, y: 0.76, scale: 0.94, flipX: false, acao: 'sentado_mesa', layer: 'behind_desk' },
      cadeira_visita: { x: 0.90, y: 0.78, scale: 0.92, flipX: true, acao: 'sentado_mesa', layer: 'behind_desk' },
      cadeira_frente: { x: 0.16, y: 0.94, scale: 1.12, flipX: false, acao: 'sentado' },
      janela: { x: 0.25, y: 0.74, scale: 0.86, flipX: true, acao: 'escorado', layer: 'behind_desk' },
      porta: { x: 0.68, y: 0.72, scale: 0.80, flipX: true, acao: 'parado', layer: 'behind_desk' }
    },
    escritorio_detetive_neon: {
      cadeira_frente: { x: 0.22, y: 0.94, scale: 1.12, flipX: false, acao: 'sentado' },
      mesa_centro: { x: 0.48, y: 0.76, scale: 0.92, flipX: false, acao: 'sentado_mesa', layer: 'behind_desk' },
      porta: { x: 0.73, y: 0.72, scale: 0.80, flipX: true, acao: 'parado', layer: 'behind_desk' },
      janela: { x: 0.24, y: 0.74, scale: 0.84, flipX: true, acao: 'escorado', layer: 'behind_desk' }
    }
  };

  if (window.ANIM_ANCHORS && window.ANIM_ANCHORS.register) {
    Object.keys(ANCHOR_MAPS).forEach((cid) => window.ANIM_ANCHORS.register(cid, ANCHOR_MAPS[cid]));
  }

  Object.assign(window.ANIM_LIB.cenarios, {
    ruinas_penhasco: {
      nome: 'Ruínas Antigas no Penhasco (Vivo)',
      render(ctx, w, h, t) {
        const img = getExpansionImage('ruinas_penhasco');
        if (img.ready && img.img.naturalWidth > 0) drawCoverParallax(ctx, img.img, w, h, t, 0.008);
        else drawFallbackBackdrop(ctx, w, h, '#5b2a29', '#1e161d');
        drawWaterfallMist(ctx, w, h, t, [[0.38, 0.56, 0.035, 0.16], [0.74, 0.72, 0.055, 0.22]]);
        drawSunsetBirds(ctx, w, h, t);
        drawFloatingEmbers(ctx, w, h, t, 28);
      }
    },
    bunker_comando: {
      nome: 'Bunker de Comando — Radares e Cadeiras (Vivo)',
      render(ctx, w, h, t) {
        const img = getExpansionImage('bunker_comando');
        if (img.ready && img.img.naturalWidth > 0) drawCoverParallax(ctx, img.img, w, h, t, 0.005);
        else drawFallbackBackdrop(ctx, w, h, '#1b2625', '#0d1414');
        drawBunkerLife(ctx, w, h, t, false);
      },
      renderForeground(ctx, w, h, t, activeLayers) {
        if (activeLayers && activeLayers.has('behind_table')) {
          drawForegroundClip(ctx, getExpansionImage('bunker_comando'), w, h, t, { x: 0.24, y: 0.63, w: 0.55, h: 0.37 });
        }
      }
    },
    bunker_comando_holo: {
      nome: 'Bunker de Comando — Mapa Holográfico (Vivo)',
      render(ctx, w, h, t) {
        const img = getExpansionImage('bunker_comando_holo');
        if (img.ready && img.img.naturalWidth > 0) drawCoverParallax(ctx, img.img, w, h, t, 0.005);
        else drawFallbackBackdrop(ctx, w, h, '#132224', '#081012');
        drawBunkerLife(ctx, w, h, t, true);
      },
      renderForeground(ctx, w, h, t, activeLayers) {
        if (activeLayers && activeLayers.has('behind_table')) {
          drawForegroundClip(ctx, getExpansionImage('bunker_comando_holo'), w, h, t, { x: 0.25, y: 0.65, w: 0.58, h: 0.35 });
        }
      }
    },
    cabana_neve: {
      nome: 'Cabana na Neve à Noite (Vivo)',
      render(ctx, w, h, t) {
        const img = getExpansionImage('cabana_neve');
        if (img.ready && img.img.naturalWidth > 0) drawCoverParallax(ctx, img.img, w, h, t, 0.006);
        else drawFallbackBackdrop(ctx, w, h, '#283149', '#b8c6db');
        drawSnowAndCabinLife(ctx, w, h, t);
      }
    },
    hospital_corredor: {
      nome: 'Corredor de Hospital Abandonado — Faíscas (Vivo)',
      render(ctx, w, h, t) {
        const img = getExpansionImage('hospital_corredor');
        if (img.ready && img.img.naturalWidth > 0) drawCoverParallax(ctx, img.img, w, h, t, 0.006);
        else drawFallbackBackdrop(ctx, w, h, '#1b2621', '#090e0c');
        drawHospitalLife(ctx, w, h, t, true);
      }
    },
    hospital_decadente: {
      nome: 'Corredor de Hospital Decadente (Vivo)',
      render(ctx, w, h, t) {
        const img = getExpansionImage('hospital_decadente');
        if (img.ready && img.img.naturalWidth > 0) drawCoverParallax(ctx, img.img, w, h, t, 0.006);
        else drawFallbackBackdrop(ctx, w, h, '#192420', '#080c0b');
        drawHospitalLife(ctx, w, h, t, false);
      }
    },
    escritorio_detetive: {
      nome: 'Escritório de Detetive Noir — Mesa e Chuva (Vivo)',
      render(ctx, w, h, t) {
        const img = getExpansionImage('escritorio_detetive');
        if (img.ready && img.img.naturalWidth > 0) drawCoverParallax(ctx, img.img, w, h, t, 0.004);
        else drawFallbackBackdrop(ctx, w, h, '#1b2630', '#120d0a');
        drawDetectiveLife(ctx, w, h, t, false);
      },
      renderForeground(ctx, w, h, t, activeLayers) {
        if (activeLayers && activeLayers.has('behind_desk')) {
          drawForegroundClip(ctx, getExpansionImage('escritorio_detetive'), w, h, t, { x: 0.08, y: 0.62, w: 0.92, h: 0.38 });
          drawDetectiveLife(ctx, w, h, t, false);
        }
      }
    },
    escritorio_detetive_neon: {
      nome: 'Escritório de Detetive — Neon e Chuva (Vivo)',
      render(ctx, w, h, t) {
        const img = getExpansionImage('escritorio_detetive_neon');
        if (img.ready && img.img.naturalWidth > 0) drawCoverParallax(ctx, img.img, w, h, t, 0.004);
        else drawFallbackBackdrop(ctx, w, h, '#1a2030', '#0e0b10');
        drawDetectiveLife(ctx, w, h, t, true);
      },
      renderForeground(ctx, w, h, t, activeLayers) {
        if (activeLayers && activeLayers.has('behind_desk')) {
          drawForegroundClip(ctx, getExpansionImage('escritorio_detetive_neon'), w, h, t, { x: 0.10, y: 0.62, w: 0.90, h: 0.38 });
          drawDetectiveLife(ctx, w, h, t, true);
        }
      }
    }
  });

  // ============================================================================
  // 3. HELPERS DE DESENHO E VFX DE KI (GOKU STICKMAN & VEGETA 2D — 2-BONE IK)
  // ============================================================================
  function drawLimb(ctx, x1, y1, x2, y2, width, color) {
    ctx.save();
    ctx.lineCap = 'round';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = width + 5;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();

    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    ctx.lineTo(x2, y2);
    ctx.stroke();
    ctx.restore();
  }

  function drawAura(ctx, t, colorOuter, colorInner, withLightning) {
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';
    for (let i = 0; i < 3; i++) {
      const pulse = 1 + Math.sin(t * 22 + i * 2) * 0.08;
      const g = ctx.createRadialGradient(0, -135, 16, 0, -135, (112 + i * 18) * pulse);
      g.addColorStop(0, colorInner);
      g.addColorStop(0.55, colorOuter);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.ellipse(0, -135, 88 * pulse, 148 * pulse, 0, 0, Math.PI * 2);
      ctx.fill();
    }
    // Chamas verticais da aura
    ctx.strokeStyle = colorOuter;
    ctx.lineWidth = 4;
    for (let i = -3; i <= 3; i++) {
      const fx = i * 18 + Math.sin(t * 18 + i) * 5;
      const fh = 110 + ((i * 29 + Math.floor(t * 24)) % 65);
      ctx.beginPath();
      ctx.moveTo(fx, -12);
      ctx.quadraticCurveTo(fx + Math.sin(t * 28 + i) * 14, -fh * 0.6, fx * 0.7, -fh - 90);
      ctx.stroke();
    }
    // Raios elétricos SSJ
    if (withLightning) {
      ctx.strokeStyle = 'rgba(180, 240, 255, 0.92)';
      ctx.lineWidth = 2.4;
      for (let b = 0; b < 3; b++) {
        if (Math.sin(t * 32 + b * 4.1) < 0.1) continue;
        const bx = (b - 1) * 46;
        const by = -60 - b * 45;
        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx + 14, by - 22);
        ctx.lineTo(bx - 8, by - 42);
        ctx.lineTo(bx + 18, by - 66);
        ctx.stroke();
      }
    }
    ctx.restore();
  }

  function drawKiBeam(ctx, x, y, t, power, colorOuter, colorCore) {
    const len = 520 * Math.max(0.25, power);
    const thick = (24 + Math.sin(t * 55) * 4) * Math.max(0.4, power);
    ctx.save();
    ctx.globalCompositeOperation = 'lighter';

    // Esfera de origem nas mãos
    const orb = ctx.createRadialGradient(x, y, 4, x, y, thick * 1.9);
    orb.addColorStop(0, '#ffffff');
    orb.addColorStop(0.45, colorCore);
    orb.addColorStop(1, 'rgba(0,0,0,0)');
    ctx.fillStyle = orb;
    ctx.beginPath();
    ctx.arc(x, y, thick * 1.9, 0, Math.PI * 2);
    ctx.fill();

    // Feixe externo
    ctx.fillStyle = colorOuter;
    ctx.beginPath();
    ctx.roundRect(x, y - thick, len, thick * 2, thick);
    ctx.fill();

    // Núcleo branco incandescente
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.roundRect(x, y - thick * 0.48, len * 0.96, thick * 0.96, thick * 0.5);
    ctx.fill();

    // Anéis de choque ao longo do feixe
    ctx.strokeStyle = colorCore;
    ctx.lineWidth = 3;
    for (let i = 0; i < 4; i++) {
      const rp = ((t * 4.2 + i * 0.25) % 1);
      ctx.beginPath();
      ctx.ellipse(x + rp * len * 0.85, y, 10, thick * 1.25, 0, 0, Math.PI * 2);
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawAnimeFace(ctx, expr, isVegeta, scouterOn) {
    ctx.save();
    // Olhos
    if (expr === 'olhos_fechados') {
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-12, -2); ctx.quadraticCurveTo(-7, 3, -2, -2);
      ctx.moveTo(4, -2); ctx.quadraticCurveTo(9, 3, 14, -2);
      ctx.stroke();
    } else if (expr === 'feliz') {
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 3.2;
      ctx.beginPath();
      ctx.moveTo(-12, 0); ctx.quadraticCurveTo(-7, -7, -2, 0);
      ctx.moveTo(4, 0); ctx.quadraticCurveTo(9, -7, 14, 0);
      ctx.stroke();
    } else {
      ctx.fillStyle = OUTLINE;
      ctx.beginPath();
      ctx.arc(-7, -2, 3.6, 0, Math.PI * 2);
      ctx.arc(9, -2, 3.6, 0, Math.PI * 2);
      ctx.fill();
      // Sobrancelhas agressivas / sérias
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 3.2;
      const angry = expr === 'gritando' || expr === 'raiva' || expr === 'serio' || isVegeta;
      ctx.beginPath();
      ctx.moveTo(-14, angry ? -10 : -8);
      ctx.lineTo(-2, angry ? -5 : -8);
      ctx.moveTo(16, angry ? -10 : -8);
      ctx.lineTo(4, angry ? -5 : -8);
      ctx.stroke();
    }

    // Boca
    ctx.strokeStyle = OUTLINE;
    ctx.fillStyle = '#991b1b';
    ctx.lineWidth = 2.8;
    if (expr === 'gritando') {
      ctx.beginPath();
      ctx.roundRect(-7, 6, 16, 11, 4);
      ctx.fill();
      ctx.stroke();
    } else if (expr === 'feliz' || expr === 'confiante') {
      ctx.beginPath();
      ctx.arc(2, 6, 7, 0.1 * Math.PI, 0.9 * Math.PI);
      ctx.stroke();
    } else {
      ctx.beginPath();
      ctx.moveTo(-4, 11);
      ctx.lineTo(8, 10);
      ctx.stroke();
    }

    // Scouter rosa do Vegeta
    if (isVegeta && scouterOn) {
      ctx.fillStyle = 'rgba(236, 72, 153, 0.58)';
      ctx.strokeStyle = '#9d174d';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.roundRect(1, -10, 19, 13, 3);
      ctx.fill();
      ctx.stroke();
      ctx.fillStyle = '#e5e7eb';
      ctx.fillRect(19, -8, 5, 10);
    }
    ctx.restore();
  }

  function drawGokuHair(ctx, isSSJ, isSSJ3, swing) {
    ctx.save();
    ctx.fillStyle = isSSJ ? '#facc15' : '#111827';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.4;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-24, -10);
    // Mechas esquerda (icônicas)
    ctx.lineTo(-48 + swing * 12, -16);
    ctx.lineTo(-28, -22);
    ctx.lineTo(-46 + swing * 14, -38);
    ctx.lineTo(-20, -32);
    // Topo espetado
    ctx.lineTo(-14 + swing * 10, -56);
    ctx.lineTo(0, -38);
    ctx.lineTo(14 + swing * 10, -58);
    ctx.lineTo(16, -34);
    // Mechas direita
    ctx.lineTo(42 + swing * 12, -40);
    ctx.lineTo(24, -22);
    ctx.lineTo(40 + swing * 10, -14);
    ctx.lineTo(22, -10);
    // Franja sobre a testa
    ctx.lineTo(12, -20);
    ctx.lineTo(4, -12);
    ctx.lineTo(-6, -20);
    ctx.lineTo(-14, -12);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    if (isSSJ3) {
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.moveTo(-22, -12);
      ctx.lineTo(-44 + swing * 22, 42);
      ctx.lineTo(-24, 34);
      ctx.lineTo(-32 + swing * 25, 68);
      ctx.lineTo(-8, 42);
      ctx.lineTo(-14, -8);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }
    ctx.restore();
  }

  function drawVegetaHair(ctx, isSSJ, swing) {
    ctx.save();
    ctx.fillStyle = isSSJ ? '#facc15' : '#111827';
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 3.4;
    ctx.lineJoin = 'round';
    ctx.beginPath();
    ctx.moveTo(-24, -6);
    ctx.lineTo(-32 + swing * 8, -28);
    ctx.lineTo(-24, -46);
    ctx.lineTo(-14 + swing * 10, -64);
    ctx.lineTo(-4, -52);
    ctx.lineTo(4 + swing * 12, -72);
    ctx.lineTo(12, -52);
    ctx.lineTo(22 + swing * 10, -62);
    ctx.lineTo(28, -36);
    ctx.lineTo(24, -8);
    // Entrada em V na testa (Widow's peak)
    ctx.lineTo(14, -18);
    ctx.lineTo(2, -8);
    ctx.lineTo(-10, -18);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    ctx.restore();
  }

  function renderDragonBallChar(ctx, p, isVegeta) {
    const skel = window.ANIM_SKELETON;
    if (!skel) return;
    const t = p.t || 0;
    const pose = skel.resolveCharacterPose(p, t, {
      duracao: p.duracao,
      moveVel: p.moveVel || 0
    });

    const isSSJ = pose.prop === 'ssj_aura' || p.forma === 'ssj' || p.forma === 'ssj3';
    const isSSJ3 = !isVegeta && p.forma === 'ssj3';
    const isKaioken = pose.prop === 'kaioken_aura' || p.forma === 'kaioken';

    ctx.save();
    ctx.translate(p.x || 0, p.y || 0);
    const sc = p.scale || 1;
    ctx.scale((p.flipX ? -1 : 1) * sc * (pose.squashX || 1), sc * (pose.squashY || 1));

    // Auras de fundo
    if (isSSJ) drawAura(ctx, t, 'rgba(250, 204, 21, 0.55)', 'rgba(254, 249, 195, 0.85)', true);
    else if (isKaioken) drawAura(ctx, t, 'rgba(239, 68, 68, 0.58)', 'rgba(254, 202, 202, 0.85)', false);
    else if (pose.prop === 'meditate_aura') drawAura(ctx, t, 'rgba(56, 189, 248, 0.30)', 'rgba(224, 242, 254, 0.55)', false);

    // Linhas de velocidade no voo / teleporte
    if (pose.prop === 'flight_lines' || pose.prop === 'teleport_blur') {
      ctx.save();
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.55)';
      ctx.lineWidth = 2.6;
      for (let i = 0; i < 6; i++) {
        const ly = -210 + i * 32;
        const lx = -110 - ((t * 280 + i * 37) % 60);
        ctx.beginPath();
        ctx.moveTo(lx, ly);
        ctx.lineTo(lx + 70, ly);
        ctx.stroke();
      }
      ctx.restore();
    }

    // Sombra no chão (some ou encolhe se estiver voando/meditando)
    const airFactor = clamp01(1 - Math.max(0, -(pose.hipY + 118)) / 90);
    ctx.fillStyle = `rgba(0, 0, 0, ${(0.28 * airFactor).toFixed(2)})`;
    ctx.beginPath();
    ctx.ellipse(pose.hipX, 2, 34 * airFactor, 9 * airFactor, 0, 0, Math.PI * 2);
    ctx.fill();

    // Cinemática Inversa 2-Bone IK
    const hipX = pose.hipX || 0;
    const hipY = pose.hipY || -116;
    const torsoLen = 76;
    const shX = hipX + Math.sin(pose.torsoLean || 0) * torsoLen;
    const shY = hipY - Math.cos(pose.torsoLean || 0) * torsoLen;
    const headX = shX + Math.sin(pose.torsoLean || 0) * 32 + (pose.headX || 0);
    const headY = shY - 34 + (pose.headY || 0);

    const legL = skel.solveIK2Bone(hipX - 10, hipY, pose.footL.x, pose.footL.y, 58, 58, 1);
    const legR = skel.solveIK2Bone(hipX + 10, hipY, pose.footR.x, pose.footR.y, 58, 58, 1);
    const armL = skel.solveIK2Bone(shX - 12, shY + 6, pose.handL.x, pose.handL.y, 44, 42, -1);
    const armR = skel.solveIK2Bone(shX + 12, shY + 6, pose.handR.x, pose.handR.y, 44, 42, -1);

    const suitColor = isVegeta ? '#1e3a8a' : '#f97316';
    const skinColor = isVegeta ? '#fde6d2' : '#ffffff';
    const bootColor = isVegeta ? '#f8fafc' : '#1e3a8a';
    const armColor = isVegeta ? '#1e3a8a' : '#1d4ed8';

    // Braço esquerdo (atrás)
    drawLimb(ctx, shX - 12, shY + 6, armL.x, armL.y, 12, armColor);
    drawLimb(ctx, armL.x, armL.y, pose.handL.x, pose.handL.y, 11, isVegeta ? '#f8fafc' : skinColor);

    // Pernas (2-Bone IK)
    drawLimb(ctx, hipX - 10, hipY, legL.x, legL.y, 15, suitColor);
    drawLimb(ctx, legL.x, legL.y, pose.footL.x, pose.footL.y, 13, bootColor);
    drawLimb(ctx, hipX + 10, hipY, legR.x, legR.y, 15, suitColor);
    drawLimb(ctx, legR.x, legR.y, pose.footR.x, pose.footR.y, 13, bootColor);

    // Tronco (Gi do Goku ou Armadura Saiyajin do Vegeta)
    ctx.save();
    ctx.translate(hipX, hipY);
    ctx.rotate(pose.torsoLean || 0);
    if (isVegeta) {
      // Armadura branca com listras douradas
      ctx.fillStyle = '#f8fafc';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.roundRect(-22, -torsoLen - 2, 44, torsoLen + 4, 10);
      ctx.fill();
      ctx.stroke();
      // Listras douradas da armadura
      ctx.fillStyle = '#eab308';
      ctx.fillRect(-20, -torsoLen + 8, 40, 12);
      ctx.fillRect(-19, -28, 38, 9);
      ctx.strokeRect(-20, -torsoLen + 8, 40, 12);
    } else {
      // Gi Laranja do Goku
      ctx.fillStyle = '#f97316';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 3.8;
      ctx.beginPath();
      ctx.roundRect(-21, -torsoLen - 2, 42, torsoLen + 6, 9);
      ctx.fill();
      ctx.stroke();
      // Camisa interna azul em V
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath();
      ctx.moveTo(-12, -torsoLen - 2);
      ctx.lineTo(12, -torsoLen - 2);
      ctx.lineTo(0, -torsoLen + 22);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      // Faixa azul na cintura + pontas balançando
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(-22, -10, 44, 11);
      ctx.strokeRect(-22, -10, 44, 11);
      const sw = (pose.coatSwing || 0) * 28;
      ctx.beginPath();
      ctx.moveTo(-6, 0); ctx.lineTo(-14 + sw, 26); ctx.lineTo(-4 + sw, 26); ctx.closePath();
      ctx.fill(); ctx.stroke();
    }
    ctx.restore();

    // Bastão Mágico (se ativo)
    if (pose.prop === 'power_pole') {
      ctx.save();
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 11;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(pose.handL.x - 45, pose.handL.y + 32);
      ctx.lineTo(pose.handR.x + 55, pose.handR.y - 38);
      ctx.stroke();
      ctx.strokeStyle = '#dc2626';
      ctx.lineWidth = 6.5;
      ctx.stroke();
      ctx.restore();
    }

    // Cabeça + Cabelo + Rosto
    ctx.save();
    ctx.translate(headX, headY);
    ctx.rotate(pose.headTilt || 0);
    ctx.fillStyle = skinColor;
    ctx.strokeStyle = OUTLINE;
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.arc(0, 0, 26, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // Sombreado cel-shaded suave
    ctx.fillStyle = 'rgba(148, 163, 184, 0.28)';
    ctx.beginPath();
    ctx.arc(-5, 6, 20, 0.2 * Math.PI, 0.95 * Math.PI);
    ctx.fill();

    drawAnimeFace(ctx, p.expressao || pose.expr, isVegeta, p.scouter !== false);
    if (isVegeta) drawVegetaHair(ctx, isSSJ, pose.hairSwing || 0);
    else drawGokuHair(ctx, isSSJ, isSSJ3, pose.hairSwing || 0);
    ctx.restore();

    // Braço direito (frente)
    drawLimb(ctx, shX + 12, shY + 6, armR.x, armR.y, 12, armColor);
    drawLimb(ctx, armR.x, armR.y, pose.handR.x, pose.handR.y, 11, isVegeta ? '#f8fafc' : skinColor);

    // VFX de Ki (Carregamento, Kamehameha, Galick Gun, Tigela de Ramen)
    const handMidX = (pose.handL.x + pose.handR.x) * 0.5;
    const handMidY = (pose.handL.y + pose.handR.y) * 0.5;
    if (pose.prop === 'ki_charge') {
      const r = 18 + (pose.propExtra || 0.5) * 20 + Math.sin(t * 45) * 4;
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      const g = ctx.createRadialGradient(handMidX, handMidY, 3, handMidX, handMidY, r * 1.6);
      g.addColorStop(0, '#ffffff');
      g.addColorStop(0.5, isVegeta ? 'rgba(192, 132, 252, 0.9)' : 'rgba(56, 189, 248, 0.9)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(handMidX, handMidY, r * 1.6, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (pose.prop === 'kamehameha_beam') {
      drawKiBeam(
        ctx, handMidX + 8, handMidY, t, pose.propExtra || 1,
        isVegeta ? 'rgba(250, 204, 21, 0.72)' : 'rgba(56, 189, 248, 0.72)',
        isVegeta ? 'rgba(254, 240, 138, 0.95)' : 'rgba(186, 230, 253, 0.95)'
      );
    } else if (pose.prop === 'galick_beam') {
      drawKiBeam(
        ctx, handMidX + 8, handMidY, t, pose.propExtra || 1,
        'rgba(168, 85, 247, 0.78)',
        'rgba(233, 213, 255, 0.95)'
      );
    } else if (pose.prop === 'noodle_bowl') {
      ctx.save();
      ctx.fillStyle = '#fef3c7';
      ctx.strokeStyle = OUTLINE;
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(pose.handL.x + 6, pose.handL.y + 4, 16, 0, Math.PI);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    ctx.restore();
  }

  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  Object.assign(window.ANIM_LIB.personagens, {
    goku_stick: {
      nome: 'Goku Stickman (2-Bone IK + SSJ/Kamehameha)',
      render(ctx, p) {
        renderDragonBallChar(ctx, p, false);
      }
    },
    vegeta_2d: {
      nome: 'Vegeta 2D (2-Bone IK + Scouter/Galick Gun)',
      render(ctx, p) {
        renderDragonBallChar(ctx, p, true);
      }
    }
  });
})();