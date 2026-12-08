/**
 * BIBLIOTECA ÉPICO ANTIGO & FICÇÃO CIENTÍFICA - EXTENSÃO PROCEDURAL
 * Adiciona Coliseu Romano, Ilha Pirata, Cidade Cyberpunk Neon e Planeta Alienígena,
 * além de Gladiador, Pirata, Ninja, Robô, Alienígena e objetos épicos/sci-fi.
 * Plugue no index.html com: <script src="biblioteca_epico_scifi.js"></script>
 */

window.ANIM_LIB = window.ANIM_LIB || {
  cenarios: {},
  personagens: {},
  objetos: {},
  climas: {}
};

// ==========================================
// 1. CENÁRIOS ÉPICOS & SCI-FI
// ==========================================
Object.assign(window.ANIM_LIB.cenarios, {
  coliseu_romano: {
    nome: "Roma Antiga: Arena do Coliseu com Arcos e Arquibancada",
    render(ctx, w, h, t) {
      // Céu mediterrâneo dourado/azul
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.78);
      sky.addColorStop(0, '#0284c7');
      sky.addColorStop(0.65, '#bae6fd');
      sky.addColorStop(1, '#fef3c7');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      const wallTop = groundY - h * 0.36;

      // Estrutura curva do Coliseu ao fundo
      ctx.fillStyle = '#d6c7b2';
      ctx.fillRect(0, wallTop, w, groundY - wallTop);

      // Sombras de profundidade nos andares
      ctx.fillStyle = '#a89882';
      ctx.fillRect(0, wallTop + (groundY - wallTop) * 0.48, w, 14);
      ctx.fillRect(0, wallTop, w, 18);

      // 3 Fileiras de Arcos Romanos
      const cols = 7;
      const colW = w / cols;
      for (let row = 0; row < 2; row++) {
        const ay = wallTop + 34 + row * ((groundY - wallTop) * 0.48);
        const ah = (groundY - wallTop) * 0.36;
        for (let c = 0; c < cols; c++) {
          const ax = c * colW + colW * 0.5;
          const ar = colW * 0.28;

          // Interior escuro do arco
          ctx.fillStyle = '#44382c';
          ctx.beginPath();
          ctx.arc(ax, ay + ar, ar, Math.PI, 0);
          ctx.lineTo(ax + ar, ay + ah);
          ctx.lineTo(ax - ar, ay + ah);
          ctx.closePath();
          ctx.fill();
        }
      }

      // Areia da arena com marcas de batalha
      ctx.fillStyle = '#eab308';
      ctx.fillRect(0, groundY, w, h - groundY);
      ctx.fillStyle = '#ca8a04';
      ctx.fillRect(0, groundY, w, 16);
    }
  },

  ilha_pirata_tesouro: {
    nome: "Ilha Pirata (Mar Turquesa, Palmeiras e Caverna da Caveira)",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.75);
      sky.addColorStop(0, '#0369a1');
      sky.addColorStop(0.6, '#38bdf8');
      sky.addColorStop(1, '#fef08a');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      const seaY = groundY - h * 0.14;

      // Oceano ao fundo
      ctx.fillStyle = '#0284c7';
      ctx.fillRect(0, seaY, w, groundY - seaY);

      // Rocha em formato de caveira à direita
      const rx = w * 0.76;
      ctx.fillStyle = '#475569';
      ctx.beginPath();
      ctx.arc(rx, groundY - 120, 110, Math.PI, 0);
      ctx.lineTo(rx + 90, groundY);
      ctx.lineTo(rx - 90, groundY);
      ctx.closePath();
      ctx.fill();
      // Olhos e boca da caverna
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(rx - 32, groundY - 115, 22, 0, Math.PI * 2);
      ctx.arc(rx + 32, groundY - 115, 22, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillRect(rx - 35, groundY - 65, 70, 65);

      // Areia da praia
      ctx.fillStyle = '#fde047';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  cidade_cyberpunk: {
    nome: "Futuro Cyberpunk (Arranha-céus Escuros e Letreiros Neon)",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.8);
      sky.addColorStop(0, '#090214');
      sky.addColorStop(0.6, '#1e0b36');
      sky.addColorStop(1, '#3b0764');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;

      // Prédios futuristas com fileiras de neon ciano e magenta
      const towers = [
        { x: 0.04, w: 0.20, h: 0.52, neon: '#ec4899' },
        { x: 0.28, w: 0.22, h: 0.62, neon: '#06b6d4' },
        { x: 0.54, w: 0.18, h: 0.46, neon: '#a855f7' },
        { x: 0.76, w: 0.20, h: 0.58, neon: '#22d3ee' }
      ];

      towers.forEach((tw, idx) => {
        const bx = w * tw.x;
        const bw = w * tw.w;
        const bh = h * tw.h;
        const by = groundY - bh;

        ctx.fillStyle = '#09090b';
        ctx.fillRect(bx, by, bw, bh);

        // Linhas verticais de neon brilhando
        ctx.save();
        ctx.shadowColor = tw.neon;
        ctx.shadowBlur = 20;
        ctx.fillStyle = tw.neon;
        ctx.fillRect(bx + 12, by + 20, 6, bh - 40);
        ctx.fillRect(bx + bw - 18, by + 20, 6, bh - 40);

        // Placa holográfica pulsando
        const pulse = 0.6 + Math.abs(Math.sin(t * 4 + idx)) * 0.4;
        ctx.globalAlpha = pulse;
        ctx.fillRect(bx + 28, by + 65, bw - 56, 36);
        ctx.restore();
      });

      // Chão molhado com reflexo neon
      ctx.fillStyle = '#050508';
      ctx.fillRect(0, groundY, w, h - groundY);
      ctx.fillStyle = 'rgba(236, 72, 153, 0.25)';
      ctx.fillRect(0, groundY, w, 10);
    }
  },

  planeta_alienigena: {
    nome: "Planeta Alienígena (Céu Violeta, Duas Luas e Cristais)",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h * 0.8);
      sky.addColorStop(0, '#1e1b4b');
      sky.addColorStop(0.55, '#6b21a8');
      sky.addColorStop(1, '#c026d3');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Planeta com anéis no céu
      const px = w * 0.30;
      const py = h * 0.24;
      ctx.fillStyle = '#f472b6';
      ctx.beginPath();
      ctx.arc(px, py, 65, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = 'rgba(253, 224, 71, 0.7)';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.ellipse(px, py, 125, 24, -0.25, 0, Math.PI * 2);
      ctx.stroke();

      const groundY = h * 0.78;
      // Cristais brilhantes emergindo do solo
      const crystals = [0.15, 0.45, 0.82];
      crystals.forEach((cxPos, i) => {
        const cx = w * cxPos;
        ctx.fillStyle = i % 2 === 0 ? '#22d3ee' : '#a3e635';
        ctx.beginPath();
        ctx.moveTo(cx - 22, groundY);
        ctx.lineTo(cx - 8, groundY - 120);
        ctx.lineTo(cx + 12, groundY - 90);
        ctx.lineTo(cx + 24, groundY);
        ctx.closePath();
        ctx.fill();
      });

      // Solo alienígena roxo escuro
      ctx.fillStyle = '#2e1065';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  }
});

// ==========================================
// 2. PERSONAGENS ÉPICOS & SCI-FI
// ==========================================
Object.assign(window.ANIM_LIB.personagens, {
  gladiador_romano: {
    nome: "Gladiador / Centurião Romano (Elmo, Gládio e Escudo)",
    render(ctx, p) {
      const { x, y, scale = 1, flip = false, t = 0, acao = 'parado' } = p;
      const swing = (acao === 'andando' || acao === 'correndo') ? Math.sin(t * 9) : 0;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(flip ? -scale : scale, scale);

      // Pernas
      ctx.strokeStyle = '#d99b66';
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-8, -125); ctx.lineTo(-8 - swing * 40, 0);
      ctx.moveTo(8, -125); ctx.lineTo(8 + swing * 40, 0);
      ctx.stroke();

      // Túnica vermelha + Armadura de bronze
      ctx.fillStyle = '#b91c1c';
      ctx.fillRect(-30, -230, 60, 115);
      ctx.fillStyle = '#d97706';
      ctx.fillRect(-28, -230, 56, 75);

      // Cabeça + Elmo Romano com Crista Vermelha
      const headY = -268;
      ctx.fillStyle = '#d99b66';
      ctx.beginPath(); ctx.arc(0, headY, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#b45309';
      ctx.beginPath(); ctx.arc(0, headY - 8, 32, Math.PI, 0); ctx.fill();
      // Crista de penas vermelha
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc(0, headY - 34, 24, Math.PI, 0); ctx.fill();

      // Olhos
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(10, headY - 2, 3.5, 0, Math.PI * 2);
      ctx.arc(22, headY - 2, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Espada Gládio estendida
      ctx.fillStyle = '#e2e8f0';
      ctx.fillRect(28, -195, 78, 10);
      ctx.fillStyle = '#facc15';
      ctx.fillRect(24, -205, 10, 30);

      // Escudo retangular romano (Scutum)
      ctx.fillStyle = '#991b1b';
      ctx.strokeStyle = '#facc15';
      ctx.lineWidth = 5;
      ctx.beginPath();
      ctx.roundRect(-42, -225, 55, 110, 10);
      ctx.fill();
      ctx.stroke();

      ctx.restore();
    }
  },

  pirata_capitao: {
    nome: "Capitão Pirata (Chapéu Tricórnio, Tapa-Olho e Sabre)",
    render(ctx, p) {
      const { x, y, scale = 1, flip = false, t = 0, acao = 'parado' } = p;
      const swing = (acao === 'andando' || acao === 'correndo') ? Math.sin(t * 8) : 0;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(flip ? -scale : scale, scale);

      // Pernas
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 19;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-8, -125); ctx.lineTo(-8 - swing * 38, 0);
      ctx.moveTo(8, -125); ctx.lineTo(8 + swing * 38, 0);
      ctx.stroke();

      // Casaco Pirata Vermelho/Preto
      ctx.fillStyle = '#991b1b';
      ctx.beginPath();
      ctx.moveTo(-34, -110); ctx.lineTo(-26, -230); ctx.lineTo(26, -230); ctx.lineTo(36, -110);
      ctx.closePath();
      ctx.fill();
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-30, -165, 60, 12); // Cinto dourado

      // Cabeça + Chapéu de Pirata
      const headY = -268;
      ctx.fillStyle = '#f3c69f';
      ctx.beginPath(); ctx.arc(0, headY, 31, 0, Math.PI * 2); ctx.fill();

      // Chapéu tricórnio
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.moveTo(-52, headY - 14);
      ctx.quadraticCurveTo(0, headY - 62, 52, headY - 14);
      ctx.closePath();
      ctx.fill();
      // Caveirinha amarela no chapéu
      ctx.fillStyle = '#facc15';
      ctx.beginPath(); ctx.arc(4, headY - 32, 6, 0, Math.PI * 2); ctx.fill();

      // Tapa-olho e olho
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(10, headY - 4, 6, 0, Math.PI * 2); // Tapa-olho
      ctx.arc(23, headY - 4, 3.5, 0, Math.PI * 2);
      ctx.fill();

      // Sabre curvo na mão
      ctx.strokeStyle = '#cbd5e1';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(25, -190);
      ctx.quadraticCurveTo(75, -195, 105, -225);
      ctx.stroke();

      ctx.restore();
    }
  },

  ninja_sombrio: {
    nome: "Ninja Ágil (Máscara e Katana nas Costas)",
    render(ctx, p) {
      const { x, y, scale = 1, flip = false, t = 0, acao = 'parado' } = p;
      const swing = (acao === 'andando' || acao === 'correndo') ? Math.sin(t * 14) * 1.2 : 0;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(flip ? -scale : scale, scale);

      // Katana atravessada nas costas
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 7;
      ctx.beginPath();
      ctx.moveTo(-35, -140);
      ctx.lineTo(35, -295);
      ctx.stroke();

      // Traje Ninja Preto
      ctx.strokeStyle = '#09090b';
      ctx.fillStyle = '#09090b';
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-8, -125); ctx.lineTo(-8 - swing * 42, 0);
      ctx.moveTo(8, -125); ctx.lineTo(8 + swing * 42, 0);
      ctx.stroke();

      ctx.beginPath();
      ctx.roundRect(-26, -230, 52, 110, 12);
      ctx.fill();

      // Faixa vermelha na cintura e na cabeça
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-26, -165, 52, 10);

      const headY = -266;
      ctx.fillStyle = '#09090b';
      ctx.beginPath(); ctx.arc(0, headY, 30, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#dc2626';
      ctx.fillRect(-30, headY - 16, 60, 8);

      // Faixa dos olhos
      ctx.fillStyle = '#f3c69f';
      ctx.fillRect(2, headY - 8, 26, 12);
      ctx.fillStyle = '#0f172a';
      ctx.beginPath();
      ctx.arc(10, headY - 2, 3, 0, Math.PI * 2);
      ctx.arc(22, headY - 2, 3, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  },

  robo_ciborgue: {
    nome: "Robô Futurista / Androide com Visor Neon",
    render(ctx, p) {
      const { x, y, scale = 1, flip = false, t = 0, acao = 'parado' } = p;
      const swing = (acao === 'andando' || acao === 'correndo') ? Math.sin(t * 8) : 0;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(flip ? -scale : scale, scale);

      // Pernas metálicas
      ctx.strokeStyle = '#64748b';
      ctx.lineWidth = 20;
      ctx.beginPath();
      ctx.moveTo(-10, -125); ctx.lineTo(-10 - swing * 36, 0);
      ctx.moveTo(10, -125); ctx.lineTo(10 + swing * 36, 0);
      ctx.stroke();

      // Chassi metálico
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.roundRect(-32, -235, 64, 115, 10);
      ctx.fill();
      // Núcleo de energia ciano no peito
      ctx.fillStyle = '#22d3ee';
      ctx.beginPath(); ctx.arc(8, -190, 12, 0, Math.PI * 2); ctx.fill();

      // Cabeça robótica + Antena + Visor vermelho/ciano
      const headY = -275;
      ctx.fillStyle = '#cbd5e1';
      ctx.beginPath();
      ctx.roundRect(-28, headY - 30, 56, 56, 12);
      ctx.fill();
      ctx.fillRect(-3, headY - 52, 6, 22);
      ctx.fillStyle = '#ef4444';
      ctx.beginPath(); ctx.arc(0, headY - 55, 6, 0, Math.PI * 2); ctx.fill();

      // Visor brilhante
      ctx.fillStyle = '#06b6d4';
      ctx.fillRect(-4, headY - 12, 32, 12);

      ctx.restore();
    }
  },

  alienigena_verde: {
    nome: "Alienígena Clássico (Cabeça Grande e Olhos Pretos)",
    render(ctx, p) {
      const { x, y, scale = 1, flip = false, t = 0, acao = 'parado' } = p;
      const hover = Math.sin(t * 4) * 8;

      ctx.save();
      ctx.translate(x, y - hover);
      ctx.scale(flip ? -scale : scale, scale);

      // Corpo esguio verde-claro
      ctx.strokeStyle = '#84cc16';
      ctx.fillStyle = '#84cc16';
      ctx.lineWidth = 13;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-6, -120); ctx.lineTo(-10, 0);
      ctx.moveTo(6, -120); ctx.lineTo(10, 0);
      ctx.stroke();

      ctx.beginPath();
      ctx.roundRect(-18, -215, 36, 98, 14);
      ctx.fill();

      // Cabeça oval grande
      const headY = -260;
      ctx.beginPath();
      ctx.ellipse(2, headY, 34, 44, 0.1, 0, Math.PI * 2);
      ctx.fill();

      // Olhos negros amendoados grandes
      ctx.fillStyle = '#020617';
      ctx.beginPath();
      ctx.ellipse(8, headY, 8, 15, -0.25, 0, Math.PI * 2);
      ctx.ellipse(24, headY, 8, 15, 0.25, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  }
});

// ==========================================
// 3. OBJETOS ÉPICOS & SCI-FI
// ==========================================
Object.assign(window.ANIM_LIB.objetos, {
  bau_tesouro: {
    nome: "Baú do Tesouro Aberto com Ouro",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      // Base de madeira
      ctx.fillStyle = '#78350f';
      ctx.fillRect(-65, -65, 130, 65);
      // Ouro transbordando
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(0, -65, 52, Math.PI, 0);
      ctx.fill();
      // Tampa aberta atrás
      ctx.fillStyle = '#451a03';
      ctx.fillRect(-65, -105, 130, 35);
      // Detalhes metálicos
      ctx.strokeStyle = '#eab308';
      ctx.lineWidth = 6;
      ctx.strokeRect(-65, -65, 130, 65);
      ctx.restore();
    }
  },

  ovni_disco_voador: {
    nome: "OVNI / Disco Voador com Feixe de Abdução",
    render(ctx, obj) {
      ctx.save();
      const hover = Math.sin(performance.now() * 0.004) * 14;
      ctx.translate(obj.x, obj.y - 340 + hover);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      // Feixe de luz verde abduzindo até o chão
      const beam = ctx.createLinearGradient(0, 15, 0, 340);
      beam.addColorStop(0, 'rgba(74, 222, 128, 0.55)');
      beam.addColorStop(1, 'rgba(74, 222, 128, 0)');
      ctx.fillStyle = beam;
      ctx.beginPath();
      ctx.moveTo(-35, 15);
      ctx.lineTo(35, 15);
      ctx.lineTo(135, 340);
      ctx.lineTo(-135, 340);
      ctx.closePath();
      ctx.fill();

      // Cúpula de vidro
      ctx.fillStyle = '#38bdf8';
      ctx.beginPath();
      ctx.arc(0, -14, 48, Math.PI, 0);
      ctx.fill();

      // Disco metálico
      ctx.fillStyle = '#94a3b8';
      ctx.beginPath();
      ctx.ellipse(0, 0, 125, 28, 0, 0, Math.PI * 2);
      ctx.fill();

      // Luzes coloridas na borda
      const lights = [-80, -30, 30, 80];
      lights.forEach((lx, i) => {
        ctx.fillStyle = i % 2 === 0 ? '#facc15' : '#ec4899';
        ctx.beginPath();
        ctx.arc(lx, 4, 7, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.restore();
    }
  },

  trono_real: {
    nome: "Trono Real de Ouro e Veludo Vermelho",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      // Encosto alto dourado
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.roundRect(-55, -210, 110, 210, [45, 45, 0, 0]);
      ctx.fill();

      // Estofado vermelho
      ctx.fillStyle = '#991b1b';
      ctx.beginPath();
      ctx.roundRect(-40, -190, 80, 130, [35, 35, 0, 0]);
      ctx.fill();

      // Assento e braços
      ctx.fillStyle = '#ca8a04';
      ctx.fillRect(-68, -75, 136, 75);
      ctx.restore();
    }
  }
});
