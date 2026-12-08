/**
 * BIBLIOTECA NATUREZA VIVA & CORES ALEGRES - EXTENSÃO PROCEDURAL
 * Plugue no index.html com: <script src="biblioteca_natureza_viva.js"></script>
 */

window.ANIM_LIB = window.ANIM_LIB || {
  cenarios: {},
  personagens: {},
  objetos: {},
  climas: {}
};

// ==========================================
// 1. CENÁRIOS COLORIDOS E ILUMINADOS
// ==========================================
Object.assign(window.ANIM_LIB.cenarios, {
  floresta_encantada_dia: {
    nome: "Floresta Iluminada com Raios de Sol",
    render(ctx, w, h, t) {
      // Céu claro esverdeado/dourado
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#38bdf8');
      sky.addColorStop(0.55, '#bae6fd');
      sky.addColorStop(1, '#dcfce7');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;

      // Colinas ao fundo
      ctx.fillStyle = '#4ade80';
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.quadraticCurveTo(w * 0.25, groundY - h * 0.14, w * 0.55, groundY - h * 0.04);
      ctx.quadraticCurveTo(w * 0.8, groundY - h * 0.16, w, groundY - h * 0.06);
      ctx.lineTo(w, groundY);
      ctx.fill();

      // Árvores coloridas (troncos marrons + copas verdes vibrantes)
      const trees = [
        { x: 0.12, h: 0.45, color: '#16a34a' },
        { x: 0.32, h: 0.52, color: '#22c55e' },
        { x: 0.68, h: 0.48, color: '#15803d' },
        { x: 0.88, h: 0.55, color: '#16a34a' }
      ];

      trees.forEach((tr, i) => {
        const tx = w * tr.x;
        const topY = groundY - h * tr.h;
        // Tronco
        ctx.fillStyle = '#78350f';
        ctx.fillRect(tx - 16, topY + 60, 32, groundY - topY - 60);

        // Copa folhosa
        ctx.fillStyle = tr.color;
        ctx.beginPath();
        ctx.arc(tx, topY + 50, 95, 0, Math.PI * 2);
        ctx.arc(tx - 60, topY + 90, 75, 0, Math.PI * 2);
        ctx.arc(tx + 60, topY + 90, 75, 0, Math.PI * 2);
        ctx.fill();
      });

      // Raios de sol diagonais translúcidos
      ctx.save();
      const sunBeam = ctx.createLinearGradient(w * 0.2, 0, w * 0.7, groundY);
      sunBeam.addColorStop(0, 'rgba(254, 240, 138, 0.42)');
      sunBeam.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = sunBeam;
      ctx.beginPath();
      ctx.moveTo(w * 0.1, 0);
      ctx.lineTo(w * 0.45, 0);
      ctx.lineTo(w * 0.85, groundY);
      ctx.lineTo(w * 0.35, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.restore();

      // Gramado vibrante
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(0, groundY, w, h - groundY);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(0, groundY, w, 18);
    }
  },

  campo_flores_sol: {
    nome: "Campo Florido com Céu Azul e Nuvens",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#0284c7');
      sky.addColorStop(0.7, '#7dd3fc');
      sky.addColorStop(1, '#e0f2fe');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Sol radiante girando sutilmente
      const sunX = w * 0.78;
      const sunY = h * 0.18;
      ctx.save();
      ctx.shadowColor = '#fde047';
      ctx.shadowBlur = 50;
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(sunX, sunY, Math.min(w, h) * 0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Nuvens fofas se movendo
      ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
      const cloudPositions = [0.2, 0.65];
      cloudPositions.forEach((cp, idx) => {
        const cx = ((cp * w) + t * (22 + idx * 10)) % (w + 260) - 130;
        const cy = h * (0.16 + idx * 0.09);
        ctx.beginPath();
        ctx.arc(cx, cy, 42, 0, Math.PI * 2);
        ctx.arc(cx + 38, cy - 10, 50, 0, Math.PI * 2);
        ctx.arc(cx + 80, cy, 40, 0, Math.PI * 2);
        ctx.fill();
      });

      const groundY = h * 0.78;
      // Gramado
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(0, groundY, w, h - groundY);

      // Flores coloridas espalhadas no gramado
      const flowerColors = ['#f43f5e', '#facc15', '#a855f7', '#fb923c', '#ffffff'];
      for (let i = 0; i < 28; i++) {
        const fx = ((i * 97) % 100) / 100 * w;
        const fy = groundY + 25 + ((i * 53) % 140);
        if (fy < h - 15) {
          ctx.fillStyle = flowerColors[i % flowerColors.length];
          ctx.beginPath();
          ctx.arc(fx, fy, 7, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    }
  },

  praia_tropical: {
    nome: "Praia Tropical com Mar Turquesa e Ondas",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.65);
      sky.addColorStop(0, '#0ea5e9');
      sky.addColorStop(1, '#bae6fd');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      const seaY = groundY - h * 0.14;

      // Mar azul-turquesa
      ctx.fillStyle = '#06b6d4';
      ctx.fillRect(0, seaY, w, groundY - seaY);

      // Ondas animadas
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.lineWidth = 5;
      const waveShift = Math.sin(t * 2.5) * 18;
      ctx.beginPath();
      ctx.moveTo(0, groundY - 12 + waveShift * 0.4);
      ctx.quadraticCurveTo(w * 0.5, groundY - 28 + waveShift, w, groundY - 10 + waveShift * 0.4);
      ctx.stroke();

      // Areia dourada
      ctx.fillStyle = '#fde047';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  por_do_sol_vibrante: {
    nome: "Pôr do Sol Vibrante (Laranja, Rosa e Violeta)",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#4f46e5');
      sky.addColorStop(0.45, '#ec4899');
      sky.addColorStop(0.78, '#fb923c');
      sky.addColorStop(1, '#fef08a');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      // Sol dourado descendo no horizonte
      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.arc(w * 0.5, groundY - 20, Math.min(w, h) * 0.14, 0, Math.PI * 2);
      ctx.fill();

      // Montanhas violetas
      ctx.fillStyle = '#311042';
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(w * 0.3, groundY - h * 0.12);
      ctx.lineTo(w * 0.7, groundY - h * 0.15);
      ctx.lineTo(w, groundY - h * 0.08);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.fill();

      ctx.fillStyle = '#1e1b4b';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  }
});

// ==========================================
// 2. PERSONAGENS COLORIDOS E ANIMADOS
// ==========================================
function drawColorfulPerson(ctx, opts) {
  const {
    x, y, scale = 1, flip = false, t = 0,
    acao = 'parado', corRoupa = '#3b82f6', corCabelo = '#451a03', corPele = '#fed7aa'
  } = opts;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -scale : scale, scale);

  let swing = 0;
  let bounce = 0;
  let armWave = 0;

  if (acao === 'andando') {
    swing = Math.sin(t * 7);
    bounce = Math.abs(swing) * 8;
  } else if (acao === 'correndo') {
    swing = Math.sin(t * 14) * 1.3;
    bounce = Math.abs(swing) * 15;
  } else if (acao === 'comemorando') {
    bounce = Math.abs(Math.sin(t * 8)) * 22;
    armWave = Math.sin(t * 12) * 0.3;
  } else {
    bounce = Math.sin(t * 3) * 4;
  }

  const hipY = -130 - bounce;
  const shoulderY = hipY - 110;

  // Pernas (Calça azul-marinho)
  ctx.strokeStyle = '#1e3a8a';
  ctx.lineWidth = 18;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(0, hipY);
  ctx.lineTo(-swing * 42, -65);
  ctx.lineTo(-swing * 50, 0);
  ctx.moveTo(0, hipY);
  ctx.lineTo(swing * 42, -65);
  ctx.lineTo(swing * 50, 0);
  ctx.stroke();

  // Camisa colorida
  ctx.fillStyle = corRoupa;
  ctx.beginPath();
  ctx.roundRect(-24, shoulderY, 48, 115, 14);
  ctx.fill();

  // Cabeça
  const headY = shoulderY - 36;
  ctx.fillStyle = corPele;
  ctx.beginPath();
  ctx.arc(2, headY, 28, 0, Math.PI * 2);
  ctx.fill();

  // Cabelo
  ctx.fillStyle = corCabelo;
  ctx.beginPath();
  ctx.arc(0, headY - 6, 29, Math.PI, 0.15);
  ctx.fill();

  // Olho e Sorriso
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(14, headY - 3, 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.arc(12, headY + 5, 9, 0.1, Math.PI * 0.8);
  ctx.stroke();

  // Braços
  ctx.strokeStyle = corPele;
  ctx.lineWidth = 14;
  ctx.beginPath();
  if (acao === 'comemorando') {
    ctx.moveTo(-10, shoulderY + 15);
    ctx.lineTo(-45, shoulderY - 65 + armWave * 40);
    ctx.moveTo(10, shoulderY + 15);
    ctx.lineTo(45, shoulderY - 65 - armWave * 40);
  } else if (acao === 'apontando') {
    ctx.moveTo(10, shoulderY + 18);
    ctx.lineTo(85, shoulderY + 10);
  } else {
    ctx.moveTo(4, shoulderY + 18);
    ctx.lineTo(-swing * 35, shoulderY + 75);
  }
  ctx.stroke();

  ctx.restore();
}

Object.assign(window.ANIM_LIB.personagens, {
  explorador_alegre: {
    nome: "Explorador Alegre (Camisa Amarela)",
    render(ctx, p) {
      drawColorfulPerson(ctx, { ...p, corRoupa: '#f59e0b', corCabelo: '#451a03' });
    }
  },
  viajante_azul: {
    nome: "Viajante (Camisa Azul Vibrante)",
    render(ctx, p) {
      drawColorfulPerson(ctx, { ...p, corRoupa: '#0ea5e9', corCabelo: '#1e293b' });
    }
  },
  passaro_azul_animado: {
    nome: "Pássaro Azul Voando (Bate Asas)",
    render(ctx, p) {
      const { x, y, scale = 1, flip = false, t = 0 } = p;
      const flap = Math.sin(t * 14) * 26;
      const hover = Math.sin(t * 4) * 12;

      ctx.save();
      ctx.translate(x, y - 280 + hover);
      ctx.scale(flip ? -scale : scale, scale);

      // Corpo
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.ellipse(0, 0, 28, 16, -0.1, 0, Math.PI * 2);
      ctx.fill();

      // Bico laranja
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(26, -4);
      ctx.lineTo(42, 0);
      ctx.lineTo(26, 5);
      ctx.closePath();
      ctx.fill();

      // Asa batendo
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.moveTo(-8, -4);
      ctx.quadraticCurveTo(5, -45 + flap, 18, -2);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }
  }
});

// ==========================================
// 3. OBJETOS COLORIDOS
// ==========================================
Object.assign(window.ANIM_LIB.objetos, {
  arvore_frutifera: {
    nome: "Árvore Colorida com Frutas Vermelhas",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      ctx.fillStyle = '#78350f';
      ctx.fillRect(-18, -240, 36, 240);

      ctx.fillStyle = '#16a34a';
      ctx.beginPath();
      ctx.arc(0, -270, 95, 0, Math.PI * 2);
      ctx.arc(-65, -230, 70, 0, Math.PI * 2);
      ctx.arc(65, -230, 70, 0, Math.PI * 2);
      ctx.fill();

      // Maçãs
      ctx.fillStyle = '#ef4444';
      const apples = [[-40, -260], [35, -280], [0, -220], [-55, -210], [50, -225]];
      apples.forEach(([ax, ay]) => {
        ctx.beginPath();
        ctx.arc(ax, ay, 9, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.restore();
    }
  },

  arco_iris: {
    nome: "Arco-Íris Vibrante no Céu",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      const colors = ['#ef4444', '#f97316', '#facc15', '#22c55e', '#3b82f6', '#a855f7'];
      ctx.lineWidth = 14;
      colors.forEach((c, idx) => {
        ctx.strokeStyle = c;
        ctx.beginPath();
        ctx.arc(0, 0, 320 - idx * 14, Math.PI, 0);
        ctx.stroke();
      });
      ctx.restore();
    }
  },

  fogueira_animada: {
    nome: "Fogueira Alegre com Chamas Vivas",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      // Lenha
      ctx.fillStyle = '#78350f';
      ctx.save();
      ctx.rotate(0.25);
      ctx.fillRect(-55, -20, 110, 16);
      ctx.restore();
      ctx.save();
      ctx.rotate(-0.25);
      ctx.fillRect(-55, -20, 110, 16);
      ctx.restore();

      // Chama laranja e amarela pulsando
      const flicker = Math.sin(performance.now() * 0.015) * 12;
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(-35, -15);
      ctx.quadraticCurveTo(0, -135 - flicker, 35, -15);
      ctx.fill();

      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.moveTo(-20, -15);
      ctx.quadraticCurveTo(0, -90 + flicker * 0.5, 20, -15);
      ctx.fill();
      ctx.restore();
    }
  }
});

// ==========================================
// 4. CLIMAS ANIMADOS E COLORIDOS
// ==========================================
Object.assign(window.ANIM_LIB.climas, {
  borboletas_coloridas: {
    nome: "Borboletas Coloridas Voando",
    render(ctx, w, h, t) {
      ctx.save();
      const colors = ['#f43f5e', '#facc15', '#38bdf8', '#c084fc', '#fb923c'];
      for (let i = 0; i < 16; i++) {
        const bx = ((i * 83) % 100) / 100 * w + Math.sin(t * 2 + i) * 60;
        const by = h * 0.25 + ((i * 47) % (h * 0.5)) + Math.cos(t * 2.5 + i) * 35;
        const wing = Math.abs(Math.sin(t * 14 + i)) * 10 + 3;

        ctx.fillStyle = colors[i % colors.length];
        ctx.beginPath();
        ctx.ellipse(bx - wing * 0.5, by, wing, 7, -0.3, 0, Math.PI * 2);
        ctx.ellipse(bx + wing * 0.5, by, wing, 7, 0.3, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  },

  petalas_folhas: {
    nome: "Pétalas e Folhas Douradas Caindo",
    render(ctx, w, h, t) {
      ctx.save();
      const colors = ['#fde047', '#f472b6', '#86efac', '#fdba74'];
      for (let i = 0; i < 40; i++) {
        const rx = ((i * 67) % 100) / 100;
        const x = ((rx * w) + Math.sin(t * 1.8 + i) * 70 + w) % w;
        const y = ((t * (85 + (i % 4) * 20) + i * 55) % h);
        ctx.fillStyle = colors[i % colors.length];
        ctx.save();
        ctx.translate(x, y);
        ctx.rotate(t * 2 + i);
        ctx.beginPath();
        ctx.ellipse(0, 0, 8, 4, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      ctx.restore();
    }
  },

  brilho_solar: {
    nome: "Partículas de Luz Solar / Vagalumes Dourados",
    render(ctx, w, h, t) {
      ctx.save();
      for (let i = 0; i < 35; i++) {
        const x = ((i * 71) % 100) / 100 * w + Math.sin(t * 1.2 + i) * 30;
        const y = ((i * 59) % 100) / 100 * (h * 0.8) + Math.cos(t * 1.5 + i) * 25;
        const alpha = 0.3 + Math.abs(Math.sin(t * 3 + i)) * 0.65;
        ctx.fillStyle = `rgba(254, 240, 138, ${alpha})`;
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
});
