/**
 * BIBLIOTECA AÇÃO DE GUERRA & INFOGRÁFICOS DOCUMENTAIS
 * Adiciona efeitos de combate (tiros, explosões, flechas) e ícones explicativos
 * gigantes para vídeos de curiosidades, história e negócios.
 * Plugue no index.html com: <script src="biblioteca_acao_infograficos.js"></script>
 */

window.ANIM_LIB = window.ANIM_LIB || {
  cenarios: {},
  personagens: {},
  objetos: {},
  climas: {}
};

// ==========================================
// 1. EFEITOS DE COMBATE E AÇÃO (CLIMAS)
// ==========================================
Object.assign(window.ANIM_LIB.climas, {
  tiros_e_explosoes: {
    nome: "Batalha: Tiros Traçantes e Explosões no Chão",
    render(ctx, w, h, t) {
      ctx.save();

      // Rajadas de balas traçantes cruzando a tela
      ctx.strokeStyle = '#fde047';
      ctx.lineWidth = 4;
      for (let i = 0; i < 12; i++) {
        const dir = i % 2 === 0 ? 1 : -1;
        const speed = 1600 + (i % 4) * 300;
        const bx = dir === 1
          ? ((t * speed + i * 210) % (w + 200)) - 100
          : w - (((t * speed + i * 210) % (w + 200)) - 100);
        const by = h * (0.48 + (i % 5) * 0.05);

        ctx.beginPath();
        ctx.moveTo(bx, by);
        ctx.lineTo(bx - dir * 48, by + (i % 3 - 1) * 4);
        ctx.stroke();
      }

      // Explosões periódicas no horizonte
      const blastCycle = (t * 1.4) % 1;
      if (blastCycle < 0.25) {
        const ex = w * (0.25 + (Math.floor(t * 1.4) % 3) * 0.25);
        const ey = h * 0.74;
        const r = blastCycle * 420;
        const grad = ctx.createRadialGradient(ex, ey, 5, ex, ey, r);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.9)');
        grad.addColorStop(0.4, 'rgba(249, 115, 22, 0.75)');
        grad.addColorStop(1, 'rgba(220, 38, 38, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(ex, ey, r, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }
  },

  chuva_de_flechas: {
    nome: "Batalha Medieval: Chuva de Flechas no Céu",
    render(ctx, w, h, t) {
      ctx.save();
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 3;
      for (let i = 0; i < 28; i++) {
        const progress = ((t * 1.1 + i * 0.13) % 1);
        const x = ((i * 67) % 100) / 100 * w + progress * 220;
        const y = progress * (h * 0.82);

        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x - 24, y - 34);
        ctx.stroke();
      }
      ctx.restore();
    }
  }
});

// ==========================================
// 2. OBJETOS INFOGRÁFICOS (PARA DOCUMENTÁRIOS)
// ==========================================
Object.assign(window.ANIM_LIB.objetos, {
  grafico_crescimento: {
    nome: "Infográfico: Gráfico de Barras Subindo",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      const bars = [
        { x: -110, h: 90, color: '#38bdf8' },
        { x: -45,  h: 150, color: '#0ea5e9' },
        { x: 20,   h: 220, color: '#22c55e' },
        { x: 85,   h: 300, color: '#facc15' }
      ];

      bars.forEach((b) => {
        ctx.fillStyle = b.color;
        ctx.beginPath();
        ctx.roundRect(b.x, -b.h, 46, b.h, [8, 8, 0, 0]);
        ctx.fill();
      });

      // Seta diagonal de alta
      ctx.strokeStyle = '#ef4444';
      ctx.lineWidth = 10;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(-120, -110);
      ctx.lineTo(115, -330);
      ctx.stroke();
      ctx.restore();
    }
  },

  interrogacao_gigante: {
    nome: "Infográfico: Ponto de Interrogação Flutuante (Mistério)",
    render(ctx, obj) {
      ctx.save();
      const floatY = Math.sin(performance.now() * 0.005) * 15;
      ctx.translate(obj.x, obj.y - 160 + floatY);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      ctx.fillStyle = '#facc15';
      ctx.font = 'bold 240px system-ui, sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('?', 0, 70);
      ctx.restore();
    }
  },

  relogio_tempo: {
    nome: "Infográfico: Relógio Girando Rápido (Passagem de Tempo)",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y - 190);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      // Aro e mostrador
      ctx.fillStyle = '#f8fafc';
      ctx.beginPath();
      ctx.arc(0, 0, 95, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#0f172a';
      ctx.lineWidth = 12;
      ctx.stroke();

      // Ponteiros girando rápido
      const t = performance.now() * 0.008;
      ctx.lineWidth = 8;
      ctx.lineCap = 'round';
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(t) * 68, Math.sin(t) * 68);
      ctx.moveTo(0, 0);
      ctx.lineTo(Math.cos(t * 0.15) * 45, Math.sin(t * 0.15) * 45);
      ctx.stroke();
      ctx.restore();
    }
  },

  pilha_dinheiro: {
    nome: "Infográfico: Pilha de Ouro e Dinheiro",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      // Notas verdes empilhadas
      ctx.fillStyle = '#16a34a';
      ctx.fillRect(-90, -70, 180, 70);
      ctx.fillStyle = '#22c55e';
      ctx.fillRect(-90, -70, 180, 16);
      // Faixa dourada
      ctx.fillStyle = '#facc15';
      ctx.fillRect(-18, -70, 36, 70);

      // Moedas de ouro ao lado
      for (let i = 0; i < 6; i++) {
        ctx.fillStyle = i % 2 === 0 ? '#eab308' : '#facc15';
        ctx.beginPath();
        ctx.ellipse(115, -10 - i * 14, 28, 9, 0, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
});
