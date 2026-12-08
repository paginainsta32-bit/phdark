/**
 * BIBLIOTECA HISTÓRIA & DOCUMENTÁRIO - EXTENSÃO PROCEDURAL
 * Plugue no index.html com: <script src="biblioteca_historia.js"></script>
 */

window.ANIM_LIB = window.ANIM_LIB || {
  cenarios: {},
  personagens: {},
  objetos: {},
  climas: {}
};

// ==========================================
// 1. CENÁRIOS HISTÓRICOS & GEOPOLÍTICOS
// ==========================================
Object.assign(window.ANIM_LIB.cenarios, {
  castelo_medieval: {
    nome: "Castelo Medieval ao Entardecer",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#1e1b4b');
      sky.addColorStop(0.55, '#7c2d12');
      sky.addColorStop(0.8, '#d97706');
      sky.addColorStop(1, '#1c1917');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      const cx = w * 0.5;

      // Muralha e Torres em Silhueta
      ctx.fillStyle = '#14110f';
      ctx.fillRect(cx - 240, groundY - 220, 480, 220);
      // Torre esquerda
      ctx.fillRect(cx - 280, groundY - 320, 90, 320);
      // Torre direita
      ctx.fillRect(cx + 190, groundY - 320, 90, 320);
      // Torre central
      ctx.fillRect(cx - 65, groundY - 380, 130, 380);

      // Ameias do castelo
      for (let ax = cx - 280; ax < cx + 280; ax += 30) {
        ctx.fillRect(ax, groundY - 338, 16, 18);
      }

      // Chão
      ctx.fillStyle = '#0c0a09';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  ruinas_imperio: {
    nome: "Colunas Gregas / Ruínas de Império Antigo",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#0f172a');
      sky.addColorStop(0.65, '#334155');
      sky.addColorStop(1, '#0f172a');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      const cols = [0.18, 0.38, 0.62, 0.82];

      cols.forEach((pos, idx) => {
        const x = w * pos;
        const colH = idx === 2 ? 230 : 340; // Uma coluna quebrada
        ctx.fillStyle = '#1e293b';
        ctx.fillRect(x - 24, groundY - colH, 48, colH);
        // Base e capitel
        ctx.fillRect(x - 36, groundY - 22, 72, 22);
        if (idx !== 2) {
          ctx.fillRect(x - 36, groundY - colH - 22, 72, 22);
        }
      });

      ctx.fillStyle = '#090d16';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  mapa_geopolitico: {
    nome: "Fundo de Documentário / Radar Geopolítico",
    render(ctx, w, h, t) {
      ctx.fillStyle = '#070b14';
      ctx.fillRect(0, 0, w, h);

      // Grade cartográfica
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.12)';
      ctx.lineWidth = 2;
      const step = 90;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      // Círculos de radar pulsando no centro
      const cx = w / 2;
      const cy = h * 0.45;
      const maxR = Math.min(w, h) * 0.38;
      for (let i = 1; i <= 3; i++) {
        ctx.strokeStyle = 'rgba(56, 189, 248, 0.25)';
        ctx.beginPath();
        ctx.arc(cx, cy, (maxR / 3) * i, 0, Math.PI * 2);
        ctx.stroke();
      }

      // Linha de varredura girando
      const angle = t * 1.5;
      ctx.strokeStyle = 'rgba(56, 189, 248, 0.65)';
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.moveTo(cx, cy);
      ctx.lineTo(cx + Math.cos(angle) * maxR, cy + Math.sin(angle) * maxR);
      ctx.stroke();

      const groundY = h * 0.78;
      ctx.fillStyle = '#04070d';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  biblioteca_antiga: {
    nome: "Salão de Biblioteca / Estantes de Arquivos",
    render(ctx, w, h, t) {
      ctx.fillStyle = '#140e0a';
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      // Estantes verticais
      ctx.fillStyle = '#0b0705';
      for (let sx = w * 0.1; sx < w * 0.9; sx += w * 0.26) {
        ctx.fillRect(sx, h * 0.15, w * 0.18, groundY - h * 0.15);
        // Prateleiras iluminadas
        ctx.fillStyle = '#291b12';
        for (let py = h * 0.22; py < groundY - 30; py += 55) {
          ctx.fillRect(sx + 10, py, w * 0.18 - 20, 8);
        }
        ctx.fillStyle = '#0b0705';
      }

      ctx.fillStyle = '#080504';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  }
});

// ==========================================
// 2. PERSONAGENS HISTÓRICOS
// ==========================================
Object.assign(window.ANIM_LIB.personagens, {
  imperador_coroa: {
    nome: "Rei / Imperador com Coroa e Manto",
    render(ctx, p) {
      const { x, y, scale = 1, flip = false, t = 0, acao = 'parado' } = p;
      const bounce = Math.sin(t * 2.5) * 2;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(flip ? -scale : scale, scale);

      ctx.fillStyle = '#09090b';
      // Manto real largo
      ctx.beginPath();
      ctx.moveTo(-42, 0);
      ctx.lineTo(-18, -245 - bounce);
      ctx.lineTo(18, -245 - bounce);
      ctx.lineTo(34, 0);
      ctx.closePath();
      ctx.fill();

      // Cabeça
      const headY = -280 - bounce;
      ctx.beginPath();
      ctx.arc(4, headY, 28, 0, Math.PI * 2);
      ctx.fill();

      // Coroa dourada
      ctx.fillStyle = '#eab308';
      ctx.beginPath();
      ctx.moveTo(-20, headY - 22);
      ctx.lineTo(-22, headY - 44);
      ctx.lineTo(-8, headY - 32);
      ctx.lineTo(4, headY - 48);
      ctx.lineTo(16, headY - 32);
      ctx.lineTo(28, headY - 44);
      ctx.lineTo(26, headY - 22);
      ctx.closePath();
      ctx.fill();

      // Olho
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.arc(16, headY - 3, 4, 0, Math.PI * 2);
      ctx.fill();

      if (acao === 'apontando') {
        ctx.strokeStyle = '#09090b';
        ctx.lineWidth = 16;
        ctx.beginPath();
        ctx.moveTo(10, -230);
        ctx.lineTo(95, -235);
        ctx.stroke();
      }

      ctx.restore();
    }
  },

  soldado_escudo: {
    nome: "Guerreiro / Soldado com Escudo e Lança",
    render(ctx, p) {
      const { x, y, scale = 1, flip = false, t = 0, acao = 'parado' } = p;
      const swing = (acao === 'andando' || acao === 'correndo') ? Math.sin(t * 9) : 0;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(flip ? -scale : scale, scale);

      ctx.strokeStyle = '#09090b';
      ctx.fillStyle = '#09090b';
      ctx.lineWidth = 18;
      ctx.lineCap = 'round';

      // Pernas
      ctx.beginPath();
      ctx.moveTo(0, -135);
      ctx.lineTo(-swing * 40, -68);
      ctx.lineTo(-swing * 50, 0);
      ctx.moveTo(0, -135);
      ctx.lineTo(swing * 40, -68);
      ctx.lineTo(swing * 50, 0);
      ctx.stroke();

      // Tronco + Cabeça com Elmo
      ctx.fillRect(-18, -250, 36, 120);
      ctx.beginPath();
      ctx.arc(2, -280, 28, 0, Math.PI * 2);
      ctx.fill();
      // Crista do elmo
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.arc(0, -295, 26, Math.PI, 0);
      ctx.fill();

      // Lança vertical
      ctx.strokeStyle = '#1e293b';
      ctx.lineWidth = 8;
      ctx.beginPath();
      ctx.moveTo(45, 0);
      ctx.lineTo(45, -370);
      ctx.stroke();

      // Escudo redondo
      ctx.fillStyle = '#334155';
      ctx.beginPath();
      ctx.arc(-10, -195, 45, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  },

  lider_discurso: {
    nome: "Líder / Orador de Terno",
    render(ctx, p) {
      const { x, y, scale = 1, flip = false, t = 0, acao = 'parado' } = p;
      const gesture = Math.sin(t * 5) * 18;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(flip ? -scale : scale, scale);

      ctx.fillStyle = '#09090b';
      ctx.strokeStyle = '#09090b';
      ctx.lineWidth = 18;

      // Pernas
      ctx.beginPath();
      ctx.moveTo(-12, -135);
      ctx.lineTo(-14, 0);
      ctx.moveTo(12, -135);
      ctx.lineTo(14, 0);
      ctx.stroke();

      // Paletó
      ctx.fillRect(-24, -250, 48, 120);

      // Gravata branca/vermelha
      ctx.fillStyle = '#dc2626';
      ctx.beginPath();
      ctx.moveTo(4, -245);
      ctx.lineTo(12, -195);
      ctx.lineTo(4, -185);
      ctx.lineTo(-2, -195);
      ctx.closePath();
      ctx.fill();

      // Cabeça
      ctx.fillStyle = '#09090b';
      ctx.beginPath();
      ctx.arc(4, -280, 27, 0, Math.PI * 2);
      ctx.fill();

      // Braço gesticulando
      ctx.lineWidth = 14;
      ctx.beginPath();
      ctx.moveTo(12, -235);
      ctx.lineTo(65, -245 + (acao === 'apontando' ? 0 : gesture));
      ctx.stroke();

      ctx.restore();
    }
  }
});

// ==========================================
// 3. OBJETOS HISTÓRICOS
// ==========================================
Object.assign(window.ANIM_LIB.objetos, {
  bandeira_mastro: {
    nome: "Bandeira Tremulando no Mastro",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      // Mastro
      ctx.fillStyle = '#cbd5e1';
      ctx.fillRect(-5, -340, 10, 340);

      // Tecido da bandeira
      ctx.fillStyle = '#b91c1c';
      ctx.beginPath();
      ctx.moveTo(5, -335);
      ctx.lineTo(145, -320);
      ctx.lineTo(145, -245);
      ctx.lineTo(5, -260);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  },

  podio_discurso: {
    nome: "Pódio / Tribuna com Microfones",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      ctx.fillStyle = '#1e293b';
      ctx.fillRect(-45, -145, 90, 145);
      ctx.fillRect(-58, -155, 116, 14);

      // Microfones
      ctx.strokeStyle = '#94a3b8';
      ctx.lineWidth = 4;
      ctx.beginPath();
      ctx.moveTo(-20, -155);
      ctx.lineTo(-10, -185);
      ctx.moveTo(20, -155);
      ctx.lineTo(10, -185);
      ctx.stroke();
      ctx.restore();
    }
  },

  navio_historico: {
    nome: "Navio / Caravela ao Horizonte",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      ctx.fillStyle = '#09090b';
      // Casco
      ctx.beginPath();
      ctx.moveTo(-130, -55);
      ctx.lineTo(130, -55);
      ctx.lineTo(95, 0);
      ctx.lineTo(-95, 0);
      ctx.closePath();
      ctx.fill();

      // Mastros e Velas
      ctx.fillRect(-4, -220, 8, 165);
      ctx.fillStyle = '#1e293b';
      ctx.beginPath();
      ctx.moveTo(4, -210);
      ctx.quadraticCurveTo(85, -150, 4, -85);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
});

// ==========================================
// 4. CLIMAS DE DOCUMENTÁRIO
// ==========================================
Object.assign(window.ANIM_LIB.climas, {
  cinzas_guerra: {
    nome: "Cinzas Caindo (Guerra / Tragédia)",
    render(ctx, w, h, t) {
      ctx.save();
      ctx.fillStyle = 'rgba(203, 213, 225, 0.45)';
      for (let i = 0; i < 85; i++) {
        const rx = ((i * 53) % 100) / 100;
        const speed = 75 + (i % 4) * 30;
        const x = ((rx * w) + Math.sin(t * 1.8 + i) * 45 + w) % w;
        const y = ((t * speed + i * 61) % h);
        ctx.fillRect(x, y, 5, 3);
      }
      ctx.restore();
    }
  },

  grao_filme_antigo: {
    nome: "Efeito Filme Antigo / Riscos na Tela",
    render(ctx, w, h, t) {
      ctx.save();
      // Tom sépia sutil
      ctx.fillStyle = 'rgba(120, 80, 30, 0.14)';
      ctx.fillRect(0, 0, w, h);

      // Riscos verticais aleatórios por frame
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.18)';
      ctx.lineWidth = 2;
      const scratchX = ((Math.sin(t * 97) + 1) / 2) * w;
      ctx.beginPath();
      ctx.moveTo(scratchX, 0);
      ctx.lineTo(scratchX + 3, h);
      ctx.stroke();
      ctx.restore();
    }
  }
});
