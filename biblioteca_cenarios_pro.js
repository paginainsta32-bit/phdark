/**
 * BIBLIOTECA DE CENÁRIOS PRO (ESTILO ILUSTRAÇÃO VETORIAL RICA)
 * Sobrescreve e aprimora os cenários com múltiplas camadas de profundidade,
 * texturas procedurais, sombras projetadas e iluminação volumétrica.
 *
 * IMPORTANTE: Carregue este script POR ÚLTIMO no index.html!
 */

window.ANIM_LIB = window.ANIM_LIB || {
  cenarios: {},
  personagens: {},
  objetos: {},
  climas: {}
};

// Utilitário interno para desenhar nuvens ilustradas em camadas
function drawIllustratedClouds(ctx, w, h, t, colorMain, colorShadow, count = 4) {
  for (let i = 0; i < count; i++) {
    const speed = 10 + i * 4;
    const cx = (((i * 0.28 + 0.1) * w) + t * speed) % (w + 360) - 180;
    const cy = h * (0.12 + (i % 3) * 0.08);
    const scale = 0.85 + (i % 2) * 0.35;

    ctx.save();
    ctx.translate(cx, cy);
    ctx.scale(scale, scale);

    // Sombra inferior da nuvem
    ctx.fillStyle = colorShadow;
    ctx.beginPath();
    ctx.arc(-45, 12, 38, 0, Math.PI * 2);
    ctx.arc(0, 8, 48, 0, Math.PI * 2);
    ctx.arc(48, 12, 36, 0, Math.PI * 2);
    ctx.fill();

    // Corpo iluminado da nuvem
    ctx.fillStyle = colorMain;
    ctx.beginPath();
    ctx.arc(-45, 4, 38, 0, Math.PI * 2);
    ctx.arc(0, -2, 48, 0, Math.PI * 2);
    ctx.arc(48, 4, 36, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  }
}

Object.assign(window.ANIM_LIB.cenarios, {
  // ==========================================
  // 1. EGITO ANTIGO (Pirâmides com Blocos, Dunas em Camadas e Oásis)
  // ==========================================
  egito_piramides: {
    nome: "Egito Antigo PRO (Pirâmides, Dunas e Luz Volumétrica)",
    render(ctx, w, h, t) {
      // Céu degradê rico
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.8);
      sky.addColorStop(0, '#7c2d12');
      sky.addColorStop(0.35, '#d97706');
      sky.addColorStop(0.7, '#fbbf24');
      sky.addColorStop(1, '#fef3c7');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Halo solar + Disco do sol
      const sunX = w * 0.45;
      const sunY = h * 0.38;
      const sunGlow = ctx.createRadialGradient(sunX, sunY, 20, sunX, sunY, Math.min(w, h) * 0.45);
      sunGlow.addColorStop(0, 'rgba(255, 251, 235, 0.95)');
      sunGlow.addColorStop(0.3, 'rgba(253, 224, 71, 0.45)');
      sunGlow.addColorStop(1, 'rgba(253, 224, 71, 0)');
      ctx.fillStyle = sunGlow;
      ctx.fillRect(0, 0, w, h);

      drawIllustratedClouds(ctx, w, h, t, 'rgba(254, 243, 199, 0.45)', 'rgba(180, 83, 9, 0.2)', 3);

      const groundY = h * 0.78;

      // Dunas distantes (Camada atmosférica)
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.quadraticCurveTo(w * 0.2, groundY - h * 0.08, w * 0.45, groundY - h * 0.03);
      ctx.quadraticCurveTo(w * 0.75, groundY - h * 0.11, w, groundY - h * 0.04);
      ctx.lineTo(w, groundY);
      ctx.fill();

      // Função para desenhar pirâmide com blocos de pedra e duas faces
      const drawPyramid = (cx, baseY, size) => {
        const apexY = baseY - size;
        const leftX = cx - size * 1.15;
        const rightX = cx + size * 1.15;
        const ridgeX = cx + size * 0.18;

        // Face iluminada (esquerda)
        ctx.fillStyle = '#f59e0b';
        ctx.beginPath();
        ctx.moveTo(leftX, baseY);
        ctx.lineTo(cx, apexY);
        ctx.lineTo(ridgeX, baseY);
        ctx.closePath();
        ctx.fill();

        // Face sombreada (direita)
        ctx.fillStyle = '#92400e';
        ctx.beginPath();
        ctx.moveTo(cx, apexY);
        ctx.lineTo(rightX, baseY);
        ctx.lineTo(ridgeX, baseY);
        ctx.closePath();
        ctx.fill();

        // Linhas horizontais dos blocos de pedra
        ctx.strokeStyle = 'rgba(69, 26, 3, 0.25)';
        ctx.lineWidth = 2;
        const steps = 14;
        for (let i = 1; i < steps; i++) {
          const ratio = i / steps;
          const y = apexY + size * ratio;
          const lx = cx - (cx - leftX) * ratio;
          const rx = cx + (rightX - cx) * ratio;
          const mx = cx + (ridgeX - cx) * ratio;

          ctx.beginPath();
          ctx.moveTo(lx, y);
          ctx.lineTo(mx, y);
          ctx.lineTo(rx, y + 3);
          ctx.stroke();
        }
      };

      // 3 Pirâmides em perspectiva (Gize)
      drawPyramid(w * 0.20, groundY, h * 0.18);
      drawPyramid(w * 0.78, groundY, h * 0.24);
      drawPyramid(w * 0.50, groundY + 4, h * 0.36);

      // Silhueta de palmeiras à esquerda
      const drawPalm = (px, py, s) => {
        ctx.save();
        ctx.translate(px, py);
        ctx.scale(s, s);
        ctx.strokeStyle = '#451a03';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(-15, -70, 5, -135);
        ctx.stroke();

        ctx.fillStyle = '#365314';
        for (let a = 0; a < 6; a++) {
          ctx.save();
          ctx.translate(5, -135);
          ctx.rotate((a - 2.5) * 0.55);
          ctx.beginPath();
          ctx.ellipse(32, 0, 34, 8, 0.2, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
        ctx.restore();
      };
      drawPalm(w * 0.08, groundY, 0.9);
      drawPalm(w * 0.13, groundY, 0.65);

      // Chão de areia em 2 planos (luz e sombra da duna)
      ctx.fillStyle = '#eab308';
      ctx.fillRect(0, groundY, w, h - groundY);

      ctx.fillStyle = '#ca8a04';
      ctx.beginPath();
      ctx.moveTo(0, groundY + 25);
      ctx.quadraticCurveTo(w * 0.35, groundY - 8, w * 0.7, groundY + 30);
      ctx.quadraticCurveTo(w * 0.88, groundY + 48, w, groundY + 18);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.fill();
    }
  },

  // ==========================================
  // 2. TRINCHEIRA DA PRIMEIRA GUERRA PRO
  // ==========================================
  trincheira_guerra: {
    nome: "Trincheira 1ª Guerra PRO (Sacos Texturizados, Madeira e Crateras)",
    render(ctx, w, h, t) {
      // Céu dramático de guerra com fumaça no horizonte
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.75);
      sky.addColorStop(0, '#1f2421');
      sky.addColorStop(0.5, '#495047');
      sky.addColorStop(0.85, '#8c8675');
      sky.addColorStop(1, '#5c5546');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Brilho de explosões distantes no horizonte
      const blastAlpha = 0.15 + Math.abs(Math.sin(t * 4.5)) * 0.25;
      const blast = ctx.createRadialGradient(w * 0.75, h * 0.55, 10, w * 0.75, h * 0.55, 280);
      blast.addColorStop(0, `rgba(251, 146, 60, ${blastAlpha})`);
      blast.addColorStop(1, 'rgba(251, 146, 60, 0)');
      ctx.fillStyle = blast;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;

      // Terra elevada atrás da trincheira
      ctx.fillStyle = '#3f3326';
      ctx.beginPath();
      ctx.moveTo(0, groundY - 140);
      ctx.lineTo(w * 0.3, groundY - 165);
      ctx.lineTo(w * 0.7, groundY - 145);
      ctx.lineTo(w, groundY - 170);
      ctx.lineTo(w, groundY);
      ctx.lineTo(0, groundY);
      ctx.fill();

      // Estacas de madeira e arame farpado
      ctx.strokeStyle = '#1c1917';
      ctx.lineWidth = 6;
      for (let px = 40; px < w; px += 140) {
        ctx.beginPath();
        ctx.moveTo(px, groundY - 130);
        ctx.lineTo(px - 8, groundY - 195);
        ctx.stroke();
      }
      // Espirais de arame farpado
      ctx.strokeStyle = '#27272a';
      ctx.lineWidth = 2.5;
      for (let bx = 20; bx < w; bx += 42) {
        ctx.beginPath();
        ctx.arc(bx, groundY - 175, 18, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Parede interna da trincheira revestida com tábuas de madeira
      ctx.fillStyle = '#2b2118';
      ctx.fillRect(0, groundY - 125, w, 125);
      ctx.strokeStyle = '#1a130d';
      ctx.lineWidth = 3;
      for (let wy = groundY - 120; wy < groundY; wy += 24) {
        ctx.beginPath();
        ctx.moveTo(0, wy);
        ctx.lineTo(w, wy);
        ctx.stroke();
      }
      // Vigas verticais de sustentação
      ctx.fillStyle = '#1f1710';
      for (let vx = 30; vx < w; vx += 160) {
        ctx.fillRect(vx, groundY - 130, 18, 130);
      }

      // 3 Fileiras de Sacos de Areia ilustrados com sombra e costura
      for (let row = 0; row < 3; row++) {
        const sy = groundY - 132 - row * 22;
        const offset = (row % 2) * 36;
        for (let sx = -30 + offset; sx < w + 40; sx += 76) {
          // Sombra do saco
          ctx.fillStyle = '#6b634b';
          ctx.beginPath();
          ctx.roundRect(sx, sy + 4, 72, 22, 9);
          ctx.fill();

          // Topo iluminado do saco
          ctx.fillStyle = '#b5ab8c';
          ctx.beginPath();
          ctx.roundRect(sx, sy, 72, 18, 9);
          ctx.fill();

          // Contorno
          ctx.strokeStyle = '#474130';
          ctx.lineWidth = 2;
          ctx.stroke();
        }
      }

      // Piso da trincheira (Estrado de madeira sobre a lama)
      ctx.fillStyle = '#261d15';
      ctx.fillRect(0, groundY, w, h - groundY);
      ctx.fillStyle = '#453526';
      for (let dx = 10; dx < w; dx += 48) {
        ctx.fillRect(dx, groundY + 4, 38, 14);
      }
    }
  },

  // ==========================================
  // 3. IDADE MÉDIA / CASTELO NA COLINA PRO
  // ==========================================
  castelo_colina_dia: {
    nome: "Idade Média PRO (Castelo Detalhado, Vilarejo e Montanhas)",
    render(ctx, w, h, t) {
      // Céu épico entardecer
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.8);
      sky.addColorStop(0, '#311042');
      sky.addColorStop(0.45, '#be185d');
      sky.addColorStop(0.8, '#f59e0b');
      sky.addColorStop(1, '#fef08a');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      drawIllustratedClouds(ctx, w, h, t, 'rgba(254, 240, 138, 0.45)', 'rgba(131, 24, 67, 0.25)', 4);

      const groundY = h * 0.78;

      // Camada 1: Montanhas roxas distantes
      ctx.fillStyle = 'rgba(76, 29, 149, 0.45)';
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(w * 0.2, groundY - h * 0.26);
      ctx.lineTo(w * 0.48, groundY - h * 0.14);
      ctx.lineTo(w * 0.78, groundY - h * 0.29);
      ctx.lineTo(w, groundY - h * 0.16);
      ctx.lineTo(w, groundY);
      ctx.fill();

      // Camada 2: Colina verde iluminada onde está o castelo
      const hillGrad = ctx.createLinearGradient(0, groundY - h * 0.26, 0, groundY);
      hillGrad.addColorStop(0, '#84cc16');
      hillGrad.addColorStop(1, '#3f6212');
      ctx.fillStyle = hillGrad;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.quadraticCurveTo(w * 0.5, groundY - h * 0.28, w, groundY);
      ctx.fill();

      // Estrada sinuosa subindo a colina
      ctx.strokeStyle = '#d6d3d1';
      ctx.lineWidth = 18;
      ctx.beginPath();
      ctx.moveTo(w * 0.5, groundY - h * 0.13);
      ctx.quadraticCurveTo(w * 0.38, groundY - h * 0.06, w * 0.58, groundY);
      ctx.stroke();

      // Castelo ilustrado com luz e sombra nos muros
      const cx = w * 0.5;
      const baseCastle = groundY - h * 0.13;

      const drawTower = (tx, ty, tw, th) => {
        // Lado iluminado
        ctx.fillStyle = '#f5f5f4';
        ctx.fillRect(tx - tw / 2, ty - th, tw * 0.65, th);
        // Lado sombreado
        ctx.fillStyle = '#a8a29e';
        ctx.fillRect(tx + tw * 0.15, ty - th, tw * 0.35, th);
        // Telhado cônico
        ctx.fillStyle = '#991b1b';
        ctx.beginPath();
        ctx.moveTo(tx - tw * 0.62, ty - th);
        ctx.lineTo(tx, ty - th - tw * 0.95);
        ctx.lineTo(tx + tw * 0.62, ty - th);
        ctx.closePath();
        ctx.fill();
        // Janela estreita
        ctx.fillStyle = '#292524';
        ctx.fillRect(tx - 4, ty - th * 0.65, 8, 22);
      };

      // Muralha principal
      ctx.fillStyle = '#e7e5e4';
      ctx.fillRect(cx - 125, baseCastle - 95, 250, 95);
      // Ameias da muralha
      for (let ax = cx - 125; ax < cx + 125; ax += 22) {
        ctx.fillRect(ax, baseCastle - 108, 12, 14);
      }
      // Portão arqueado
      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.arc(cx, baseCastle - 30, 22, Math.PI, 0);
      ctx.lineTo(cx + 22, baseCastle);
      ctx.lineTo(cx - 22, baseCastle);
      ctx.fill();

      // Torres laterais e torre de menagem central
      drawTower(cx - 135, baseCastle, 46, 145);
      drawTower(cx + 135, baseCastle, 46, 145);
      drawTower(cx, baseCastle - 45, 64, 155);

      // Chão em primeiro plano com grama detalhada
      ctx.fillStyle = '#365314';
      ctx.fillRect(0, groundY, w, h - groundY);
      ctx.fillStyle = '#4d7c0f';
      ctx.fillRect(0, groundY, w, 16);
    }
  },

  // ==========================================
  // 4. COSTA VIKING / FIORDE PRO
  // ==========================================
  fiorde_viking: {
    nome: "Costa Viking PRO (Fiordes Nevados, Mar com Reflexos e Rocha)",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.7);
      sky.addColorStop(0, '#1e293b');
      sky.addColorStop(0.55, '#64748b');
      sky.addColorStop(1, '#cbd5e1');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      drawIllustratedClouds(ctx, w, h, t, 'rgba(241, 245, 249, 0.7)', 'rgba(71, 85, 105, 0.4)', 4);

      const groundY = h * 0.78;
      const seaY = groundY - h * 0.16;

      // Fiordes (Montanhas escarpadas com picos de neve)
      const drawFjord = (x1, peakX, peakY, x2) => {
        ctx.fillStyle = '#334155';
        ctx.beginPath();
        ctx.moveTo(x1, seaY);
        ctx.lineTo(peakX, peakY);
        ctx.lineTo(x2, seaY);
        ctx.closePath();
        ctx.fill();

        // Face sombreada
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.moveTo(peakX, peakY);
        ctx.lineTo(x2, seaY);
        ctx.lineTo(peakX + (x2 - peakX) * 0.25, seaY);
        ctx.closePath();
        ctx.fill();

        // Neve no pico
        ctx.fillStyle = '#f8fafc';
        ctx.beginPath();
        ctx.moveTo(peakX, peakY);
        ctx.lineTo(peakX - (peakX - x1) * 0.28, peakY + (seaY - peakY) * 0.28);
        ctx.lineTo(peakX, peakY + (seaY - peakY) * 0.22);
        ctx.lineTo(peakX + (x2 - peakX) * 0.28, peakY + (seaY - peakY) * 0.28);
        ctx.closePath();
        ctx.fill();
      };

      drawFjord(-40, w * 0.22, seaY - h * 0.24, w * 0.52);
      drawFjord(w * 0.45, w * 0.78, seaY - h * 0.28, w + 60);

      // Mar nórdico com gradiente e ondas animadas
      const seaGrad = ctx.createLinearGradient(0, seaY, 0, groundY);
      seaGrad.addColorStop(0, '#1e3a8a');
      seaGrad.addColorStop(1, '#0284c7');
      ctx.fillStyle = seaGrad;
      ctx.fillRect(0, seaY, w, groundY - seaY);

      ctx.strokeStyle = 'rgba(224, 242, 254, 0.45)';
      ctx.lineWidth = 3;
      for (let wy = seaY + 20; wy < groundY - 10; wy += 24) {
        const shift = Math.sin(t * 2 + wy) * 20;
        ctx.beginPath();
        ctx.moveTo(w * 0.1 + shift, wy);
        ctx.lineTo(w * 0.35 + shift, wy);
        ctx.moveTo(w * 0.6 - shift, wy + 8);
        ctx.lineTo(w * 0.88 - shift, wy + 8);
        ctx.stroke();
      }

      // Margem rochosa e grama nórdica
      ctx.fillStyle = '#365314';
      ctx.fillRect(0, groundY, w, h - groundY);
      // Pedras na margem
      ctx.fillStyle = '#475569';
      for (let rx = 20; rx < w; rx += 95) {
        ctx.beginPath();
        ctx.arc(rx, groundY + 8, 22, Math.PI, 0);
        ctx.fill();
      }
    }
  },

  // ==========================================
  // 5. FLORESTA ENCANTADA DE DIA PRO (Paralaxe de Árvores e Riacho)
  // ==========================================
  floresta_encantada_dia: {
    nome: "Floresta Iluminada PRO (3 Camadas de Árvores, Flores e Raios)",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#0284c7');
      sky.addColorStop(0.5, '#7dd3fc');
      sky.addColorStop(1, '#dcfce7');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;

      // Camada 1 (Fundo distante azulado/esverdeado)
      ctx.fillStyle = '#86efac';
      for (let x = 0; x <= w; x += w * 0.18) {
        ctx.fillRect(x, h * 0.15, 22, groundY);
        ctx.beginPath();
        ctx.arc(x + 11, h * 0.25, 85, 0, Math.PI * 2);
        ctx.fill();
      }

      // Colinas suaves
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.quadraticCurveTo(w * 0.3, groundY - h * 0.14, w * 0.6, groundY - h * 0.04);
      ctx.quadraticCurveTo(w * 0.85, groundY - h * 0.15, w, groundY - h * 0.05);
      ctx.lineTo(w, groundY);
      ctx.fill();

      // Camada 2 (Árvores detalhadas com troncos sombreados e folhagem dupla)
      const mainTrees = [0.1, 0.32, 0.68, 0.9];
      mainTrees.forEach((pos, idx) => {
        const tx = w * pos;
        const th = h * (0.48 + (idx % 2) * 0.08);
        const topY = groundY - th;

        // Tronco principal + sombra
        ctx.fillStyle = '#78350f';
        ctx.fillRect(tx - 18, topY + 60, 36, th - 60);
        ctx.fillStyle = '#451a03';
        ctx.fillRect(tx + 4, topY + 60, 14, th - 60);

        // Folhagem escura (sombra)
        ctx.fillStyle = '#15803d';
        ctx.beginPath();
        ctx.arc(tx + 12, topY + 65, 92, 0, Math.PI * 2);
        ctx.fill();

        // Folhagem clara (iluminada pelo sol)
        ctx.fillStyle = '#22c55e';
        ctx.beginPath();
        ctx.arc(tx - 10, topY + 45, 88, 0, Math.PI * 2);
        ctx.arc(tx - 55, topY + 85, 68, 0, Math.PI * 2);
        ctx.arc(tx + 55, topY + 85, 68, 0, Math.PI * 2);
        ctx.fill();
      });

      // Raios de sol volumétricos
      ctx.save();
      const beam = ctx.createLinearGradient(w * 0.15, 0, w * 0.75, groundY);
      beam.addColorStop(0, 'rgba(254, 249, 195, 0.52)');
      beam.addColorStop(1, 'rgba(254, 249, 195, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(w * 0.08, 0);
      ctx.lineTo(w * 0.42, 0);
      ctx.lineTo(w * 0.88, groundY);
      ctx.lineTo(w * 0.32, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Gramado rico em primeiro plano com flores
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(0, groundY, w, h - groundY);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(0, groundY, w, 20);

      const colors = ['#facc15', '#f43f5e', '#ffffff', '#c084fc'];
      for (let i = 0; i < 24; i++) {
        const fx = ((i * 89) % 100) / 100 * w;
        const fy = groundY + 18 + ((i * 47) % 110);
        if (fy < h - 10) {
          ctx.fillStyle = colors[i % colors.length];
          ctx.beginPath();
          ctx.arc(fx, fy, 6, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  },

  // ==========================================
  // 6. CIDADE NOTURNA / DISTÓPICA PRO
  // ==========================================
  cidade_distopica: {
    nome: "Cidade Noturna PRO (Arranha-céus em Camadas, Lua e Reflexos)",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.8);
      sky.addColorStop(0, '#020617');
      sky.addColorStop(0.55, '#1e1b4b');
      sky.addColorStop(1, '#311042');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Lua cheia com halo
      const moonX = w * 0.76;
      const moonY = h * 0.20;
      const glow = ctx.createRadialGradient(moonX, moonY, 20, moonX, moonY, 180);
      glow.addColorStop(0, 'rgba(248, 250, 252, 0.9)');
      glow.addColorStop(0.4, 'rgba(147, 197, 253, 0.25)');
      glow.addColorStop(1, 'rgba(147, 197, 253, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;

      // Camada 1: Prédios distantes (silhueta roxa escura)
      ctx.fillStyle = '#1e1b4b';
      const farBuildings = [0.05, 0.22, 0.42, 0.62, 0.82];
      farBuildings.forEach((bx, i) => {
        const bh = h * (0.45 + (i % 3) * 0.12);
        ctx.fillRect(w * bx, groundY - bh, w * 0.16, bh);
      });

      // Camada 2: Prédios em primeiro plano com luz de contorno e janelas
      const frontBuildings = [
        { x: 0.02, w: 0.18, h: 0.44 },
        { x: 0.22, w: 0.20, h: 0.56 },
        { x: 0.46, w: 0.18, h: 0.40 },
        { x: 0.68, w: 0.26, h: 0.52 }
      ];

      frontBuildings.forEach((b, idx) => {
        const bx = w * b.x;
        const bw = w * b.w;
        const bh = h * b.h;
        const by = groundY - bh;

        // Corpo do prédio
        ctx.fillStyle = '#090d16';
        ctx.fillRect(bx, by, bw, bh);

        // Borda iluminada pelo luar
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(bx + bw - 8, by, 8, bh);

        // Antena no topo
        if (idx % 2 === 1) {
          ctx.fillStyle = '#334155';
          ctx.fillRect(bx + bw / 2 - 2, by - 55, 4, 55);
          // Luz vermelha piscando no topo da antena
          if (Math.sin(t * 5 + idx) > 0) {
            ctx.fillStyle = '#ef4444';
            ctx.beginPath();
            ctx.arc(bx + bw / 2, by - 58, 5, 0, Math.PI * 2);
            ctx.fill();
          }
        }

        // Janelas iluminadas em amarelo quente e ciano
        for (let wy = by + 28; wy < groundY - 35; wy += 38) {
          for (let wx = bx + 18; wx < bx + bw - 26; wx += 30) {
            const hash = (wx * 3 + wy * 7 + idx) % 11;
            if (hash < 4) {
              ctx.fillStyle = hash === 0 ? 'rgba(56, 189, 248, 0.55)' : 'rgba(253, 224, 71, 0.5)';
              ctx.fillRect(wx, wy, 14, 20);
            }
          }
        }
      });

      // Calçada / Rua noturna
      ctx.fillStyle = '#030712';
      ctx.fillRect(0, groundY, w, h - groundY);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, groundY, w, 8);
    }
  }
});
