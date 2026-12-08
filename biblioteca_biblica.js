/**
 * BIBLIOTECA HISTÓRIAS BÍBLICAS - EXTENSÃO PROCEDURAL
 * Adiciona Mar Vermelho Aberto, Monte Sinai, Templo Antigo,
 * Moisés, Davi, Golias, Jesus, Anjo, Rei Salomão e objetos bíblicos.
 * Plugue no index.html com: <script src="biblioteca_biblica.js"></script>
 */

window.ANIM_LIB = window.ANIM_LIB || {
  cenarios: {},
  personagens: {},
  objetos: {},
  climas: {}
};

// ==========================================
// 1. CENÁRIOS BÍBLICOS ILUSTRADOS
// ==========================================
Object.assign(window.ANIM_LIB.cenarios, {
  mar_vermelho_aberto: {
    nome: "Bíblico: Mar Vermelho Aberto (Muralhas de Água e Caminho Seco)",
    render(ctx, w, h, t) {
      // Céu tempestuoso dourado e azul-escuro
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.78);
      sky.addColorStop(0, '#0f172a');
      sky.addColorStop(0.55, '#1e3a8a');
      sky.addColorStop(1, '#fbbf24');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Feixe de luz divina descendo no centro
      const beam = ctx.createLinearGradient(w * 0.5, 0, w * 0.5, h * 0.78);
      beam.addColorStop(0, 'rgba(254, 249, 195, 0.55)');
      beam.addColorStop(1, 'rgba(254, 249, 195, 0.05)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(w * 0.42, 0);
      ctx.lineTo(w * 0.58, 0);
      ctx.lineTo(w * 0.75, h * 0.78);
      ctx.lineTo(w * 0.25, h * 0.78);
      ctx.closePath();
      ctx.fill();

      const groundY = h * 0.78;
      const wallH = h * 0.44;
      const wave = Math.sin(t * 4) * 10;

      // Muralha de Água Esquerda
      const waterGradL = ctx.createLinearGradient(0, groundY - wallH, w * 0.28, groundY);
      waterGradL.addColorStop(0, '#0284c7');
      waterGradL.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = waterGradL;
      ctx.beginPath();
      ctx.moveTo(0, groundY - wallH);
      ctx.quadraticCurveTo(w * 0.26 + wave, groundY - wallH, w * 0.22, groundY);
      ctx.lineTo(0, groundY);
      ctx.closePath();
      ctx.fill();

      // Espuma branca na borda da muralha esquerda
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.75)';
      ctx.lineWidth = 6;
      ctx.beginPath();
      ctx.moveTo(0, groundY - wallH);
      ctx.quadraticCurveTo(w * 0.26 + wave, groundY - wallH, w * 0.22, groundY);
      ctx.stroke();

      // Muralha de Água Direita
      const waterGradR = ctx.createLinearGradient(w, groundY - wallH, w * 0.72, groundY);
      waterGradR.addColorStop(0, '#0284c7');
      waterGradR.addColorStop(1, '#1e3a8a');
      ctx.fillStyle = waterGradR;
      ctx.beginPath();
      ctx.moveTo(w, groundY - wallH);
      ctx.quadraticCurveTo(w * 0.74 - wave, groundY - wallH, w * 0.78, groundY);
      ctx.lineTo(w, groundY);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(w, groundY - wallH);
      ctx.quadraticCurveTo(w * 0.74 - wave, groundY - wallH, w * 0.78, groundY);
      ctx.stroke();

      // Chão de areia seca entre as águas
      ctx.fillStyle = '#d97706';
      ctx.fillRect(0, groundY, w, h - groundY);
      ctx.fillStyle = '#f59e0b';
      ctx.fillRect(w * 0.22, groundY, w * 0.56, h - groundY);
    }
  },

  monte_sinai: {
    nome: "Bíblico: Monte Sinai (Montanha Rochosa e Nuvens de Glória)",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.78);
      sky.addColorStop(0, '#1e1b4b');
      sky.addColorStop(0.5, '#7c2d12');
      sky.addColorStop(1, '#f59e0b');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;

      // Grande montanha rochosa ao fundo
      ctx.fillStyle = '#451a03';
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(w * 0.35, groundY - h * 0.46);
      ctx.lineTo(w * 0.65, groundY - h * 0.42);
      ctx.lineTo(w, groundY);
      ctx.closePath();
      ctx.fill();

      // Face iluminada da montanha
      ctx.fillStyle = '#78350f';
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.lineTo(w * 0.35, groundY - h * 0.46);
      ctx.lineTo(w * 0.48, groundY);
      ctx.closePath();
      ctx.fill();

      // Luz dourada no topo do Sinai
      const glow = ctx.createRadialGradient(w * 0.35, groundY - h * 0.46, 10, w * 0.35, groundY - h * 0.46, 220);
      glow.addColorStop(0, 'rgba(254, 240, 138, 0.85)');
      glow.addColorStop(1, 'rgba(254, 240, 138, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Chão pedregoso
      ctx.fillStyle = '#291509';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  templo_jerusalem: {
    nome: "Bíblico: Templo Antigo / Colunas Douradas de Jerusalém",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.78);
      sky.addColorStop(0, '#0369a1');
      sky.addColorStop(0.7, '#fde68a');
      sky.addColorStop(1, '#fef3c7');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      // Fachada de pedra clara do templo
      ctx.fillStyle = '#f5f5f4';
      ctx.fillRect(w * 0.12, groundY - h * 0.42, w * 0.76, h * 0.42);
      // Topo dourado
      ctx.fillStyle = '#eab308';
      ctx.fillRect(w * 0.10, groundY - h * 0.45, w * 0.80, 24);

      // Colunas
      ctx.fillStyle = '#d6d3d1';
      [0.2, 0.4, 0.6, 0.8].forEach((cx) => {
        ctx.fillRect(w * cx - 18, groundY - h * 0.42, 36, h * 0.42);
      });

      // Piso de mármore
      ctx.fillStyle = '#e7e5e4';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  monte_calvario: {
    nome: "Bíblico: Monte Calvário ao Entardecer",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.78);
      sky.addColorStop(0, '#1e1b4b');
      sky.addColorStop(0.5, '#991b1b');
      sky.addColorStop(0.85, '#f97316');
      sky.addColorStop(1, '#fde047');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      // Colina escura
      ctx.fillStyle = '#1c1917';
      ctx.beginPath();
      ctx.moveTo(0, groundY);
      ctx.quadraticCurveTo(w * 0.5, groundY - h * 0.16, w, groundY);
      ctx.lineTo(w, h);
      ctx.lineTo(0, h);
      ctx.fill();
    }
  }
});

// ==========================================
// 2. PERSONAGENS BÍBLICOS ARTICULADOS
// ==========================================
function drawBiblicalCharacter(ctx, opts) {
  const {
    x, y, scale = 1, flip = false, t = 0, acao = 'parado',
    alturaMult = 1.0, pele = '#e0ac69',
    tunica = '#f8fafc', manto = '#1d4ed8',
    cabelo = '#451a03', barba = true,
    cajado = false, funda = false, coroa = false, aureola = false, asas = false, armadura = false
  } = opts;

  ctx.save();
  ctx.translate(x, y);
  const s = scale * alturaMult;
  ctx.scale(flip ? -s : s, s);

  let swing = 0;
  let bounce = 0;
  if (acao === 'andando') {
    swing = Math.sin(t * 7);
    bounce = Math.abs(swing) * 6;
  } else if (acao === 'correndo') {
    swing = Math.sin(t * 14) * 1.3;
    bounce = Math.abs(swing) * 12;
  } else if (acao === 'comemorando') {
    bounce = Math.abs(Math.sin(t * 8)) * 16;
  } else {
    bounce = Math.sin(t * 2.5) * 3;
  }

  ctx.save();
  if (acao === 'caido') {
    ctx.rotate(Math.PI / 2);
    ctx.translate(-35, 30);
  }

  const hipY = -125 - bounce;
  const shoulderY = hipY - 105;

  // Asas de Anjo atrás do corpo
  if (asas) {
    const flap = Math.sin(t * 5) * 12;
    ctx.fillStyle = 'rgba(255, 255, 255, 0.92)';
    ctx.beginPath();
    ctx.moveTo(-10, shoulderY + 20);
    ctx.quadraticCurveTo(-115, shoulderY - 80 + flap, -135, shoulderY + 40);
    ctx.quadraticCurveTo(-65, shoulderY + 55, -10, shoulderY + 55);
    ctx.fill();
  }

  // Sandálias e Pés
  ctx.strokeStyle = pele;
  ctx.lineWidth = 16;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-8, -30); ctx.lineTo(-8 - swing * 32, 0);
  ctx.moveTo(8, -30); ctx.lineTo(8 + swing * 32, 0);
  ctx.stroke();

  // Túnica longa bíblica
  ctx.fillStyle = armadura ? '#64748b' : tunica;
  ctx.beginPath();
  ctx.moveTo(-28, shoulderY);
  ctx.lineTo(28, shoulderY);
  ctx.lineTo(42, -16);
  ctx.lineTo(-42, -16);
  ctx.closePath();
  ctx.fill();

  // Manto / Faixa diagonal
  if (manto) {
    ctx.fillStyle = manto;
    ctx.beginPath();
    ctx.moveTo(-26, shoulderY);
    ctx.lineTo(24, shoulderY + 65);
    ctx.lineTo(36, -16);
    ctx.lineTo(-34, -16);
    ctx.closePath();
    ctx.fill();
  }

  // Cabeça
  const headY = shoulderY - 38;
  // Cabelo comprido atrás
  ctx.fillStyle = cabelo;
  ctx.beginPath();
  ctx.roundRect(-32, headY - 14, 52, 68, 18);
  ctx.fill();

  ctx.fillStyle = pele;
  ctx.beginPath();
  ctx.arc(0, headY, 31, 0, Math.PI * 2);
  ctx.fill();

  // Cabelo topo
  ctx.fillStyle = cabelo;
  ctx.beginPath();
  ctx.arc(0, headY - 6, 32, Math.PI, 0.15);
  ctx.fill();

  // Barba
  if (barba) {
    ctx.fillStyle = cabelo;
    ctx.beginPath();
    ctx.moveTo(-10, headY + 8);
    ctx.lineTo(26, headY + 8);
    ctx.lineTo(14, headY + 42);
    ctx.lineTo(-4, headY + 38);
    ctx.closePath();
    ctx.fill();
  }

  // Olhos
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(10, headY - 4, 3.5, 0, Math.PI * 2);
  ctx.arc(22, headY - 4, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Auréola dourada
  if (aureola) {
    ctx.strokeStyle = '#facc15';
    ctx.lineWidth = 5;
    ctx.beginPath();
    ctx.ellipse(0, headY - 44, 26, 7, 0, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Coroa de Salomão
  if (coroa) {
    ctx.fillStyle = '#eab308';
    ctx.beginPath();
    ctx.moveTo(-22, headY - 22);
    ctx.lineTo(-24, headY - 45);
    ctx.lineTo(-8, headY - 32);
    ctx.lineTo(4, headY - 48);
    ctx.lineTo(16, headY - 32);
    ctx.lineTo(28, headY - 45);
    ctx.lineTo(24, headY - 22);
    ctx.closePath();
    ctx.fill();
  }

  // Braços e Cajado / Funda / Lança
  ctx.strokeStyle = tunica;
  ctx.lineWidth = 15;
  ctx.beginPath();
  if (cajado) {
    // Braço erguido segurando cajado de Moisés
    ctx.moveTo(8, shoulderY + 20);
    ctx.lineTo(54, shoulderY - 12);
    ctx.stroke();

    ctx.strokeStyle = '#78350f';
    ctx.lineWidth = 9;
    ctx.beginPath();
    ctx.moveTo(54, 0);
    ctx.lineTo(54, shoulderY - 95);
    ctx.arc(42, shoulderY - 95, 12, 0, Math.PI, true);
    ctx.stroke();
  } else if (funda) {
    // Davi girando a funda acima da cabeça
    const spin = t * 18;
    ctx.moveTo(8, shoulderY + 20);
    ctx.lineTo(35, shoulderY - 45);
    ctx.stroke();

    ctx.strokeStyle = '#92400e';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(35, shoulderY - 45);
    ctx.lineTo(35 + Math.cos(spin) * 42, shoulderY - 45 + Math.sin(spin) * 18);
    ctx.stroke();
  } else if (acao === 'apontando' || acao === 'comemorando') {
    ctx.moveTo(8, shoulderY + 20);
    ctx.lineTo(68, shoulderY - 35);
    ctx.stroke();
  } else {
    ctx.moveTo(4, shoulderY + 20);
    ctx.lineTo(-swing * 28, shoulderY + 75);
    ctx.stroke();
  }

  ctx.restore();
  ctx.restore();
}

Object.assign(window.ANIM_LIB.personagens, {
  moises_cajado: {
    nome: "Bíblico: Moisés com Cajado (Cabelo e Barba Branca)",
    render(ctx, p) {
      drawBiblicalCharacter(ctx, {
        ...p, tunica: '#e7e5e4', manto: '#991b1b', cabelo: '#e2e8f0', barba: true, cajado: true
      });
    }
  },
  jesus_mestre: {
    nome: "Bíblico: Mestre / Túnica Branca e Manto Vermelho",
    render(ctx, p) {
      drawBiblicalCharacter(ctx, {
        ...p, tunica: '#ffffff', manto: '#dc2626', cabelo: '#451a03', barba: true, aureola: true
      });
    }
  },
  davi_pastor: {
    nome: "Bíblico: Jovem Davi com Funda (Atiradeira)",
    render(ctx, p) {
      drawBiblicalCharacter(ctx, {
        ...p, alturaMult: 0.85, tunica: '#d97706', manto: '#78350f', cabelo: '#78350f', barba: false, funda: true
      });
    }
  },
  golias_gigante: {
    nome: "Bíblico: Gigante Golias com Armadura",
    render(ctx, p) {
      drawBiblicalCharacter(ctx, {
        ...p, alturaMult: 1.38, armadura: true, manto: '#7f1d1d', cabelo: '#1c1917', barba: true
      });
    }
  },
  anjo_luz: {
    nome: "Bíblico: Anjo Celestial com Asas e Auréola",
    render(ctx, p) {
      drawBiblicalCharacter(ctx, {
        ...p, tunica: '#ffffff', manto: '#fef08a', cabelo: '#facc15', barba: false, asas: true, aureola: true
      });
    }
  },
  rei_salomao: {
    nome: "Bíblico: Rei Salomão com Coroa e Manto Púrpura",
    render(ctx, p) {
      drawBiblicalCharacter(ctx, {
        ...p, tunica: '#f8fafc', manto: '#6b21a8', cabelo: '#27130a', barba: true, coroa: true
      });
    }
  }
});

// ==========================================
// 3. OBJETOS BÍBLICOS SAGRADOS
// ==========================================
Object.assign(window.ANIM_LIB.objetos, {
  arca_alianca: {
    nome: "Bíblico: Arca da Aliança Dourada",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      // Varas de transporte
      ctx.fillStyle = '#eab308';
      ctx.fillRect(-130, -45, 260, 10);

      // Caixa dourada
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-75, -95, 150, 75);
      ctx.strokeStyle = '#ca8a04';
      ctx.lineWidth = 5;
      ctx.strokeRect(-75, -95, 150, 75);

      // Querubins dourados no topo
      ctx.fillStyle = '#fde047';
      ctx.beginPath();
      ctx.arc(-40, -112, 16, 0, Math.PI * 2);
      ctx.arc(40, -112, 16, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  },

  tabuas_mandamentos: {
    nome: "Bíblico: Tábuas dos Dez Mandamentos",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      const drawTablet = (ox) => {
        ctx.fillStyle = '#94a3b8';
        ctx.beginPath();
        ctx.arc(ox, -95, 34, Math.PI, 0);
        ctx.lineTo(ox + 34, 0);
        ctx.lineTo(ox - 34, 0);
        ctx.closePath();
        ctx.fill();

        // Linhas escritas
        ctx.fillStyle = '#334155';
        for (let ly = -82; ly <= -22; ly += 14) {
          ctx.fillRect(ox - 20, ly, 40, 5);
        }
      };

      drawTablet(-38);
      drawTablet(38);
      ctx.restore();
    }
  },

  sarca_ardente: {
    nome: "Bíblico: Sarça Ardente (Arbusto em Chamas que Não se Consome)",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      // Arbusto verde
      ctx.fillStyle = '#15803d';
      ctx.beginPath();
      ctx.arc(0, -55, 58, 0, Math.PI * 2);
      ctx.arc(-42, -40, 42, 0, Math.PI * 2);
      ctx.arc(42, -40, 42, 0, Math.PI * 2);
      ctx.fill();

      // Chamas vivas ao redor
      const flicker = Math.sin(performance.now() * 0.015) * 12;
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(-45, -55);
      ctx.quadraticCurveTo(0, -165 - flicker, 45, -55);
      ctx.fill();

      ctx.fillStyle = '#fef08a';
      ctx.beginPath();
      ctx.moveTo(-25, -55);
      ctx.quadraticCurveTo(0, -125 + flicker * 0.5, 25, -55);
      ctx.fill();
      ctx.restore();
    }
  },

  tres_cruzes_calvario: {
    nome: "Bíblico: As Três Cruzes no Monte",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      const drawCross = (cx, h, wBar) => {
        ctx.fillStyle = '#09090b';
        ctx.fillRect(cx - 10, -h, 20, h);
        ctx.fillRect(cx - wBar / 2, -h * 0.76, wBar, 18);
      };

      drawCross(-110, 190, 95);
      drawCross(0, 250, 125);
      drawCross(110, 190, 95);
      ctx.restore();
    }
  }
});
