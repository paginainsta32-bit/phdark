/**
 * BIBLIOTECA DOCUMENTÁRIO FLAT (ESTILO AMPULHETA / VETOR HISTÓRICO)
 * Espelhada nas referências visuais: Egito Antigo, Trincheiras, Vikings,
 * Revolução Francesa, Guerra Fria, Idade Média e Peste Negra.
 * Plugue no index.html com: <script src="biblioteca_documentario_flat.js"></script>
 */

window.ANIM_LIB = window.ANIM_LIB || {
  cenarios: {},
  personagens: {},
  objetos: {},
  climas: {}
};

// ==========================================
// 1. CENÁRIOS HISTÓRICOS FLAT VECTOR
// ==========================================
Object.assign(window.ANIM_LIB.cenarios, {
  egito_piramides: {
    nome: "Egito Antigo (Pirâmides e Sol Escaldante)",
    render(ctx, w, h, t) {
      // Céu quente bege/alaranjado
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#d97706');
      sky.addColorStop(0.55, '#fbbf24');
      sky.addColorStop(1, '#fef3c7');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Sol enorme no fundo
      ctx.fillStyle = 'rgba(255, 251, 235, 0.75)';
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.48, Math.min(w, h) * 0.22, 0, Math.PI * 2);
      ctx.fill();

      const groundY = h * 0.78;

      // Pirâmide Secundária (esquerda)
      const p2X = w * 0.26;
      const p2H = h * 0.22;
      ctx.fillStyle = '#d97706';
      ctx.beginPath();
      ctx.moveTo(p2X - p2H, groundY);
      ctx.lineTo(p2X, groundY - p2H);
      ctx.lineTo(p2X + p2H * 0.2, groundY);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#92400e';
      ctx.beginPath();
      ctx.moveTo(p2X, groundY - p2H);
      ctx.lineTo(p2X + p2H, groundY);
      ctx.lineTo(p2X + p2H * 0.2, groundY);
      ctx.closePath();
      ctx.fill();

      // Grande Pirâmide Central (com face iluminada e face sombreada)
      const p1X = w * 0.58;
      const p1H = h * 0.36;
      // Lado iluminado
      ctx.fillStyle = '#f59e0b';
      ctx.beginPath();
      ctx.moveTo(p1X - p1H * 1.1, groundY);
      ctx.lineTo(p1X, groundY - p1H);
      ctx.lineTo(p1X + p1H * 0.18, groundY);
      ctx.closePath();
      ctx.fill();
      // Lado sombreado
      ctx.fillStyle = '#b45309';
      ctx.beginPath();
      ctx.moveTo(p1X, groundY - p1H);
      ctx.lineTo(p1X + p1H * 1.1, groundY);
      ctx.lineTo(p1X + p1H * 0.18, groundY);
      ctx.closePath();
      ctx.fill();

      // Areia do deserto em dunas
      ctx.fillStyle = '#eab308';
      ctx.fillRect(0, groundY, w, h - groundY);
      ctx.fillStyle = '#ca8a04';
      ctx.beginPath();
      ctx.moveTo(0, groundY + 35);
      ctx.quadraticCurveTo(w * 0.5, groundY - 10, w, groundY + 45);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.fill();
    }
  },

  trincheira_guerra: {
    nome: "Trincheira da Primeira Guerra (Sacos de Areia e Arame)",
    render(ctx, w, h, t) {
      // Céu cinza-esverdeado de batalha
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#3f3f37');
      sky.addColorStop(0.65, '#717161');
      sky.addColorStop(1, '#525246');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;

      // Muro de terra da trincheira
      ctx.fillStyle = '#574636';
      ctx.fillRect(0, groundY - 130, w, 130);

      // Arame farpado no topo da trincheira
      ctx.strokeStyle = '#27272a';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(0, groundY - 155);
      ctx.lineTo(w, groundY - 155);
      ctx.stroke();
      for (let bx = 20; bx < w; bx += 55) {
        ctx.beginPath();
        ctx.arc(bx, groundY - 155, 16, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Fileira de sacos de areia empilhados
      ctx.fillStyle = '#a89f81';
      ctx.strokeStyle = '#5c5540';
      ctx.lineWidth = 3;
      for (let row = 0; row < 2; row++) {
        for (let sx = -20 + row * 35; sx < w + 40; sx += 75) {
          const sy = groundY - 135 - row * 24;
          ctx.beginPath();
          ctx.roundRect(sx, sy, 70, 24, 10);
          ctx.fill();
          ctx.stroke();
        }
      }

      // Chão de madeira/lama da trincheira
      ctx.fillStyle = '#3b2f24';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  revolucao_francesa_praca: {
    nome: "Praça da Revolução Francesa (Céu Carmesim e Guilhotina)",
    render(ctx, w, h, t) {
      // Céu dramático vermelho e laranja
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#450a0a');
      sky.addColorStop(0.55, '#991b1b');
      sky.addColorStop(1, '#ea580c');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;

      // Edifícios históricos de Paris ao fundo
      ctx.fillStyle = '#291512';
      ctx.fillRect(w * 0.04, groundY - 290, w * 0.25, 290);
      ctx.fillRect(w * 0.71, groundY - 290, w * 0.25, 290);

      // Bandeira da França gigante na lateral
      const fx = w * 0.76;
      const fy = groundY - 230;
      ctx.fillStyle = '#1d4ed8'; ctx.fillRect(fx, fy, 26, 54);
      ctx.fillStyle = '#ffffff'; ctx.fillRect(fx + 26, fy, 26, 54);
      ctx.fillStyle = '#dc2626'; ctx.fillRect(fx + 52, fy, 26, 54);

      // Plataforma e Guilhotina no centro
      const gx = w * 0.5;
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(gx - 110, groundY - 50, 220, 50); // Palanque
      // Pilares da guilhotina
      ctx.fillRect(gx - 38, groundY - 280, 14, 230);
      ctx.fillRect(gx + 24, groundY - 280, 14, 230);
      ctx.fillRect(gx - 46, groundY - 292, 92, 16);
      // Lâmina diagonal metálica
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.moveTo(gx - 24, groundY - 255);
      ctx.lineTo(gx + 24, groundY - 230);
      ctx.lineTo(gx + 24, groundY - 265);
      ctx.lineTo(gx - 24, groundY - 265);
      ctx.closePath();
      ctx.fill();

      // Chão de pedra
      ctx.fillStyle = '#1c1917';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  guerra_fria_cogumelo: {
    nome: "Guerra Fria (Explosão Nuclear / Horizonte)",
    render(ctx, w, h, t) {
      // Céu azul claro documental
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#0369a1');
      sky.addColorStop(0.7, '#7dd3fc');
      sky.addColorStop(1, '#e0f2fe');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      const cx = w * 0.5;
      const pulse = Math.sin(t * 2) * 8;

      // Nuvem de cogumelo no centro
      ctx.fillStyle = '#fed7aa';
      ctx.fillRect(cx - 32, groundY - 280, 64, 280); // Coluna
      // Anel de choque
      ctx.fillStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.beginPath();
      ctx.ellipse(cx, groundY - 190, 115 + pulse, 22, 0, 0, Math.PI * 2);
      ctx.fill();
      // Topo do cogumelo
      ctx.fillStyle = '#fdba74';
      ctx.beginPath();
      ctx.ellipse(cx, groundY - 300, 155 + pulse, 78, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fb923c';
      ctx.beginPath();
      ctx.ellipse(cx, groundY - 285, 130 + pulse, 45, 0, 0, Math.PI);
      ctx.fill();

      // Chão
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  fiorde_viking: {
    nome: "Costa Viking (Mar Gelado e Montanhas)",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#475569');
      sky.addColorStop(0.65, '#94a3b8');
      sky.addColorStop(1, '#cbd5e1');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      const seaY = groundY - h * 0.18;

      // Montanhas nevadas ao fundo
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.moveTo(0, seaY);
      ctx.lineTo(w * 0.25, seaY - 180);
      ctx.lineTo(w * 0.55, seaY - 90);
      ctx.lineTo(w * 0.85, seaY - 210);
      ctx.lineTo(w, seaY - 110);
      ctx.lineTo(w, seaY);
      ctx.fill();

      // Mar azul profundo
      ctx.fillStyle = '#1e3a8a';
      ctx.fillRect(0, seaY, w, groundY - seaY);

      // Terra/Gramado costeiro
      ctx.fillStyle = '#3f6212';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  castelo_colina_dia: {
    nome: "Idade Média (Castelo na Colina ao Entardecer)",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#4c1d95');
      sky.addColorStop(0.5, '#db2777');
      sky.addColorStop(0.85, '#f59e0b');
      sky.addColorStop(1, '#fef08a');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;

      // Colina verde suave onde fica o castelo
      ctx.fillStyle = '#65a30d';
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.quadraticCurveTo(w * 0.5, groundY - h * 0.28, w, groundY);
      ctx.fill();

      // Castelo claro no topo da colina
      const cx = w * 0.5;
      const topHill = groundY - h * 0.14;
      ctx.fillStyle = '#e7e5e4';
      ctx.fillRect(cx - 110, topHill - 90, 220, 90);
      ctx.fillRect(cx - 130, topHill - 135, 42, 135);
      ctx.fillRect(cx + 88, topHill - 135, 42, 135);
      ctx.fillRect(cx - 32, topHill - 165, 64, 165);

      // Telhados cônicos vermelhos/azuis
      ctx.fillStyle = '#b91c1c';
      const roofs = [[cx - 109, topHill - 135, 24], [cx + 109, topHill - 135, 24], [cx, topHill - 165, 36]];
      roofs.forEach(([rx, ry, rw]) => {
        ctx.beginPath();
        ctx.moveTo(rx - rw, ry);
        ctx.lineTo(rx, ry - 42);
        ctx.lineTo(rx + rw, ry);
        ctx.closePath();
        ctx.fill();
      });

      // Chão verde em primeiro plano
      ctx.fillStyle = '#4d7c0f';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  }
});

// ==========================================
// 2. PERSONAGENS FLAT VECTOR (ESTILO AMPULHETA)
// ==========================================
function drawFlatDocCharacter(ctx, opts) {
  const {
    x, y, scale = 1, flip = false, t = 0, acao = 'parado',
    pele = '#f3c69f', roupa = '#334155', calca = '#1e293b',
    detalhe = '#eab308', tipoChapeu = 'nenhum', barba = false, arma = 'nenhuma'
  } = opts;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -scale : scale, scale);

  let swing = 0;
  let bounce = 0;
  if (acao === 'andando') {
    swing = Math.sin(t * 7);
    bounce = Math.abs(swing) * 7;
  } else if (acao === 'correndo') {
    swing = Math.sin(t * 14) * 1.3;
    bounce = Math.abs(swing) * 14;
  } else {
    bounce = Math.sin(t * 2.5) * 3;
  }

  const hipY = -125 - bounce;
  const shoulderY = hipY - 105;

  // Pernas
  ctx.strokeStyle = calca;
  ctx.lineWidth = 20;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-8, hipY);
  ctx.lineTo(-8 - swing * 38, -62);
  ctx.lineTo(-8 - swing * 45, 0);
  ctx.moveTo(8, hipY);
  ctx.lineTo(8 + swing * 38, -62);
  ctx.lineTo(8 + swing * 45, 0);
  ctx.stroke();

  // Botas escuras
  ctx.fillStyle = '#0f172a';
  ctx.fillRect(-18 - swing * 45, -14, 24, 14);
  ctx.fillRect(0 + swing * 45, -14, 24, 14);

  // Tronco / Uniforme
  ctx.fillStyle = roupa;
  ctx.beginPath();
  ctx.roundRect(-32, shoulderY, 64, 110, 12);
  ctx.fill();

  // Faixa / Cinto / Detalhe do uniforme
  ctx.fillStyle = detalhe;
  ctx.fillRect(-32, hipY - 22, 64, 14);

  // Cabeça redonda estilo Flat Vector
  const headY = shoulderY - 40;
  ctx.fillStyle = pele;
  ctx.beginPath();
  ctx.arc(0, headY, 34, 0, Math.PI * 2);
  ctx.fill();

  // Olhos pontilhados característicos
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(10, headY - 4, 3.8, 0, Math.PI * 2);
  ctx.arc(23, headY - 4, 3.8, 0, Math.PI * 2);
  ctx.fill();

  // Barba / Bigode opcional
  if (barba === 'viking') {
    ctx.fillStyle = '#d97706';
    ctx.beginPath();
    ctx.moveTo(-12, headY + 6);
    ctx.lineTo(28, headY + 6);
    ctx.lineTo(14, headY + 46);
    ctx.lineTo(-4, headY + 42);
    ctx.closePath();
    ctx.fill();
  } else if (barba === 'bigode') {
    ctx.fillStyle = '#1e293b';
    ctx.fillRect(6, headY + 6, 22, 6);
  }

  // Chapéus históricos
  if (tipoChapeu === 'capacete_ww1') {
    ctx.fillStyle = '#4d5d42';
    ctx.beginPath();
    ctx.arc(0, headY - 10, 36, Math.PI, 0);
    ctx.fill();
    ctx.fillRect(-44, headY - 12, 88, 8);
  } else if (tipoChapeu === 'viking') {
    ctx.fillStyle = '#64748b';
    ctx.beginPath();
    ctx.arc(0, headY - 10, 35, Math.PI, 0);
    ctx.fill();
    // Chifres
    ctx.fillStyle = '#f8fafc';
    ctx.beginPath();
    ctx.moveTo(-32, headY - 14);
    ctx.quadraticCurveTo(-55, headY - 35, -42, headY - 52);
    ctx.lineTo(-26, headY - 22);
    ctx.fill();
  } else if (tipoChapeu === 'napoleao') {
    ctx.fillStyle = '#0f172a';
    ctx.beginPath();
    ctx.moveTo(-48, headY - 14);
    ctx.quadraticCurveTo(0, headY - 58, 48, headY - 14);
    ctx.closePath();
    ctx.fill();
  } else if (tipoChapeu === 'farao') {
    ctx.fillStyle = '#1d4ed8';
    ctx.beginPath();
    ctx.moveTo(-38, headY - 20);
    ctx.lineTo(38, headY - 20);
    ctx.lineTo(44, headY + 35);
    ctx.lineTo(-44, headY + 35);
    ctx.closePath();
    ctx.fill();
    ctx.fillStyle = '#facc15';
    ctx.fillRect(-36, headY - 20, 72, 10);
  } else if (tipoChapeu === 'quepe_militar') {
    ctx.fillStyle = '#3f4e32';
    ctx.fillRect(-34, headY - 36, 68, 22);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-28, headY - 16, 64, 7);
  }

  // Braços e Armas
  ctx.strokeStyle = roupa;
  ctx.lineWidth = 16;
  ctx.beginPath();
  if (acao === 'apontando' || arma === 'rifle') {
    ctx.moveTo(6, shoulderY + 22);
    ctx.lineTo(75, shoulderY + 26);
    ctx.stroke();

    if (arma === 'rifle') {
      ctx.fillStyle = '#78350f';
      ctx.fillRect(20, shoulderY + 20, 95, 10);
      ctx.fillStyle = '#334155';
      ctx.fillRect(85, shoulderY + 18, 45, 6);
    }
  } else {
    ctx.moveTo(4, shoulderY + 22);
    ctx.lineTo(-swing * 32, shoulderY + 80);
    ctx.stroke();
  }

  ctx.restore();
}

Object.assign(window.ANIM_LIB.personagens, {
  soldado_trincheira: {
    nome: "Soldado 1ª Guerra (Capacete e Rifle)",
    render(ctx, p) {
      drawFlatDocCharacter(ctx, {
        ...p, roupa: '#576646', calca: '#445036', detalhe: '#78350f',
        tipoChapeu: 'capacete_ww1', arma: 'rifle'
      });
    }
  },
  guerreiro_viking: {
    nome: "Guerreiro Viking (Elmo e Barba Ruiva)",
    render(ctx, p) {
      drawFlatDocCharacter(ctx, {
        ...p, roupa: '#7c2d12', calca: '#451a03', detalhe: '#d97706',
        tipoChapeu: 'viking', barba: 'viking'
      });
    }
  },
  general_napoleao: {
    nome: "General Histórico / Napoleão",
    render(ctx, p) {
      drawFlatDocCharacter(ctx, {
        ...p, roupa: '#1e3a8a', calca: '#f8fafc', detalhe: '#dc2626',
        tipoChapeu: 'napoleao'
      });
    }
  },
  farao_egito: {
    nome: "Faraó do Egito Antigo",
    render(ctx, p) {
      drawFlatDocCharacter(ctx, {
        ...p, pele: '#d99b66', roupa: '#f8fafc', calca: '#f8fafc', detalhe: '#eab308',
        tipoChapeu: 'farao'
      });
    }
  },
  lider_sovietico: {
    nome: "Comandante / Líder Guerra Fria",
    render(ctx, p) {
      drawFlatDocCharacter(ctx, {
        ...p, roupa: '#4d5d42', calca: '#36422e', detalhe: '#dc2626',
        tipoChapeu: 'quepe_militar', barba: 'bigode'
      });
    }
  }
});

// ==========================================
// 3. OBJETOS HISTÓRICOS FLAT VECTOR
// ==========================================
Object.assign(window.ANIM_LIB.objetos, {
  barco_viking: {
    nome: "Drakkar / Barco Viking com Vela Listrada",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(obj.flip ? -s : s, s);

      // Casco de madeira curvado
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.moveTo(-140, -65);
      ctx.quadraticCurveTo(0, -25, 140, -65);
      ctx.lineTo(105, 0);
      ctx.lineTo(-105, 0);
      ctx.closePath();
      ctx.fill();

      // Mastro
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-5, -240, 10, 195);

      // Vela listrada vermelho e branco
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-75, -225, 150, 125);
      ctx.fillStyle = '#dc2626';
      for (let sx = -75; sx < 75; sx += 50) {
        ctx.fillRect(sx, -225, 25, 125);
      }

      // Escudos na lateral do casco
      for (let ex = -75; ex <= 75; ex += 38) {
        ctx.fillStyle = '#eab308';
        ctx.beginPath();
        ctx.arc(ex, -25, 14, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = '#1e293b';
        ctx.beginPath();
        ctx.arc(ex, -25, 6, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  },

  canhao_historico: {
    nome: "Canhão de Batalha Antigo",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(obj.flip ? -s : s, s);

      // Cano de ferro
      ctx.save();
      ctx.translate(0, -45);
      ctx.rotate(-0.2);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-50, -18, 130, 32);
      ctx.restore();

      // Roda de madeira
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.arc(-10, -35, 35, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(-10, -35, 10, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  },

  bandeira_eua_urss: {
    nome: "Mastro com Bandeira Diplomática",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(-5, -330, 10, 330);

      // Bandeira listrada azul e vermelha
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(5, -325, 140, 85);
      ctx.fillStyle = '#ffffff';
      ctx.fillRect(5, -308, 140, 16);
      ctx.fillRect(5, -274, 140, 16);
      ctx.fillStyle = '#1d4ed8';
      ctx.fillRect(5, -325, 62, 46);
      ctx.restore();
    }
  },

  quadro_moldura_ouro: {
    nome: "Quadro Histórico com Moldura Dourada",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y - 260);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      // Moldura dourada
      ctx.fillStyle = '#ca8a04';
      ctx.fillRect(-95, -115, 190, 230);
      ctx.strokeStyle = '#fef08a';
      ctx.lineWidth = 4;
      ctx.strokeRect(-88, -108, 176, 216);

      // Tela interna escura
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-75, -95, 150, 190);
      ctx.restore();
    }
  }
});

// ==========================================
// 4. CLIMAS DE DOCUMENTÁRIO HISTÓRICO
// ==========================================
Object.assign(window.ANIM_LIB.climas, {
  fumaca_batalha: {
    nome: "Fumaça Densa de Campo de Batalha",
    render(ctx, w, h, t) {
      ctx.save();
      for (let i = 0; i < 8; i++) {
        const cx = ((i * 0.16 * w) + t * (18 + i * 3)) % (w + 300) - 150;
        const cy = h * 0.72 + Math.sin(t + i) * 15;
        const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, 160);
        grad.addColorStop(0, 'rgba(120, 113, 108, 0.35)');
        grad.addColorStop(1, 'rgba(120, 113, 108, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, 160, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  },

  tempestade_areia: {
    nome: "Tempestade de Areia (Egito / Deserto)",
    render(ctx, w, h, t) {
      ctx.save();
      ctx.fillStyle = 'rgba(217, 119, 6, 0.16)';
      ctx.fillRect(0, 0, w, h);

      ctx.fillStyle = 'rgba(253, 224, 71, 0.45)';
      for (let i = 0; i < 65; i++) {
        const x = ((i * 47) + t * (450 + (i % 5) * 60)) % w;
        const y = ((i * 83) % h);
        ctx.fillRect(x, y, 14, 2);
      }
      ctx.restore();
    }
  }
});
