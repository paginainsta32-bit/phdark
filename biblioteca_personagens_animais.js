/**
 * BIBLIOTECA ELENCO & ANIMAIS - EXTENSÃO PROCEDURAL
 * Adiciona mulheres, crianças, idosos, trabalhador rural e animais animados
 * (cachorro, gato, vaca, cavalo e lobo).
 * Plugue no index.html com: <script src="biblioteca_personagens_animais.js"></script>
 */

window.ANIM_LIB = window.ANIM_LIB || {
  cenarios: {},
  personagens: {},
  objetos: {},
  climas: {}
};

// ==========================================
// MOTOR DE HUMANOS VARIADOS (Mulheres, Crianças, Idosos)
// ==========================================
function drawVariedHuman(ctx, opts) {
  const {
    x, y, scale = 1, flip = false, t = 0, acao = 'parado',
    alturaMult = 1.0, // 0.68 para crianças, 1.0 para adultos
    pele = '#f3c69f',
    corRoupa = '#ec4899',
    corSaiaOuCalca = '#1e293b',
    vestido = false,
    estiloCabelo = 'longo', // 'longo', 'coque', 'maria_chiquinha', 'curto', 'careca_grisalho'
    corCabelo = '#3b1d0e',
    bengala = false
  } = opts;

  ctx.save();
  ctx.translate(x, y);
  const finalScale = scale * alturaMult;
  ctx.scale(flip ? -finalScale : finalScale, finalScale);

  let swing = 0;
  let bounce = 0;
  let lean = bengala ? 0.14 : 0;

  if (acao === 'andando') {
    swing = Math.sin(t * 7.5);
    bounce = Math.abs(swing) * 7;
  } else if (acao === 'correndo') {
    swing = Math.sin(t * 14) * 1.35;
    bounce = Math.abs(swing) * 14;
    lean += 0.15;
  } else if (acao === 'comemorando') {
    bounce = Math.abs(Math.sin(t * 9)) * 20;
  } else if (acao === 'assustado') {
    bounce = Math.sin(t * 24) * 3;
    lean = -0.12;
  } else {
    bounce = Math.sin(t * 2.5) * 3;
  }

  const hipY = -125 - bounce;
  const shoulderY = hipY - 102;

  ctx.save();
  if (acao === 'caido') {
    ctx.rotate(Math.PI / 2.1);
    ctx.translate(-35, 25);
  }

  // Pernas
  ctx.strokeStyle = vestido ? pele : corSaiaOuCalca;
  ctx.lineWidth = 17;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-7, hipY);
  ctx.lineTo(-7 - swing * 38, -62);
  ctx.lineTo(-7 - swing * 46, 0);
  ctx.moveTo(7, hipY);
  ctx.lineTo(7 + swing * 38, -62);
  ctx.lineTo(7 + swing * 46, 0);
  ctx.stroke();

  // Sapatos
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.ellipse(-2 - swing * 46, -4, 13, 6, 0, 0, Math.PI * 2);
  ctx.ellipse(12 + swing * 46, -4, 13, 6, 0, 0, Math.PI * 2);
  ctx.fill();

  // Tronco / Vestido
  ctx.save();
  ctx.translate(0, hipY);
  ctx.rotate(lean);

  if (vestido) {
    // Blusa + Saia rodada
    ctx.fillStyle = corRoupa;
    ctx.beginPath();
    ctx.moveTo(-20, -102);
    ctx.lineTo(20, -102);
    ctx.lineTo(42, 38);
    ctx.lineTo(-42, 38);
    ctx.closePath();
    ctx.fill();

    // Cinto
    ctx.fillStyle = 'rgba(0,0,0,0.2)';
    ctx.fillRect(-23, -18, 46, 8);
  } else {
    ctx.fillStyle = corRoupa;
    ctx.beginPath();
    ctx.roundRect(-26, -102, 52, 106, 12);
    ctx.fill();
  }

  // Cabeça
  const headY = -138;
  // Cabelo traseiro (se for longo)
  if (estiloCabelo === 'longo') {
    ctx.fillStyle = corCabelo;
    ctx.beginPath();
    ctx.roundRect(-34, headY - 12, 52, 82, 20);
    ctx.fill();
  }

  ctx.fillStyle = pele;
  ctx.beginPath();
  ctx.arc(0, headY, 31, 0, Math.PI * 2);
  ctx.fill();

  // Cabelo frontal / Coque / Maria-chiquinha
  ctx.fillStyle = corCabelo;
  if (estiloCabelo === 'longo' || estiloCabelo === 'coque') {
    ctx.beginPath();
    ctx.arc(0, headY - 6, 32, Math.PI, 0.15);
    ctx.fill();
    if (estiloCabelo === 'coque') {
      ctx.beginPath();
      ctx.arc(-26, headY - 22, 14, 0, Math.PI * 2);
      ctx.fill();
    }
  } else if (estiloCabelo === 'maria_chiquinha') {
    ctx.beginPath();
    ctx.arc(0, headY - 6, 32, Math.PI, 0.15);
    ctx.fill();
    // Pompons laterais
    ctx.beginPath();
    ctx.arc(-32, headY - 14, 13, 0, Math.PI * 2);
    ctx.arc(24, headY - 24, 11, 0, Math.PI * 2);
    ctx.fill();
  } else if (estiloCabelo === 'curto') {
    ctx.beginPath();
    ctx.arc(-2, headY - 8, 32, Math.PI * 0.95, 0.1);
    ctx.fill();
  } else if (estiloCabelo === 'careca_grisalho') {
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.arc(-16, headY - 4, 16, Math.PI * 0.6, Math.PI * 1.4);
    ctx.fill();
  }

  // Olhos e Sorriso
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(10, headY - 4, 3.5, 0, Math.PI * 2);
  ctx.arc(22, headY - 4, 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.strokeStyle = '#0f172a';
  ctx.lineWidth = 2.5;
  ctx.beginPath();
  if (acao === 'assustado') {
    ctx.arc(15, headY + 10, 5, 0, Math.PI * 2);
  } else {
    ctx.arc(15, headY + 5, 8, 0.15, Math.PI * 0.85);
  }
  ctx.stroke();

  // Braços
  ctx.strokeStyle = pele;
  ctx.lineWidth = 13;
  ctx.beginPath();
  if (acao === 'comemorando') {
    const wave = Math.sin(t * 12) * 15;
    ctx.moveTo(-8, -90);
    ctx.lineTo(-40, -155 + wave);
    ctx.moveTo(8, -90);
    ctx.lineTo(42, -155 - wave);
  } else if (acao === 'apontando') {
    ctx.moveTo(8, -90);
    ctx.lineTo(78, -92);
  } else if (bengala) {
    ctx.moveTo(8, -90);
    ctx.lineTo(36, -42);
    ctx.stroke();
    // Bengala de madeira
    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 7;
    ctx.beginPath();
    ctx.moveTo(36, -46);
    ctx.lineTo(42, 125);
  } else {
    ctx.moveTo(4, -90);
    ctx.lineTo(-swing * 30, -35);
  }
  ctx.stroke();

  ctx.restore();
  ctx.restore();
  ctx.restore();
}

// ==========================================
// MOTOR DE ANIMAIS QUADRÚPEDES ARTICULADOS
// ==========================================
function drawQuadrupedAnimal(ctx, opts) {
  const {
    x, y, scale = 1, flip = false, t = 0, acao = 'parado',
    tipo = 'cachorro' // 'cachorro', 'gato', 'vaca', 'cavalo', 'lobo'
  } = opts;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -scale : scale, scale);

  let swing = 0;
  let bounce = 0;
  if (acao === 'andando') {
    swing = Math.sin(t * 8);
    bounce = Math.abs(swing) * 5;
  } else if (acao === 'correndo') {
    swing = Math.sin(t * 16) * 1.4;
    bounce = Math.abs(swing) * 12;
  } else if (acao === 'comemorando') {
    bounce = Math.abs(Math.sin(t * 10)) * 16;
  }

  // Configurações visuais por espécie
  const specs = {
    cachorro: { bodyW: 95, bodyH: 44, legH: 48, neckH: 25, headR: 22, color: '#b45309', ear: 'caida', tail: 'alegre' },
    gato:     { bodyW: 76, bodyH: 32, legH: 36, neckH: 18, headR: 18, color: '#1e293b', ear: 'pontuda', tail: 'longa' },
    vaca:     { bodyW: 145, bodyH: 68, legH: 65, neckH: 25, headR: 28, color: '#f8fafc', ear: 'chifre', tail: 'vaca' },
    cavalo:   { bodyW: 140, bodyH: 60, legH: 85, neckH: 58, headR: 24, color: '#78350f', ear: 'pontuda', tail: 'crina' },
    lobo:     { bodyW: 108, bodyH: 46, legH: 54, neckH: 28, headR: 23, color: '#475569', ear: 'pontuda', tail: 'reta' }
  };

  const s = specs[tipo] || specs.cachorro;
  const bodyY = -s.legH - s.bodyH * 0.5 - bounce;

  // Rabo animado
  const tailWag = Math.sin(t * (acao === 'comemorando' ? 18 : 6)) * 0.35;
  ctx.save();
  ctx.translate(-s.bodyW * 0.48, bodyY - s.bodyH * 0.2);
  ctx.rotate(tailWag);
  ctx.strokeStyle = tipo === 'cavalo' ? '#1c1917' : s.color;
  ctx.lineWidth = tipo === 'cavalo' ? 12 : 7;
  ctx.lineCap = 'round';
  ctx.beginPath();
  if (s.tail === 'longa') {
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-25, -45, -10, -70);
  } else if (s.tail === 'crina') {
    ctx.moveTo(0, 0);
    ctx.quadraticCurveTo(-25, 25, -20, 65);
  } else {
    ctx.moveTo(0, 0);
    ctx.lineTo(-28, -28);
  }
  ctx.stroke();
  ctx.restore();

  // 4 Pernas articuladas
  ctx.strokeStyle = s.color;
  ctx.lineWidth = tipo === 'vaca' || tipo === 'cavalo' ? 14 : 10;
  ctx.lineCap = 'round';
  const legOffsets = [-s.bodyW * 0.35, -s.bodyW * 0.22, s.bodyW * 0.25, s.bodyW * 0.38];
  legOffsets.forEach((lx, idx) => {
    const dir = idx % 2 === 0 ? 1 : -1;
    ctx.beginPath();
    ctx.moveTo(lx, bodyY + s.bodyH * 0.3);
    ctx.lineTo(lx + swing * 24 * dir, 0);
    ctx.stroke();
  });

  // Tronco
  ctx.fillStyle = s.color;
  ctx.beginPath();
  ctx.roundRect(-s.bodyW / 2, bodyY - s.bodyH / 2, s.bodyW, s.bodyH, s.bodyH * 0.45);
  ctx.fill();

  // Manchas pretas se for Vaca
  if (tipo === 'vaca') {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.arc(-20, bodyY - 8, 18, 0, Math.PI * 2);
    ctx.arc(22, bodyY + 6, 15, 0, Math.PI * 2);
    ctx.arc(0, bodyY - 14, 12, 0, Math.PI * 2);
    ctx.fill();
  }

  // Pescoço e Cabeça
  const headX = s.bodyW * 0.48 + (tipo === 'cavalo' ? 14 : 4);
  const headY = bodyY - s.neckH;

  if (tipo === 'cavalo') {
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.moveTo(s.bodyW * 0.3, bodyY);
    ctx.lineTo(headX, headY);
    ctx.lineTo(headX + 12, headY + 28);
    ctx.lineTo(s.bodyW * 0.48, bodyY + 15);
    ctx.closePath();
    ctx.fill();
  }

  // Cabeça
  ctx.fillStyle = s.color;
  ctx.beginPath();
  if (tipo === 'cavalo' || tipo === 'lobo' || tipo === 'cachorro') {
    ctx.ellipse(headX + 6, headY, s.headR * 1.25, s.headR * 0.85, 0.15, 0, Math.PI * 2);
  } else {
    ctx.arc(headX, headY, s.headR, 0, Math.PI * 2);
  }
  ctx.fill();

  // Focinho rosa da vaca
  if (tipo === 'vaca') {
    ctx.fillStyle = '#fda4af';
    ctx.beginPath();
    ctx.ellipse(headX + 14, headY + 8, 14, 10, 0, 0, Math.PI * 2);
    ctx.fill();
  }

  // Orelhas / Chifres
  if (s.ear === 'pontuda') {
    ctx.fillStyle = s.color;
    ctx.beginPath();
    ctx.moveTo(headX - 8, headY - s.headR * 0.6);
    ctx.lineTo(headX - 4, headY - s.headR * 1.45);
    ctx.lineTo(headX + 6, headY - s.headR * 0.6);
    ctx.fill();
  } else if (s.ear === 'caida') {
    ctx.fillStyle = '#78350f';
    ctx.beginPath();
    ctx.ellipse(headX - 6, headY + 4, 8, 16, 0.2, 0, Math.PI * 2);
    ctx.fill();
  } else if (s.ear === 'chifre') {
    ctx.fillStyle = '#fde047';
    ctx.beginPath();
    ctx.moveTo(headX - 6, headY - s.headR * 0.8);
    ctx.lineTo(headX - 12, headY - s.headR * 1.35);
    ctx.lineTo(headX + 2, headY - s.headR * 0.8);
    ctx.fill();
  }

  // Olho
  ctx.fillStyle = tipo === 'lobo' ? '#facc15' : (tipo === 'gato' ? '#4ade80' : '#0f172a');
  ctx.beginPath();
  ctx.arc(headX + 8, headY - 4, 3.5, 0, Math.PI * 2);
  ctx.fill();

  ctx.restore();
}

// ==========================================
// REGISTRO DOS NOVOS PERSONAGENS E ANIMAIS
// ==========================================
Object.assign(window.ANIM_LIB.personagens, {
  // MULHERES
  mulher_vestido_vermelho: {
    nome: "Mulher de Vestido Vermelho (Cabelo Longo)",
    render(ctx, p) {
      drawVariedHuman(ctx, { ...p, vestido: true, corRoupa: '#e11d48', estiloCabelo: 'longo', corCabelo: '#27130a' });
    }
  },
  mulher_casual_azul: {
    nome: "Mulher Casual (Calça e Coque)",
    render(ctx, p) {
      drawVariedHuman(ctx, { ...p, vestido: false, corRoupa: '#0284c7', corSaiaOuCalca: '#1e293b', estiloCabelo: 'coque', corCabelo: '#78350f' });
    }
  },
  mulher_camponesa: {
    nome: "Mulher Camponesa / Fazendeira",
    render(ctx, p) {
      drawVariedHuman(ctx, { ...p, vestido: true, corRoupa: '#d97706', estiloCabelo: 'coque', corCabelo: '#451a03' });
    }
  },

  // CRIANÇAS
  crianca_menino: {
    nome: "Criança: Menino (Camisa Verde)",
    render(ctx, p) {
      drawVariedHuman(ctx, { ...p, alturaMult: 0.68, vestido: false, corRoupa: '#16a34a', corSaiaOuCalca: '#1d4ed8', estiloCabelo: 'curto', corCabelo: '#451a03' });
    }
  },
  crianca_menina: {
    nome: "Criança: Menina (Vestido Rosa e Maria-Chiquinha)",
    render(ctx, p) {
      drawVariedHuman(ctx, { ...p, alturaMult: 0.66, vestido: true, corRoupa: '#f472b6', estiloCabelo: 'maria_chiquinha', corCabelo: '#713f12' });
    }
  },

  // IDOSO / SÁBIO
  idoso_bengala: {
    nome: "Idoso / Sábio com Bengala",
    render(ctx, p) {
      drawVariedHuman(ctx, { ...p, vestido: false, corRoupa: '#64748b', corSaiaOuCalca: '#334155', estiloCabelo: 'careca_grisalho', bengala: true });
    }
  },

  // ANIMAIS ANIMADOS
  cachorro_caramelo: {
    nome: "Cachorro Caramelo (Abana o Rabo)",
    render(ctx, p) {
      drawQuadrupedAnimal(ctx, { ...p, tipo: 'cachorro' });
    }
  },
  gato_preto: {
    nome: "Gato Preto (Olhos Verdes)",
    render(ctx, p) {
      drawQuadrupedAnimal(ctx, { ...p, tipo: 'gato' });
    }
  },
  vaca_malhada: {
    nome: "Vaca Leiteira Malhada",
    render(ctx, p) {
      drawQuadrupedAnimal(ctx, { ...p, tipo: 'vaca' });
    }
  },
  cavalo_marrom: {
    nome: "Cavalo Marrom Galopando",
    render(ctx, p) {
      drawQuadrupedAnimal(ctx, { ...p, tipo: 'cavalo' });
    }
  },
  lobo_selvagem: {
    nome: "Lobo Selvagem (Olhos Amarelos)",
    render(ctx, p) {
      drawQuadrupedAnimal(ctx, { ...p, tipo: 'lobo' });
    }
  }
});
