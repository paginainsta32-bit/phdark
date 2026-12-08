/**
 * BIBLIOTECA MINECRAFT / VOXEL - EXTENSÃO PROCEDURAL
 * Adiciona cenários em blocos (Overworld, Caverna de Diamantes, Nether),
 * personagens voxel (Aventureiro com Espada, Creeper, Zumbi, Porco) e objetos quadrados.
 * Plugue no index.html com: <script src="biblioteca_minecraft.js"></script>
 */

window.ANIM_LIB = window.ANIM_LIB || {
  cenarios: {},
  personagens: {},
  objetos: {},
  climas: {}
};

// Utilitário para desenhar blocos estilo Voxel com borda e pixel-art sutil
function drawVoxelBlock(ctx, x, y, size, topColor, mainColor, darkColor) {
  ctx.fillStyle = mainColor;
  ctx.fillRect(x, y, size, size);

  // Faixa superior (ex: grama)
  if (topColor) {
    ctx.fillStyle = topColor;
    ctx.fillRect(x, y, size, size * 0.28);
    // Dentes pixelados da grama
    ctx.fillRect(x + size * 0.15, y + size * 0.28, size * 0.2, size * 0.12);
    ctx.fillRect(x + size * 0.65, y + size * 0.28, size * 0.2, size * 0.15);
  }

  // Sombra interna / pixels de textura
  ctx.fillStyle = darkColor || 'rgba(0,0,0,0.18)';
  ctx.fillRect(x + size * 0.2, y + size * 0.55, size * 0.18, size * 0.18);
  ctx.fillRect(x + size * 0.68, y + size * 0.72, size * 0.18, size * 0.18);

  // Contorno sutil do bloco
  ctx.strokeStyle = 'rgba(0, 0, 0, 0.22)';
  ctx.lineWidth = 2;
  ctx.strokeRect(x, y, size, size);
}

// ==========================================
// 1. CENÁRIOS ESTILO MINECRAFT
// ==========================================
Object.assign(window.ANIM_LIB.cenarios, {
  mc_overworld_dia: {
    nome: "Minecraft: Mundo Normal (Blocos de Grama, Montanhas e Sol Quadrado)",
    render(ctx, w, h, t) {
      // Céu azul vibrante Minecraft
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.8);
      sky.addColorStop(0, '#3b82f6');
      sky.addColorStop(1, '#93c5fd');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Sol Quadrado com halo
      const sunX = w * 0.76;
      const sunY = h * 0.16;
      ctx.fillStyle = 'rgba(254, 240, 138, 0.35)';
      ctx.fillRect(sunX - 65, sunY - 65, 130, 130);
      ctx.fillStyle = '#fef08a';
      ctx.fillRect(sunX - 45, sunY - 45, 90, 90);

      // Nuvens retangulares brancas se movendo
      ctx.fillStyle = 'rgba(255, 255, 255, 0.88)';
      const clouds = [0.1, 0.45, 0.8];
      clouds.forEach((cp, i) => {
        const cx = ((cp * w) + t * (18 + i * 5)) % (w + 320) - 160;
        const cy = h * (0.14 + (i % 2) * 0.08);
        ctx.fillRect(cx, cy, 180, 32);
        ctx.fillRect(cx + 35, cy - 22, 110, 22);
      });

      const groundY = h * 0.78;
      const blockSize = 64;

      // Montanha em degraus de blocos ao fundo
      const mountainCols = Math.ceil(w / blockSize);
      for (let c = 0; c < mountainCols; c++) {
        const hillHeight = Math.floor((Math.sin(c * 0.45) + 1.2) * 2.5);
        for (let r = 0; r < hillHeight; r++) {
          const bx = c * blockSize;
          const by = groundY - (r + 1) * blockSize;
          const isTop = r === hillHeight - 1;
          drawVoxelBlock(
            ctx, bx, by, blockSize,
            isTop ? '#4ade80' : null,
            isTop ? '#78350f' : '#64748b',
            'rgba(0,0,0,0.2)'
          );
        }
      }

      // Chão de blocos de grama e terra
      const rows = Math.ceil((h - groundY) / blockSize);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < mountainCols; c++) {
          const bx = c * blockSize;
          const by = groundY + r * blockSize;
          drawVoxelBlock(
            ctx, bx, by, blockSize,
            r === 0 ? '#22c55e' : null,
            '#78350f',
            '#451a03'
          );
        }
      }
    }
  },

  mc_caverna_diamantes: {
    nome: "Minecraft: Caverna Profunda com Minério de Diamante e Tochas",
    render(ctx, w, h, t) {
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      const blockSize = 68;
      const cols = Math.ceil(w / blockSize);
      const totalRows = Math.ceil(h / blockSize);

      // Parede de pedra da caverna com minérios brilhando
      for (let r = 0; r < totalRows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = c * blockSize;
          const by = r * blockSize;
          const isGround = by >= groundY - 10;

          drawVoxelBlock(
            ctx, bx, by, blockSize,
            null,
            isGround ? '#334155' : '#1e293b',
            '#0f172a'
          );

          // Minério de Diamante e Ouro espalhados na parede
          const hash = (c * 17 + r * 31) % 19;
          if (!isGround && hash === 3) {
            ctx.fillStyle = '#22d3ee'; // Diamante
            ctx.fillRect(bx + 14, by + 16, 14, 14);
            ctx.fillRect(bx + 36, by + 32, 16, 14);
            ctx.fillRect(bx + 20, by + 44, 12, 12);
          } else if (!isGround && hash === 7) {
            ctx.fillStyle = '#facc15'; // Ouro
            ctx.fillRect(bx + 18, by + 20, 18, 14);
            ctx.fillRect(bx + 34, by + 40, 14, 14);
          }
        }
      }

      // Tochas na parede iluminando a caverna
      const torches = [0.22, 0.78];
      torches.forEach((txPos, idx) => {
        const tx = w * txPos;
        const ty = groundY - 210;
        const flicker = Math.sin(t * 18 + idx) * 18;

        // Halo de luz quente
        const glow = ctx.createRadialGradient(tx, ty - 25, 10, tx, ty - 25, 220 + flicker);
        glow.addColorStop(0, 'rgba(251, 191, 36, 0.55)');
        glow.addColorStop(1, 'rgba(251, 191, 36, 0)');
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, w, h);

        // Cabo da tocha
        ctx.fillStyle = '#78350f';
        ctx.fillRect(tx - 6, ty - 20, 12, 55);
        // Ponta de fogo quadrada
        ctx.fillStyle = '#f97316';
        ctx.fillRect(tx - 8, ty - 34, 16, 16);
        ctx.fillStyle = '#fef08a';
        ctx.fillRect(tx - 5, ty - 31, 10, 10);
      });
    }
  },

  mc_nether_lava: {
    nome: "Minecraft: Dimensão do Nether (Netherrack e Lago de Lava)",
    render(ctx, w, h, t) {
      // Céu vermelho escuro do Nether
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.8);
      sky.addColorStop(0, '#2a0404');
      sky.addColorStop(0.6, '#7f1d1d');
      sky.addColorStop(1, '#dc2626');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      const blockSize = 64;
      const cols = Math.ceil(w / blockSize);

      // Pilares de Netherrack ao fundo
      for (let c = 0; c < cols; c++) {
        if (c % 4 === 1) {
          for (let y = 0; y < groundY; y += blockSize) {
            drawVoxelBlock(ctx, c * blockSize, y, blockSize, null, '#7f1d1d', '#450a0a');
          }
        }
      }

      // Chão de Netherrack + Faixa de Lava brilhante
      const rows = Math.ceil((h - groundY) / blockSize);
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const bx = c * blockSize;
          const by = groundY + r * blockSize;
          if (r === 1) {
            // Lava animada
            ctx.fillStyle = (c + Math.floor(t * 3)) % 2 === 0 ? '#f97316' : '#ea580c';
            ctx.fillRect(bx, by, blockSize, blockSize);
            ctx.fillStyle = '#fde047';
            ctx.fillRect(bx + 12, by + 18, 28, 12);
          } else {
            drawVoxelBlock(ctx, bx, by, blockSize, '#991b1b', '#7f1d1d', '#450a0a');
          }
        }
      }
    }
  }
});

// ==========================================
// 2. PERSONAGENS VOXEL (ESTILO MINECRAFT)
// ==========================================
function drawMinecraftHumanoid(ctx, opts) {
  const {
    x, y, scale = 1, flip = false, t = 0, acao = 'parado',
    pele = '#d99b66', cabelo = '#451a03', camisa = '#06b6d4',
    calca = '#3730a3', olho = '#ffffff', pupila = '#3b0764',
    espada = false, zumbi = false
  } = opts;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -scale : scale, scale);

  let swing = 0;
  let bounce = 0;
  if (acao === 'andando') {
    swing = Math.sin(t * 8) * 0.65;
    bounce = Math.abs(Math.sin(t * 8)) * 6;
  } else if (acao === 'correndo') {
    swing = Math.sin(t * 15) * 1.05;
    bounce = Math.abs(Math.sin(t * 15)) * 12;
  } else if (acao === 'comemorando') {
    bounce = Math.abs(Math.sin(t * 9)) * 18;
  }

  ctx.save();
  if (acao === 'caido') {
    ctx.rotate(Math.PI / 2);
    ctx.translate(-35, 30);
  }

  const hipY = -96 - bounce;
  const shoulderY = hipY - 96;

  // Pernas quadradas articuladas
  const drawLimb = (ox, oy, angle, w, h, color, shoeColor) => {
    ctx.save();
    ctx.translate(ox, oy);
    ctx.rotate(angle);
    ctx.fillStyle = color;
    ctx.fillRect(-w / 2, 0, w, h);
    if (shoeColor) {
      ctx.fillStyle = shoeColor;
      ctx.fillRect(-w / 2, h - 16, w, 16);
    }
    ctx.strokeStyle = 'rgba(0,0,0,0.25)';
    ctx.lineWidth = 2;
    ctx.strokeRect(-w / 2, 0, w, h);
    ctx.restore();
  };

  // Perna de trás
  drawLimb(0, hipY, -swing, 34, 96, calca, '#334155');
  // Perna da frente
  drawLimb(0, hipY, swing, 34, 96, calca, '#475569');

  // Tronco quadrado
  ctx.fillStyle = camisa;
  ctx.fillRect(-22, shoulderY, 44, 96);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.lineWidth = 2;
  ctx.strokeRect(-22, shoulderY, 44, 96);

  // Cabeça Cúbica (64x64)
  const headY = shoulderY - 64;
  ctx.fillStyle = pele;
  ctx.fillRect(-32, headY, 64, 64);

  // Cabelo pixelado no topo e nuca
  ctx.fillStyle = cabelo;
  ctx.fillRect(-32, headY, 64, 16);
  ctx.fillRect(-32, headY, 18, 36);

  // Olho quadrado estilo Steve / Zumbi
  ctx.fillStyle = olho;
  ctx.fillRect(10, headY + 26, 22, 10);
  ctx.fillStyle = pupila;
  ctx.fillRect(21, headY + 26, 11, 10);

  // Boca / Barba quadrada
  ctx.fillStyle = zumbi ? '#14532d' : '#78350f';
  ctx.fillRect(14, headY + 46, 18, 10);

  ctx.strokeStyle = 'rgba(0,0,0,0.3)';
  ctx.lineWidth = 2;
  ctx.strokeRect(-32, headY, 64, 64);

  // Braço e Espada de Diamante
  let armAngle = -swing * 0.9;
  if (zumbi) armAngle = -Math.PI / 2.1; // Braços esticados de zumbi
  if (acao === 'apontando') armAngle = -Math.PI / 2;
  if (acao === 'comemorando') armAngle = -Math.PI * 0.85 + Math.sin(t * 14) * 0.25;

  ctx.save();
  ctx.translate(0, shoulderY + 14);
  ctx.rotate(armAngle);

  // Manga + Braço
  ctx.fillStyle = camisa;
  ctx.fillRect(-16, 0, 32, 28);
  ctx.fillStyle = pele;
  ctx.fillRect(-16, 28, 32, 62);
  ctx.strokeStyle = 'rgba(0,0,0,0.25)';
  ctx.strokeRect(-16, 0, 32, 90);

  // Espada de Diamante Pixelada na mão!
  if (espada) {
    ctx.save();
    ctx.translate(0, 82);
    ctx.rotate(Math.PI / 2.2);
    // Cabo marrom
    ctx.fillStyle = '#78350f';
    ctx.fillRect(-6, -14, 12, 24);
    // Guarda ciano
    ctx.fillStyle = '#0891b2';
    ctx.fillRect(-22, -22, 44, 10);
    // Lâmina de diamante brilhante
    ctx.fillStyle = '#22d3ee';
    ctx.fillRect(-8, -95, 16, 73);
    ctx.fillStyle = '#a5f3fc';
    ctx.fillRect(-3, -95, 6, 73);
    ctx.restore();
  }

  ctx.restore();
  ctx.restore();
  ctx.restore();
}

Object.assign(window.ANIM_LIB.personagens, {
  mc_steve_espada: {
    nome: "Minecraft: Aventureiro (Steve) com Espada de Diamante",
    render(ctx, p) {
      drawMinecraftHumanoid(ctx, { ...p, espada: true });
    }
  },
  mc_zumbi: {
    nome: "Minecraft: Zumbi Verde",
    render(ctx, p) {
      drawMinecraftHumanoid(ctx, {
        ...p, pele: '#4d7c0f', cabelo: '#365314', camisa: '#0891b2',
        calca: '#312e81', olho: '#1a2e05', pupila: '#1a2e05', zumbi: true
      });
    }
  },
  mc_creeper: {
    nome: "Minecraft: Creeper (Pisca Branco Antes de Explodir)",
    render(ctx, p) {
      const { x, y, scale = 1, flip = false, t = 0, acao = 'parado' } = p;
      const swing = (acao === 'andando' || acao === 'correndo') ? Math.sin(t * 10) * 0.45 : 0;
      const swell = acao === 'assustado' ? 1 + Math.abs(Math.sin(t * 18)) * 0.14 : 1;
      const flash = acao === 'assustado' && Math.sin(t * 24) > 0;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale((flip ? -scale : scale) * swell, scale * swell);

      const mainGreen = flash ? '#ffffff' : '#16a34a';
      const darkGreen = flash ? '#e2e8f0' : '#15803d';

      // 4 Pés curtos quadrados
      ctx.fillStyle = darkGreen;
      ctx.fillRect(-28 + swing * 18, -36, 24, 36);
      ctx.fillRect(6 - swing * 18, -36, 24, 36);

      // Corpo vertical retangular
      ctx.fillStyle = mainGreen;
      ctx.fillRect(-22, -135, 44, 100);

      // Cabeça Cúbica (58x58)
      ctx.fillRect(-29, -193, 58, 58);

      // Rosto clássico do Creeper
      ctx.fillStyle = '#052e16';
      ctx.fillRect(-16, -178, 12, 12); // Olho esq
      ctx.fillRect(8, -178, 12, 12);   // Olho dir
      ctx.fillRect(-4, -166, 12, 18);  // Nariz/boca centro
      ctx.fillRect(-12, -158, 8, 16);  // Canto boca esq
      ctx.fillRect(8, -158, 8, 16);    // Canto boca dir

      ctx.strokeStyle = 'rgba(0,0,0,0.3)';
      ctx.lineWidth = 2;
      ctx.strokeRect(-29, -193, 58, 58);
      ctx.strokeRect(-22, -135, 44, 100);

      ctx.restore();
    }
  },
  mc_porco: {
    nome: "Minecraft: Porquinho Quadrado",
    render(ctx, p) {
      const { x, y, scale = 1, flip = false, t = 0, acao = 'parado' } = p;
      const swing = (acao === 'andando' || acao === 'correndo') ? Math.sin(t * 12) * 12 : 0;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(flip ? -scale : scale, scale);

      // Pernas curtas
      ctx.fillStyle = '#f472b6';
      ctx.fillRect(-38 + swing, -28, 18, 28);
      ctx.fillRect(20 - swing, -28, 18, 28);

      // Corpo retangular rosa
      ctx.fillStyle = '#f9a8d4';
      ctx.fillRect(-48, -76, 96, 50);

      // Cabeça cúbica
      ctx.fillRect(24, -92, 46, 46);
      // Focinho saltado
      ctx.fillStyle = '#f472b6';
      ctx.fillRect(64, -72, 12, 18);
      // Olho branco e preto
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(52, -82, 10, 8);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(57, -82, 5, 8);

      ctx.restore();
    }
  }
});

// ==========================================
// 3. OBJETOS ESTILO MINECRAFT
// ==========================================
Object.assign(window.ANIM_LIB.objetos, {
  mc_arvore_blocos: {
    nome: "Minecraft: Árvore Quadrada de Carvalho",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);
      const b = 52;

      // Tronco de 3 blocos
      for (let i = 1; i <= 3; i++) {
        drawVoxelBlock(ctx, -b / 2, -b * i, b, null, '#78350f', '#451a03');
      }
      // Copa de folhas quadradas em camadas
      for (let gx = -2; gx <= 2; gx++) {
        drawVoxelBlock(ctx, gx * b - b / 2, -b * 4, b, null, '#16a34a', '#14532d');
      }
      for (let gx = -1; gx <= 1; gx++) {
        drawVoxelBlock(ctx, gx * b - b / 2, -b * 5, b, null, '#22c55e', '#15803d');
      }
      drawVoxelBlock(ctx, -b / 2, -b * 6, b, null, '#4ade80', '#16a34a');
      ctx.restore();
    }
  },

  mc_bau_bancada: {
    nome: "Minecraft: Bancada de Trabalho e Baú",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);
      const b = 58;

      // Crafting Table
      drawVoxelBlock(ctx, -b - 4, -b, b, '#d97706', '#92400e', '#451a03');
      // Baú com fecho prateado
      drawVoxelBlock(ctx, 4, -b * 0.9, b * 0.9, '#b45309', '#78350f', '#451a03');
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(4 + b * 0.38, -b * 0.65, 10, 14);
      ctx.restore();
    }
  },

  mc_portal_nether: {
    nome: "Minecraft: Portal do Nether (Obsidiana e Energia Roxa)",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);
      const b = 46;

      // Energia roxa interna pulsante
      const pulse = Math.sin(performance.now() * 0.008) * 0.15;
      ctx.fillStyle = `rgba(168, 85, 247, ${0.75 + pulse})`;
      ctx.fillRect(-b, -b * 4, b * 2, b * 3);

      // Moldura de Obsidiana (4x5 blocos)
      for (let row = 1; row <= 5; row++) {
        for (let col = -2; col <= 1; col++) {
          if (row === 1 || row === 5 || col === -2 || col === 1) {
            drawVoxelBlock(ctx, col * b, -row * b, b, null, '#1e1b4b', '#090717');
          }
        }
      }
      ctx.restore();
    }
  }
});

// ==========================================
// 4. CLIMA MINECRAFT (PARTÍCULAS QUADRADAS)
// ==========================================
Object.assign(window.ANIM_LIB.climas, {
  mc_particulas_xp: {
    nome: "Minecraft: Orbes de XP e Partículas Quadradas",
    render(ctx, w, h, t) {
      ctx.save();
      for (let i = 0; i < 32; i++) {
        const x = ((i * 79) % 100) / 100 * w + Math.sin(t * 2 + i) * 25;
        const y = h - ((t * (75 + (i % 4) * 20) + i * 63) % h);
        ctx.fillStyle = i % 2 === 0 ? '#a3e635' : '#facc15';
        ctx.fillRect(x, y, 10, 10);
      }
      ctx.restore();
    }
  }
});
