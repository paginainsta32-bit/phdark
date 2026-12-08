/**
 * BIBLIOTECA CORE - MOTOR DE ANIMAÇÃO PROCEDURAL
 * Para criar novas bibliotecas no futuro (ex: biblioteca_medieval.js),
 * basta usar:
 *   window.ANIM_LIB = window.ANIM_LIB || { cenarios:{}, personagens:{}, objetos:{}, climas:{} };
 * e adicionar novas chaves dentro de cada categoria!
 */

window.ANIM_LIB = window.ANIM_LIB || {
  cenarios: {},
  personagens: {},
  objetos: {},
  climas: {}
};

// ==========================================
// 1. CENÁRIOS (Adaptáveis a 9:16 e 16:9)
// ==========================================
Object.assign(window.ANIM_LIB.cenarios, {
  noite_lua: {
    nome: "Noite com Lua Cheia e Montanhas",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#04060d');
      sky.addColorStop(0.65, '#111936');
      sky.addColorStop(1, '#080a12');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Lua
      ctx.save();
      ctx.shadowColor = 'rgba(220, 235, 255, 0.7)';
      ctx.shadowBlur = 70;
      ctx.fillStyle = '#eef4ff';
      ctx.beginPath();
      ctx.arc(w * 0.72, h * 0.22, Math.min(w, h) * 0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Montanhas
      const groundY = h * 0.78;
      ctx.fillStyle = '#0b1021';
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(w * 0.25, groundY - h * 0.16);
      ctx.lineTo(w * 0.55, groundY - h * 0.07);
      ctx.lineTo(w * 0.82, groundY - h * 0.20);
      ctx.lineTo(w, groundY - h * 0.10);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.fill();

      // Chão
      ctx.fillStyle = '#05060a';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  floresta_sombria: {
    nome: "Floresta Sombria com Neblina",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#070b0a');
      sky.addColorStop(0.7, '#14211d');
      sky.addColorStop(1, '#050807');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;

      // Árvores ao fundo (determinísticas)
      ctx.fillStyle = '#090f0d';
      const treePositions = [0.08, 0.22, 0.38, 0.52, 0.68, 0.84, 0.95];
      treePositions.forEach((pos, idx) => {
        const tx = w * pos;
        const tw = 24 + (idx % 3) * 12;
        ctx.fillRect(tx - tw / 2, h * 0.1, tw, groundY);
        // Galhos
        ctx.strokeStyle = '#090f0d';
        ctx.lineWidth = 10;
        ctx.beginPath();
        ctx.moveTo(tx, h * 0.35);
        ctx.lineTo(tx - 70, h * 0.25);
        ctx.moveTo(tx, h * 0.45);
        ctx.lineTo(tx + 80, h * 0.32);
        ctx.stroke();
      });

      // Chão
      ctx.fillStyle = '#040605';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  cidade_distopica: {
    nome: "Cidade Noturna / Prédios em Silhueta",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#090514');
      sky.addColorStop(0.6, '#1e1035');
      sky.addColorStop(1, '#0a0712');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      const buildings = [
        { x: 0.02, w: 0.16, h: 0.42 },
        { x: 0.16, w: 0.18, h: 0.55 },
        { x: 0.36, w: 0.15, h: 0.38 },
        { x: 0.53, w: 0.20, h: 0.60 },
        { x: 0.75, w: 0.22, h: 0.46 }
      ];

      buildings.forEach((b, i) => {
        const bx = w * b.x;
        const bw = w * b.w;
        const bh = h * b.h;
        const by = groundY - bh;

        ctx.fillStyle = '#090812';
        ctx.fillRect(bx, by, bw, bh);

        // Janelas acesas pontuais
        ctx.fillStyle = 'rgba(255, 215, 110, 0.35)';
        for (let wy = by + 30; wy < groundY - 40; wy += 45) {
          for (let wx = bx + 20; wx < bx + bw - 25; wx += 35) {
            if (((wx + wy + i) % 5) === 0) {
              ctx.fillRect(wx, wy, 14, 20);
            }
          }
        }
      });

      ctx.fillStyle = '#050508';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  quarto_escuro: {
    nome: "Interior: Quarto Escuro com Janela",
    render(ctx, w, h, t) {
      ctx.fillStyle = '#0c0d12';
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      // Parede com gradiente de luz vindo da janela
      const winX = w * 0.65;
      const winY = h * 0.25;
      const light = ctx.createRadialGradient(winX, winY, 20, winX, winY, Math.max(w, h) * 0.7);
      light.addColorStop(0, '#26334d');
      light.addColorStop(1, '#090a0f');
      ctx.fillStyle = light;
      ctx.fillRect(0, 0, w, groundY);

      // Janela
      ctx.fillStyle = '#a8c6fa';
      ctx.fillRect(winX - 70, winY - 100, 140, 200);
      ctx.strokeStyle = '#0c0d12';
      ctx.lineWidth = 10;
      ctx.strokeRect(winX - 70, winY - 100, 140, 200);
      ctx.beginPath();
      ctx.moveTo(winX, winY - 100);
      ctx.lineTo(winX, winY + 100);
      ctx.moveTo(winX - 70, winY);
      ctx.lineTo(winX + 70, winY);
      ctx.stroke();

      // Piso de madeira escura
      ctx.fillStyle = '#06070a';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  deserto_crepusculo: {
    nome: "Deserto / Horizonte Crepúsculo Vermelho",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#1a0505');
      sky.addColorStop(0.55, '#6e1414');
      sky.addColorStop(0.8, '#c94a1a');
      sky.addColorStop(1, '#120606');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Sol gigante no horizonte
      ctx.fillStyle = '#ff9e44';
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.68, Math.min(w, h) * 0.16, 0, Math.PI * 2);
      ctx.fill();

      const groundY = h * 0.78;
      ctx.fillStyle = '#140606';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  vazio_abstrato: {
    nome: "Fundo Minimalista Escuro (Foco no Personagem)",
    render(ctx, w, h, t) {
      const grad = ctx.createRadialGradient(w / 2, h * 0.45, 50, w / 2, h * 0.5, Math.max(w, h) * 0.8);
      grad.addColorStop(0, '#1f222e');
      grad.addColorStop(1, '#07080c');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      ctx.strokeStyle = 'rgba(255,255,255,0.15)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(w, groundY);
      ctx.stroke();
    }
  }
});

// ==========================================
// 2. PERSONAGENS ARTICULADOS
// ==========================================
function drawBaseHumanoid(ctx, opts) {
  const {
    x, y, scale = 1, flip = false, t = 0,
    acao = 'parado', corCorpo = '#000000', corOlho = '#ffffff',
    chapeu = false, sobretudo = false, lanterna = false
  } = opts;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -scale : scale, scale);

  let swing = 0;
  let speed = 6;
  let bounce = 0;
  let lean = 0; // inclinação do tronco

  if (acao === 'andando') {
    swing = Math.sin(t * 7);
    bounce = Math.abs(swing) * 8;
    lean = 0.06;
  } else if (acao === 'correndo') {
    swing = Math.sin(t * 14) * 1.4;
    bounce = Math.abs(swing) * 16;
    lean = 0.25;
  } else if (acao === 'assustado') {
    bounce = Math.sin(t * 25) * 3;
    lean = -0.15;
  } else if (acao === 'pensativo') {
    bounce = Math.sin(t * 2) * 2;
    lean = 0.08;
  } else {
    // parado (respiração sutil)
    bounce = Math.sin(t * 2.5) * 3;
  }

  const hipY = -135 - bounce;
  const shoulderY = hipY - 115;

  ctx.strokeStyle = corCorpo;
  ctx.fillStyle = corCorpo;
  ctx.lineCap = 'round';
  ctx.lineWidth = 18;

  // Pernas
  if (acao === 'caido') {
    ctx.rotate(Math.PI / 2.2);
    ctx.translate(-40, 30);
  }

  // Perna trás
  ctx.beginPath();
  ctx.moveTo(0, hipY);
  ctx.lineTo(-swing * 45, -68);
  ctx.lineTo(-swing * 55 - 12, 0);
  ctx.stroke();

  // Perna frente
  ctx.beginPath();
  ctx.moveTo(0, hipY);
  ctx.lineTo(swing * 45, -68);
  ctx.lineTo(swing * 55 + 12, 0);
  ctx.stroke();

  // Tronco
  ctx.save();
  ctx.translate(0, hipY);
  ctx.rotate(lean);

  if (sobretudo) {
    ctx.beginPath();
    ctx.moveTo(-26, 20);
    ctx.lineTo(-14, -115);
    ctx.lineTo(14, -115);
    ctx.lineTo(30, 20);
    ctx.closePath();
    ctx.fill();
  } else {
    ctx.lineWidth = 24;
    ctx.beginPath();
    ctx.moveTo(0, 0);
    ctx.lineTo(0, -115);
    ctx.stroke();
  }

  // Cabeça
  const headY = -150;
  ctx.beginPath();
  ctx.arc(4, headY, 28, 0, Math.PI * 2);
  ctx.fill();

  // Chapéu opcional (detetive / sombrio)
  if (chapeu) {
    ctx.fillRect(-38, headY - 22, 84, 8);
    ctx.fillRect(-20, headY - 46, 48, 25);
  }

  // Olhos brilhantes
  if (corOlho) {
    ctx.fillStyle = corOlho;
    ctx.beginPath();
    if (acao === 'assustado') {
      ctx.arc(16, headY - 3, 6, 0, Math.PI * 2);
    } else {
      ctx.arc(16, headY - 3, 4, 0, Math.PI * 2);
    }
    ctx.fill();
  }

  // Braços
  ctx.strokeStyle = corCorpo;
  ctx.lineWidth = 15;
  if (acao === 'assustado') {
    // Mãos perto do rosto/cabeça
    ctx.beginPath();
    ctx.moveTo(0, -105);
    ctx.lineTo(35, -125);
    ctx.lineTo(25, -150);
    ctx.stroke();
  } else if (acao === 'apontando') {
    // Braço esticado apontando para frente
    ctx.beginPath();
    ctx.moveTo(0, -105);
    ctx.lineTo(85, -105);
    ctx.stroke();
  } else if (lanterna) {
    const handX = 48;
    const handY = -65 + (swing * 5);
    ctx.beginPath();
    ctx.moveTo(0, -105);
    ctx.lineTo(handX, handY);
    ctx.stroke();

    // Feixe de luz da lanterna
    const beam = ctx.createLinearGradient(handX, handY, handX + 420, handY + 30);
    beam.addColorStop(0, 'rgba(255, 245, 190, 0.55)');
    beam.addColorStop(1, 'rgba(255, 245, 190, 0)');
    ctx.fillStyle = beam;
    ctx.beginPath();
    ctx.moveTo(handX, handY - 6);
    ctx.lineTo(handX + 420, handY - 95);
    ctx.lineTo(handX + 420, handY + 145);
    ctx.lineTo(handX, handY + 6);
    ctx.closePath();
    ctx.fill();
  } else {
    // Balanço natural dos braços
    ctx.beginPath();
    ctx.moveTo(0, -105);
    ctx.lineTo(-swing * 35, -45);
    ctx.stroke();
  }

  ctx.restore();
  ctx.restore();
}

Object.assign(window.ANIM_LIB.personagens, {
  protagonista_sobretudo: {
    nome: "Protagonista de Sobretudo (Olhos Brancos)",
    render(ctx, p) {
      drawBaseHumanoid(ctx, { ...p, sobretudo: true, corCorpo: '#050508', corOlho: '#ffffff' });
    }
  },
  investigador_lanterna: {
    nome: "Investigador com Chapéu e Lanterna",
    render(ctx, p) {
      drawBaseHumanoid(ctx, { ...p, sobretudo: true, chapeu: true, lanterna: true, corCorpo: '#050508', corOlho: '#e0f2fe' });
    }
  },
  entidade_sombria: {
    nome: "Entidade Sombria (Olhos Vermelhos)",
    render(ctx, p) {
      drawBaseHumanoid(ctx, { ...p, scale: (p.scale || 1) * 1.15, corCorpo: '#000000', corOlho: '#ff1e1e' });
    }
  },
  stickman_classico: {
    nome: "Stickman Minimalista (Branco)",
    render(ctx, p) {
      drawBaseHumanoid(ctx, { ...p, corCorpo: '#f1f5f9', corOlho: '#0f172a' });
    }
  }
});

// ==========================================
// 3. OBJETOS DE CENA
// ==========================================
Object.assign(window.ANIM_LIB.objetos, {
  poste_luz: {
    nome: "Poste de Luz Antigo",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      ctx.fillStyle = '#07080c';
      ctx.fillRect(-8, -360, 16, 360);
      ctx.fillRect(-25, -15, 50, 15);
      // Luminária
      ctx.beginPath();
      ctx.moveTo(-22, -360);
      ctx.lineTo(22, -360);
      ctx.lineTo(14, -400);
      ctx.lineTo(-14, -400);
      ctx.closePath();
      ctx.fill();

      // Cone de luz
      const cone = ctx.createLinearGradient(0, -360, 0, 0);
      cone.addColorStop(0, 'rgba(255, 230, 150, 0.45)');
      cone.addColorStop(1, 'rgba(255, 230, 150, 0)');
      ctx.fillStyle = cone;
      ctx.beginPath();
      ctx.moveTo(-15, -360);
      ctx.lineTo(15, -360);
      ctx.lineTo(140, 0);
      ctx.lineTo(-140, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  },

  casa_abandonada: {
    nome: "Casa Abandonada (Silhueta)",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      ctx.fillStyle = '#07080d';
      ctx.fillRect(-160, -240, 320, 240);
      // Telhado
      ctx.beginPath();
      ctx.moveTo(-190, -240);
      ctx.lineTo(0, -370);
      ctx.lineTo(190, -240);
      ctx.closePath();
      ctx.fill();

      // Janela iluminada
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-90, -170, 45, 55);
      // Porta
      ctx.fillStyle = '#18181b';
      ctx.fillRect(20, -120, 55, 120);
      ctx.restore();
    }
  },

  lapide: {
    nome: "Lápide / Túmulo",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      ctx.fillStyle = '#11131a';
      ctx.beginPath();
      ctx.arc(0, -85, 35, Math.PI, 0);
      ctx.lineTo(35, 0);
      ctx.lineTo(-35, 0);
      ctx.closePath();
      ctx.fill();
      ctx.fillRect(-45, -14, 90, 14);
      ctx.restore();
    }
  },

  carro_silhueta: {
    nome: "Carro Estacionado com Faróis",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(obj.flip ? -s : s, s);

      ctx.fillStyle = '#06070a';
      // Lataria
      ctx.beginPath();
      ctx.moveTo(-150, -25);
      ctx.lineTo(-140, -75);
      ctx.lineTo(-80, -80);
      ctx.lineTo(-40, -125);
      ctx.lineTo(60, -125);
      ctx.lineTo(105, -75);
      ctx.lineTo(155, -65);
      ctx.lineTo(155, -25);
      ctx.closePath();
      ctx.fill();

      // Rodas
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(-95, -25, 26, 0, Math.PI * 2);
      ctx.arc(95, -25, 26, 0, Math.PI * 2);
      ctx.fill();

      // Farol dianteiro
      const beam = ctx.createLinearGradient(155, -50, 460, -20);
      beam.addColorStop(0, 'rgba(255, 250, 210, 0.6)');
      beam.addColorStop(1, 'rgba(255, 250, 210, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(155, -55);
      ctx.lineTo(460, -110);
      ctx.lineTo(460, 20);
      ctx.lineTo(155, -40);
      ctx.closePath();
      ctx.fill();

      ctx.restore();
    }
  }
});

// ==========================================
// 4. EFEITOS DE CLIMA E ATMOSFERA
// ==========================================
const rainDrops = Array.from({ length: 220 }, () => ({
  rx: Math.random(),
  ry: Math.random(),
  len: 18 + Math.random() * 28,
  spd: 0.7 + Math.random() * 0.6
}));

const dustParticles = Array.from({ length: 90 }, () => ({
  rx: Math.random(),
  ry: Math.random(),
  r: 1.5 + Math.random() * 3,
  spd: 0.05 + Math.random() * 0.08
}));

Object.assign(window.ANIM_LIB.climas, {
  limpo: {
    nome: "Sem Efeito Climático",
    render() {}
  },
  chuva: {
    nome: "Chuva Intensa",
    render(ctx, w, h, t) {
      ctx.save();
      ctx.strokeStyle = 'rgba(190, 215, 245, 0.28)';
      ctx.lineWidth = 2;
      ctx.beginPath();
      for (const d of rainDrops) {
        const x = ((d.rx * w) - (t * 140 * d.spd) % w + w) % w;
        const y = ((d.ry * h) + (t * 1100 * d.spd)) % h;
        ctx.moveTo(x, y);
        ctx.lineTo(x - 5, y + d.len);
      }
      ctx.stroke();
      ctx.restore();
    }
  },
  neblina: {
    nome: "Neblina Rasteira",
    render(ctx, w, h, t) {
      ctx.save();
      const offset = Math.sin(t * 0.7) * 80;
      const fog = ctx.createLinearGradient(0, h * 0.62, 0, h * 0.88);
      fog.addColorStop(0, 'rgba(200, 215, 230, 0)');
      fog.addColorStop(0.5, 'rgba(200, 215, 230, 0.22)');
      fog.addColorStop(1, 'rgba(200, 215, 230, 0.05)');
      ctx.fillStyle = fog;
      ctx.fillRect(-100 + offset, h * 0.62, w + 200, h * 0.26);
      ctx.restore();
    }
  },
  poeira_misterio: {
    nome: "Partículas Flutuantes (Mistério)",
    render(ctx, w, h, t) {
      ctx.save();
      ctx.fillStyle = 'rgba(255, 235, 180, 0.35)';
      for (const p of dustParticles) {
        const x = ((p.rx * w) + Math.sin(t + p.ry * 10) * 30 + w) % w;
        const y = ((p.ry * h) - (t * 45 * p.spd) % h + h) % h;
        ctx.beginPath();
        ctx.arc(x, y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
});
