/**
 * BIBLIOTECA TERROR & SUSPENSE - EXTENSÃO PROCEDURAL
 * Plugue no index.html com: <script src="biblioteca_terror.js"></script>
 */

window.ANIM_LIB = window.ANIM_LIB || {
  cenarios: {},
  personagens: {},
  objetos: {},
  climas: {}
};

// ==========================================
// 1. CENÁRIOS DE TERROR & SUSPENSE
// ==========================================
Object.assign(window.ANIM_LIB.cenarios, {
  cemiterio_neblina: {
    nome: "Cemitério Antigo com Grades e Cruzes",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#040608');
      sky.addColorStop(0.6, '#131b24');
      sky.addColorStop(1, '#050709');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      // Lua pálida atrás das nuvens
      ctx.fillStyle = 'rgba(210, 225, 240, 0.25)';
      ctx.beginPath();
      ctx.arc(w * 0.28, h * 0.24, Math.min(w, h) * 0.11, 0, Math.PI * 2);
      ctx.fill();

      const groundY = h * 0.78;

      // Grade de ferro ao fundo
      ctx.strokeStyle = '#090c10';
      ctx.lineWidth = 6;
      const barSpacing = 48;
      for (let gx = 0; gx <= w; gx += barSpacing) {
        ctx.beginPath();
        ctx.moveTo(gx, groundY - 150);
        ctx.lineTo(gx, groundY);
        ctx.stroke();
        // Ponta de lança
        ctx.beginPath();
        ctx.moveTo(gx - 6, groundY - 150);
        ctx.lineTo(gx, groundY - 168);
        ctx.lineTo(gx + 6, groundY - 150);
        ctx.fill();
      }
      ctx.fillRect(0, groundY - 130, w, 8);
      ctx.fillRect(0, groundY - 40, w, 8);

      // Chão
      ctx.fillStyle = '#040507';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  estrada_deserta: {
    nome: "Estrada Deserta Noturna em Perspectiva",
    render(ctx, w, h, t) {
      const sky = ctx.createLinearGradient(0, 0, 0, h);
      sky.addColorStop(0, '#020308');
      sky.addColorStop(0.55, '#0f1629');
      sky.addColorStop(1, '#06070a');
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      ctx.fillStyle = '#07090f';
      ctx.fillRect(0, groundY - 60, w, h - groundY + 60);

      // Asfalto e faixa tracejada animada
      ctx.fillStyle = '#11141d';
      ctx.fillRect(0, groundY, w, h - groundY);

      ctx.fillStyle = '#eab308';
      const dashW = 70;
      const gap = 110;
      const offset = (t * 280) % (dashW + gap);
      for (let x = -offset; x < w; x += dashW + gap) {
        ctx.fillRect(x, groundY + (h - groundY) * 0.35, dashW, 10);
      }
    }
  },

  corredor_hospital: {
    nome: "Corredor de Hospital Abandonado (Luz Piscando)",
    render(ctx, w, h, t) {
      // Efeito de lâmpada fluorescente falhando
      const flicker = Math.sin(t * 27) * Math.cos(t * 13) > 0.65 ? 0.35 : 1;

      ctx.fillStyle = '#090b0e';
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;
      // Paredes em perspectiva
      ctx.fillStyle = `rgba(30, 41, 45, ${flicker})`;
      ctx.fillRect(0, 0, w, groundY);

      // Porta dupla no fundo
      const doorW = Math.min(w * 0.35, 260);
      const doorH = h * 0.42;
      const dx = (w - doorW) / 2;
      const dy = groundY - doorH;

      ctx.fillStyle = '#0f171a';
      ctx.fillRect(dx, dy, doorW, doorH);
      ctx.strokeStyle = '#040607';
      ctx.lineWidth = 8;
      ctx.strokeRect(dx, dy, doorW, doorH);
      ctx.beginPath();
      ctx.moveTo(w / 2, dy);
      ctx.lineTo(w / 2, groundY);
      ctx.stroke();

      // Visores das portas
      ctx.fillStyle = `rgba(148, 195, 190, ${0.4 * flicker})`;
      ctx.fillRect(dx + 25, dy + 40, doorW / 2 - 45, 90);
      ctx.fillRect(w / 2 + 20, dy + 40, doorW / 2 - 45, 90);

      // Luminária no teto
      ctx.fillStyle = `rgba(220, 255, 245, ${0.85 * flicker})`;
      ctx.fillRect(w / 2 - 90, h * 0.12, 180, 14);

      // Piso
      ctx.fillStyle = '#060809';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  },

  laboratorio_secreto: {
    nome: "Laboratório Secreto com Cápsulas",
    render(ctx, w, h, t) {
      ctx.fillStyle = '#060a0f';
      ctx.fillRect(0, 0, w, h);

      const groundY = h * 0.78;

      // Cápsulas de vidro brilhando em verde/ciano ao fundo
      const pods = [0.22, 0.5, 0.78];
      pods.forEach((px, idx) => {
        const x = w * px;
        const pw = 110;
        const ph = 320;
        const py = groundY - ph - 30;

        const glow = ctx.createLinearGradient(x, py, x, py + ph);
        glow.addColorStop(0, 'rgba(16, 185, 129, 0.15)');
        glow.addColorStop(0.5, 'rgba(16, 185, 129, 0.45)');
        glow.addColorStop(1, 'rgba(16, 185, 129, 0.15)');

        ctx.fillStyle = glow;
        ctx.fillRect(x - pw / 2, py, pw, ph);
        ctx.strokeStyle = '#1e293b';
        ctx.lineWidth = 8;
        ctx.strokeRect(x - pw / 2, py, pw, ph);

        // Bolhas subindo na cápsula
        ctx.fillStyle = 'rgba(167, 243, 208, 0.5)';
        const by = py + ph - ((t * 60 + idx * 90) % (ph - 20));
        ctx.beginPath();
        ctx.arc(x - 15, by, 5, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.fillStyle = '#030508';
      ctx.fillRect(0, groundY, w, h - groundY);
    }
  }
});

// ==========================================
// 2. PERSONAGENS DE TERROR
// ==========================================
Object.assign(window.ANIM_LIB.personagens, {
  criatura_esguia: {
    nome: "Criatura Esguia de Braços Longos",
    render(ctx, p) {
      const { x, y, scale = 1, flip = false, t = 0, acao = 'parado' } = p;
      ctx.save();
      ctx.translate(x, y);
      ctx.scale(flip ? -scale : scale, scale);

      const twitch = Math.sin(t * 22) * 3;
      const walk = acao === 'andando' || acao === 'correndo' ? Math.sin(t * 9) : 0;

      ctx.strokeStyle = '#000000';
      ctx.fillStyle = '#000000';
      ctx.lineCap = 'round';
      ctx.lineWidth = 12;

      // Pernas muito longas
      ctx.beginPath();
      ctx.moveTo(0, -190);
      ctx.lineTo(-walk * 40 - 15, -95);
      ctx.lineTo(-walk * 50 - 10, 0);
      ctx.moveTo(0, -190);
      ctx.lineTo(walk * 40 + 15, -95);
      ctx.lineTo(walk * 50 + 10, 0);
      ctx.stroke();

      // Tronco curvado
      ctx.lineWidth = 16;
      ctx.beginPath();
      ctx.moveTo(0, -190);
      ctx.quadraticCurveTo(25, -260, 15 + twitch, -320);
      ctx.stroke();

      // Cabeça alongada
      ctx.beginPath();
      ctx.ellipse(22 + twitch, -345, 22, 30, 0.2, 0, Math.PI * 2);
      ctx.fill();

      // Olhos amarelos brilhantes
      ctx.fillStyle = '#facc15';
      ctx.beginPath();
      ctx.arc(34 + twitch, -348, 4, 0, Math.PI * 2);
      ctx.fill();

      // Braços longos quase tocando o chão
      ctx.strokeStyle = '#000000';
      ctx.lineWidth = 10;
      ctx.beginPath();
      ctx.moveTo(15, -305);
      ctx.lineTo(45, -170);
      ctx.lineTo(35 + walk * 25, -35);
      ctx.stroke();

      ctx.restore();
    }
  },

  fantasma_flutuante: {
    nome: "Espectro / Fantasma Flutuante",
    render(ctx, p) {
      const { x, y, scale = 1, flip = false, t = 0 } = p;
      const floatY = Math.sin(t * 3) * 18;

      ctx.save();
      ctx.translate(x, y - 40 + floatY);
      ctx.scale(flip ? -scale : scale, scale);

      const grad = ctx.createLinearGradient(0, -310, 0, 0);
      grad.addColorStop(0, 'rgba(226, 232, 240, 0.85)');
      grad.addColorStop(0.7, 'rgba(148, 163, 184, 0.35)');
      grad.addColorStop(1, 'rgba(148, 163, 184, 0)');

      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(0, -260, 36, Math.PI, 0);
      ctx.lineTo(55, -20);
      ctx.quadraticCurveTo(20, -50, 0, -10);
      ctx.quadraticCurveTo(-20, -50, -55, -20);
      ctx.closePath();
      ctx.fill();

      // Olhos ocos escuros
      ctx.fillStyle = '#020617';
      ctx.beginPath();
      ctx.ellipse(12, -262, 5, 8, 0, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    }
  },

  figura_encapuzada: {
    nome: "Figura Encapuzada (Ceifador / Cultista)",
    render(ctx, p) {
      const { x, y, scale = 1, flip = false, t = 0, acao = 'parado' } = p;
      const sway = Math.sin(t * 2.5) * 4;

      ctx.save();
      ctx.translate(x, y);
      ctx.scale(flip ? -scale : scale, scale);

      ctx.fillStyle = '#030305';
      // Manto longo até o chão
      ctx.beginPath();
      ctx.moveTo(-45, 0);
      ctx.lineTo(-22, -240);
      ctx.lineTo(22, -240);
      ctx.lineTo(48, 0);
      ctx.closePath();
      ctx.fill();

      // Capuz pontudo
      ctx.beginPath();
      ctx.arc(4, -268, 32, 0, Math.PI * 2);
      ctx.moveTo(-25, -270);
      ctx.lineTo(-15 + sway, -315);
      ctx.lineTo(25, -280);
      ctx.fill();

      // Olhos vermelhos brilhantes sob o capuz
      ctx.fillStyle = '#ef4444';
      ctx.beginPath();
      ctx.arc(16, -268, 4, 0, Math.PI * 2);
      ctx.fill();

      if (acao === 'apontando') {
        ctx.strokeStyle = '#030305';
        ctx.lineWidth = 14;
        ctx.beginPath();
        ctx.moveTo(10, -220);
        ctx.lineTo(95, -220);
        ctx.stroke();
      }

      ctx.restore();
    }
  }
});

// ==========================================
// 3. OBJETOS DE TERROR
// ==========================================
Object.assign(window.ANIM_LIB.objetos, {
  cruz_madeira: {
    nome: "Cruz de Madeira Inclinada",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);
      ctx.rotate(0.08);

      ctx.fillStyle = '#090a0f';
      ctx.fillRect(-10, -180, 20, 180);
      ctx.fillRect(-55, -135, 110, 18);
      ctx.restore();
    }
  },

  espelho_antigo: {
    nome: "Espelho Antigo de Corpo Inteiro",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      // Moldura
      ctx.fillStyle = '#18181b';
      ctx.beginPath();
      ctx.ellipse(0, -150, 58, 130, 0, 0, Math.PI * 2);
      ctx.fill();

      // Vidro reflexivo
      const glass = ctx.createLinearGradient(-40, -260, 40, -40);
      glass.addColorStop(0, '#64748b');
      glass.addColorStop(0.5, '#1e293b');
      glass.addColorStop(1, '#475569');
      ctx.fillStyle = glass;
      ctx.beginPath();
      ctx.ellipse(0, -150, 46, 115, 0, 0, Math.PI * 2);
      ctx.fill();

      // Base
      ctx.fillStyle = '#09090b';
      ctx.fillRect(-50, -16, 100, 16);
      ctx.restore();
    }
  },

  caixao: {
    nome: "Caixão de Madeira",
    render(ctx, obj) {
      ctx.save();
      ctx.translate(obj.x, obj.y);
      const s = obj.scale || 1;
      ctx.scale(s, s);

      ctx.fillStyle = '#140c08';
      ctx.beginPath();
      ctx.moveTo(-110, 0);
      ctx.lineTo(-125, -45);
      ctx.lineTo(-65, -75);
      ctx.lineTo(85, -75);
      ctx.lineTo(125, -40);
      ctx.lineTo(110, 0);
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    }
  }
});

// ==========================================
// 4. CLIMAS DE TERROR
// ==========================================
Object.assign(window.ANIM_LIB.climas, {
  tempestade_raios: {
    nome: "Tempestade com Relâmpagos",
    render(ctx, w, h, t) {
      // Flash de relâmpago periódico
      const cycle = t % 3.5;
      if (cycle > 2.8 && cycle < 2.95) {
        ctx.fillStyle = 'rgba(225, 240, 255, 0.38)';
        ctx.fillRect(0, 0, w, h);

        // Raio desenhado
        ctx.strokeStyle = '#ffffff';
        ctx.lineWidth = 4;
        ctx.beginPath();
        ctx.moveTo(w * 0.65, 0);
        ctx.lineTo(w * 0.61, h * 0.22);
        ctx.lineTo(w * 0.67, h * 0.25);
        ctx.lineTo(w * 0.58, h * 0.52);
        ctx.stroke();
      }
      // Usa também a chuva da biblioteca core se existir
      if (window.ANIM_LIB.climas.chuva) {
        window.ANIM_LIB.climas.chuva.render(ctx, w, h, t);
      }
    }
  },

  fogo_brasas: {
    nome: "Brasas e Fumaça Vermelha",
    render(ctx, w, h, t) {
      ctx.save();
      const glow = ctx.createLinearGradient(0, h * 0.7, 0, h);
      glow.addColorStop(0, 'rgba(220, 38, 38, 0)');
      glow.addColorStop(1, 'rgba(220, 38, 38, 0.28)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, h * 0.7, w, h * 0.3);

      ctx.fillStyle = '#fb923c';
      for (let i = 0; i < 45; i++) {
        const rx = ((i * 73) % 100) / 100;
        const speed = 60 + (i % 5) * 25;
        const x = ((rx * w) + Math.sin(t * 2 + i) * 35 + w) % w;
        const y = h - ((t * speed + i * 47) % (h * 0.85));
        ctx.beginPath();
        ctx.arc(x, y, 2.5, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();
    }
  }
});
