/**
 * BIBLIOTECA COTIDIANO, URBANO & FICÇÃO - EXTENSÃO PROCEDURAL
 * Adiciona cenários do dia a dia (Sala, Escritório, Rua de Dia, Espaço),
 * novos personagens (Policial, Médico, Cientista, Astronauta) e objetos urbanos.
 * Plugue no index.html com: <script src="biblioteca_cotidiano_urbano.js"></script>
 */

window.ANIM_LIB = window.ANIM_LIB || {
  cenarios: {},
  personagens: {},
  objetos: {},
  climas: {}
};

// ==========================================
// 1. CENÁRIOS URBANOS, INTERIORES E ESPAÇO
// ==========================================
Object.assign(window.ANIM_LIB.cenarios, {
  rua_cidade_dia: {
    nome: "Rua Urbana de Dia (Prédios Coloridos e Faixa de Pedestres)",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.78);
      sky.addColorStop(0, '#0284c7');
      sky.addColorStop(1, '#bae6fd');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;

      // Prédios coloridos ao fundo
      const buildings = [
        { x: 0.03, w: 0.22, h: 0.44, color: '#cbd5e1' },
        { x: 0.27, w: 0.20, h: 0.54, color: '#94a3b8' },
        { x: 0.50, w: 0.24, h: 0.38, color: '#e2e8f0' },
        { x: 0.76, w: 0.21, h: 0.48, color: '#cbd5e1' }
      ];

      buildings.forEach((b) => {
        const bx = w * b.x;
        const bw = w * b.w;
        const bh = h * b.h;
        const by = groundY - bh;

        ctx.fillStyle = b.color;
        ctx.fillRect(bx, by, bw, bh);

        // Janelas azuis refletindo o céu
        ctx.fillStyle = '#38bdf8';
        for (let wy = by + 26; wy < groundY - 30; wy += 42) {
          for (let wx = bx + 18; wx < bx + bw - 26; wx += 34) {
            ctx.fillRect(wx, wy, 18, 24);
          }
        }
      });

      // Calçada e Asfalto
      ctx.fillStyle = '#94a3b8';
      ctx.fillRect(0, groundY, w, 24);
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, groundY + 24, w, h - groundY - 24);

      // Faixas brancas da rua
      ctx.fillStyle = '#f8fafc';
      for (let fx = 40; fx < w; fx += 140) {
        ctx.fillRect(fx, groundY + 75, 75, 14);
      }
    }
  },

  sala_estar_casa: {
    nome: "Interior: Sala de Estar (Sofá, Quadro e Luminária)",
    render(ctx, w, h, t) {
      // Parede aconchegante
      const wall = ctx.createLinearGradient(0, 0, 0, h * 0.78);
      wall.addColorStop(0, '#fef3c7');
      wall.addColorStop(1, '#fde68a');
      ctx.fillStyle = wall;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;

      // Rodapé e Piso de Madeira
      ctx.fillStyle = '#78350f';
      ctx.fillRect(0, groundY - 14, w, 14);
      ctx.fillStyle = '#92400e';
      ctx.fillRect(0, groundY, w, h - groundY);

      // Janela com céu azul
      const winX = w * 0.25;
      const winY = h * 0.28;
      ctx.fillStyle = '#7dd3fc';
      ctx.fillRect(winX - 75, winY - 90, 150, 180);
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 10;
      ctx.strokeRect(winX - 75, winY - 90, 150, 180);
      ctx.beginPath();
      ctx.moveTo(winX, winY - 90); ctx.lineTo(winX, winY + 90);
      ctx.moveTo(winX - 75, winY); ctx.lineTo(winX + 75, winY);
      ctx.stroke();

      // Sofá moderno ao fundo
      const sx = w * 0.65;
      ctx.fillStyle = '#1d4ed8';
      ctx.beginPath();
      ctx.roundRect(sx - 150, groundY - 125, 300, 85, 16);
      ctx.fill();
      ctx.fillStyle = '#2563eb';
      ctx.beginPath();
      ctx.roundRect(sx - 165, groundY - 85, 330, 65, 12);
      ctx.fill();
      // Pés do sofá
      ctx.fillStyle = '#451a03';
      ctx.fillRect(sx - 140, groundY - 20, 14, 20);
      ctx.fillRect(sx + 126, groundY - 20, 14, 20);
    }
  },

  escritorio_moderno: {
    nome: "Interior: Escritório / Estúdio de Trabalho",
    render(ctx, w, h, t) {
      ctx.fillStyle = '#1e293b';
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      // Parede dividida em dois tons
      ctx.fillStyle = '#334155';
      ctx.fillRect(0, 0, w, groundY);

      // Mesa de escritório + Monitor
      const dx = w * 0.62;
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(dx - 130, groundY - 110, 260, 16);
      ctx.fillRect(dx - 115, groundY - 94, 16, 94);
      ctx.fillRect(dx + 99, groundY - 94, 16, 94);

      // Tela do computador brilhando
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(dx - 55, groundY - 195, 110, 68);
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 6;
      ctx.strokeRect(dx - 55, groundY - 195, 110, 68);
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(dx - 12, groundY - 127, 24, 17);

      // Piso
      ctx.fillStyle = '#0f172a';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  espaco_planeta: {
    nome: "Espaço Sideral (Planeta Azul, Estrelas e Superfície Lunar)",
    render(ctx, w, h, t) {
      ctx.fillStyle = '#020617';
      ctx.fillRect(0, 0, w, h);

      // Estrelas piscando
      for (let i = 0; i < 65; i++) {
        const sx = ((i * 97) % 100) / 100 * w;
        const sy = ((i * 53) % 100) / 100 * (h * 0.75);
        const alpha = 0.35 + Math.abs(Math.sin(t * 3 + i)) * 0.65;
        ctx.fillStyle = `rgba(255, 255, 255, ${alpha})`;
        ctx.beginPath();
        ctx.arc(sx, sy, (i % 3) + 1.5, 0, Math.PI * 2);
        ctx.fill();
      }

      // Planeta Terra gigante ao fundo
      const px = w * 0.72;
      const py = h * 0.28;
      const pr = Math.min(w, h) * 0.16;
      ctx.save();
      ctx.shadowColor = '#38bdf8';
      ctx.shadowBlur = 45;
      ctx.fillStyle = '#0284c7';
      ctx.beginPath();
      ctx.arc(px, py, pr, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();

      // Continentes verdes no planeta
      ctx.fillStyle = '#22c55e';
      ctx.beginPath();
      ctx.arc(px - pr * 0.25, py - pr * 0.1, pr * 0.42, 0, Math.PI * 2);
      ctx.arc(px + pr * 0.3, py + pr * 0.25, pr * 0.3, 0, Math.PI * 2);
      ctx.fill();

      // Solo lunar com crateras
      const groundY = h * 0.78;
      ctx.fillStyle = '#475569';
      ctx.fillRect(0, groundY, w, h - groundY);
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.ellipse(w * 0.25, groundY + 45, 55, 16, 0, 0, Math.PI * 2);
      ctx.ellipse(w * 0.75, groundY + 65, 70, 20, 0, 0, Math.PI * 2);
      ctx.fill();
    }
  }
});

// ==========================================
// 2. PROFISSIONAIS E PERSONAGENS TEMÁTICOS
// ==========================================
function drawUniformCharacter(ctx, opts) {
  const {
    x, y, scale = 1, flip = false, t = 0, acao = 'parado',
    pele = '#f3c69f', roupa = '#1e3a8a', calca = '#172554',
    tipo = 'policial' // 'policial', 'medico', 'cientista', 'astronauta'
  } = opts;

  ctx.save();
  ctx.translate(x, y);
  ctx.scale(flip ? -scale : scale, scale);

  let swing = 0;
  let bounce = 0;
  if (acao === 'andando') {
    swing = Math.sin(t * 7.5);
    bounce = Math.abs(swing) * 7;
  } else if (acao === 'correndo') {
    swing = Math.sin(t * 14) * 1.3;
    bounce = Math.abs(swing) * 14;
  } else if (acao === 'comemorando') {
    bounce = Math.abs(Math.sin(t * 9)) * 18;
  } else {
    bounce = Math.sin(t * 2.5) * 3;
  }

  const hipY = -125 - bounce;
  const shoulderY = hipY - 105;

  // Pernas
  ctx.strokeStyle = tipo === 'astronauta' ? '#f8fafc' : calca;
  ctx.lineWidth = tipo === 'astronauta' ? 24 : 20;
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.moveTo(-8, hipY);
  ctx.lineTo(-8 - swing * 38, -62);
  ctx.lineTo(-8 - swing * 45, 0);
  ctx.moveTo(8, hipY);
  ctx.lineTo(8 + swing * 38, -62);
  ctx.lineTo(8 + swing * 45, 0);
  ctx.stroke();

  // Mochila espacial (se astronauta)
  if (tipo === 'astronauta') {
    ctx.fillStyle = '#cbd5e1';
    ctx.beginPath();
    ctx.roundRect(-48, shoulderY + 5, 22, 85, 8);
    ctx.fill();
  }

  // Tronco
  ctx.fillStyle = (tipo === 'medico' || tipo === 'cientista' || tipo === 'astronauta') ? '#f8fafc' : roupa;
  ctx.beginPath();
  ctx.roundRect(-30, shoulderY, 60, 110, 14);
  ctx.fill();

  // Detalhes do uniforme
  if (tipo === 'policial') {
    // Distintivo dourado
    ctx.fillStyle = '#facc15';
    ctx.beginPath();
    ctx.arc(14, shoulderY + 32, 7, 0, Math.PI * 2);
    ctx.fill();
  } else if (tipo === 'medico') {
    // Cruz vermelha no jaleco
    ctx.fillStyle = '#ef4444';
    ctx.fillRect(10, shoulderY + 24, 16, 5);
    ctx.fillRect(15.5, shoulderY + 18.5, 5, 16);
  } else if (tipo === 'cientista') {
    // Gravata verde
    ctx.fillStyle = '#16a34a';
    ctx.fillRect(6, shoulderY + 10, 8, 42);
  }

  // Cabeça
  const headY = shoulderY - 38;
  ctx.fillStyle = pele;
  ctx.beginPath();
  ctx.arc(0, headY, 32, 0, Math.PI * 2);
  ctx.fill();

  // Olhos
  ctx.fillStyle = '#0f172a';
  ctx.beginPath();
  ctx.arc(10, headY - 4, 3.5, 0, Math.PI * 2);
  ctx.arc(22, headY - 4, 3.5, 0, Math.PI * 2);
  ctx.fill();

  // Capacete / Quepe / Óculos
  if (tipo === 'policial') {
    ctx.fillStyle = '#1e3a8a';
    ctx.fillRect(-32, headY - 34, 64, 18);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(-24, headY - 16, 62, 6);
  } else if (tipo === 'cientista') {
    // Cabelo arrepiado branco + óculos
    ctx.fillStyle = '#e2e8f0';
    ctx.beginPath();
    ctx.arc(-6, headY - 10, 34, Math.PI * 0.8, Math.PI * 1.9);
    ctx.fill();
    ctx.strokeStyle = '#0f172a';
    ctx.lineWidth = 3;
    ctx.strokeRect(4, headY - 11, 24, 14);
  } else if (tipo === 'astronauta') {
    // Capacete espacial redondo com visor dourado
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 8;
    ctx.beginPath();
    ctx.arc(0, headY, 42, 0, Math.PI * 2);
    ctx.stroke();
    ctx.fillStyle = 'rgba(250, 204, 21, 0.55)';
    ctx.beginPath();
    ctx.arc(12, headY - 2, 26, -Math.PI * 0.45, Math.PI * 0.45);
    ctx.fill();
  }

  // Braços
  ctx.strokeStyle = (tipo === 'medico' || tipo === 'cientista' || tipo === 'astronauta') ? '#f8fafc' : roupa;
  ctx.lineWidth = 16;
  ctx.beginPath();
  if (acao === 'apontando') {
    ctx.moveTo(6, shoulderY + 20);
    ctx.lineTo(80, shoulderY + 20);
  } else if (acao === 'comemorando') {
    ctx.moveTo(6, shoulderY + 20);
    ctx.lineTo(42, shoulderY - 55);
  } else {
    ctx.moveTo(4, shoulderY + 20);
    ctx.lineTo(-swing * 32, shoulderY + 78);
  }
  ctx.stroke();

  ctx.restore();
}

Object.assign(window.ANIM_LIB.personagens, {
  policial_farda: {
    nome: "Policial Uniformizado",
    render(ctx, p) { drawUniformCharacter(ctx, { ...p, tipo: 'policial' }); }
  },
  medico_jaleco: {
    nome: "Médico / Doutor de Jaleco",
    render(ctx, p) { drawUniformCharacter(ctx, { ...p, tipo: 'medico' }); }
  },
  cientista_maluco: {
    nome: "Cientista / Inventor",
    render(ctx, p) { drawUniformCharacter(ctx, { ...p, tipo: 'cientista' }); }
  },
  astronauta_espacial: {
    nome: "Astronauta com Capacete",
    render(ctx, p) { drawUniformCharacter(ctx, { ...p, tipo: 'astronauta' }); }
  }
});

// ==========================================
// 3. OBJETOS URBANOS E ESPACIAIS
// ==========================================
Object.assign(window.ANIM_LIB.objetos, {
  viatura_policia: {
    nome: "Viatura de Polícia com Giroflex Piscando",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(obj.flip ? -s : s, s);

      // Lataria
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.roundRect(-145, -75, 290, 50, 12);
      ctx.fill();
      ctx.fillStyle = '#f8fafc';
      ctx.fillRect(-75, -75, 150, 50);

      // Cabine
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(-85, -75);
      ctx.lineTo(-55, -120);
      ctx.lineTo(65, -120);
      ctx.lineTo(95, -75);
      ctx.closePath();
      ctx.fill();

      // Giroflex vermelho e azul alternando
      const blink = Math.sin(performance.now() * 0.02) > 0;
      ctx.fillStyle = blink ? '#ef4444' : '#3b82f6';
      ctx.fillRect(-12, -134, 28, 14);

      // Rodas
      ctx.fillStyle = '#020617';
      ctx.beginPath();
      ctx.arc(-90, -24, 24, 0, Math.PI * 2);
      ctx.arc(90, -24, 24, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  },

  foguete_espacial: {
    nome: "Foguete Espacial com Propulsão",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      // Chama do motor
      const flame = Math.sin(performance.now() * 0.03) * 18;
      ctx.fillStyle = '#f97316';
      ctx.beginPath();
      ctx.moveTo(-24, -30);
      ctx.lineTo(0, 35 + flame);
      ctx.lineTo(24, -30);
      ctx.fill();

      // Aletas laterais vermelhas
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(-36, -80); ctx.lineTo(-68, -20); ctx.lineTo(-36, -30);
      ctx.moveTo(36, -80); ctx.lineTo(68, -20); ctx.lineTo(36, -30);
      ctx.fill();

      // Corpo branco
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.ellipse(0, -145, 42, 125, 0, 0, Math.PI * 2);
      ctx.fill();

      // Ponta vermelha
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(0, -225, 32, Math.PI, 0);
      ctx.fill();

      // Janela circular
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(0, -155, 18, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
  }
});
