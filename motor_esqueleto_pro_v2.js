/**
 * MOTOR ESQUELETO PRO — CURVAS DE VELOCIDADE (SPEED GRAPH) + 2-BONE IK + POSE BLENDING
 * Inspirado no Editor de Curvas (Motion Graphics / After Effects):
 * - 17 curvas de velocidade/valor (Da casa, Clássicas e Várias chaves)
 * - Cinemática Inversa Analítica de 2 Ossos (2-Bone IK) para pernas e braços
 * - Interpolação suave (pose blending) entre ações numa mesma cena via campo "sequencia"
 * - Física secundária (abas do sobretudo, cabelo, fumaça, transferência de peso, squash & stretch)
 */

(function () {
  function clamp01(v) {
    return Math.max(0, Math.min(1, v));
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function cubicBezier(p1x, p1y, p2x, p2y, t) {
    t = clamp01(t);
    const cx = 3 * p1x;
    const bx = 3 * (p2x - p1x) - cx;
    const ax = 1 - cx - bx;
    const cy = 3 * p1y;
    const by = 3 * (p2y - p1y) - cy;
    const ay = 1 - cy - by;

    const sampleX = (u) => ((ax * u + bx) * u + cx) * u;
    const sampleDX = (u) => (3 * ax * u + 2 * bx) * u + cx;
    const sampleY = (u) => ((ay * u + by) * u + cy) * u;

    let u = t;
    for (let i = 0; i < 7; i++) {
      const err = sampleX(u) - t;
      if (Math.abs(err) < 1e-5) break;
      const d = sampleDX(u);
      if (Math.abs(d) < 1e-6) break;
      u -= err / d;
    }
    return sampleY(clamp01(u));
  }

  function piecewiseCurve(keyframes, t) {
    t = clamp01(t);
    for (let i = 0; i < keyframes.length - 1; i++) {
      const k0 = keyframes[i];
      const k1 = keyframes[i + 1];
      if (t >= k0.t && t <= k1.t) {
        const span = Math.max(1e-5, k1.t - k0.t);
        const u = (t - k0.t) / span;
        const e = k1.bezier
          ? cubicBezier(k1.bezier[0], k1.bezier[1], k1.bezier[2], k1.bezier[3], u)
          : u;
        return lerp(k0.v, k1.v, e);
      }
    }
    return keyframes[keyframes.length - 1].v;
  }

  // ==========================================
  // 1. BIBLIOTECA DE CURVAS (CALIBRAÇÃO EXATA — EDITOR DE CURVAS AE)
  // ==========================================
  function aeSegmentBezier(dt, dv, outSpeed, outInf, inSpeed, inInf) {
    if (Math.abs(dv) < 1e-6) return [0.333, 0, 0.667, 1];
    const x1 = clamp01(outInf / 100);
    const y1 = (outSpeed * (dt * x1)) / dv;
    const x2 = 1 - clamp01(inInf / 100);
    const y2 = 1 - (inSpeed * (dt * (1 - x2))) / dv;
    return [x1, y1, x2, y2];
  }

  const CURVE_PRESETS = {
    // --- Da casa (valores exatos extraídos do Editor de Curvas) ---
    pico: {
      nome: 'Pico',
      categoria: 'Da casa',
      desc: 'Aceleração explosiva no meio (205%/s a 49%)',
      fn: (t) => cubicBezier(0.825, 0, 0.15, 1, t)
    },
    pico_suave: {
      nome: 'Pico suave',
      categoria: 'Da casa',
      desc: 'Pico central equilibrado (168%/s a 49%)',
      fn: (t) => cubicBezier(0.695, 0, 0.29, 1, t)
    },
    arranque_tardio: {
      nome: 'Arranque tardio',
      categoria: 'Da casa',
      desc: 'Segura no início e dispara no fim (133%/s a 85%)',
      fn: (t) => cubicBezier(1, 0, 0.75, 1, t)
    },
    freio_longo: {
      nome: 'Freio longo',
      categoria: 'Da casa',
      desc: 'Arranque rápido com desaceleração longa (138%/s a 21%)',
      fn: (t) => cubicBezier(0.35, 0, 0, 1, t)
    },
    geo_all_day: {
      nome: 'Geo All Day',
      categoria: 'Da casa',
      desc: 'Entrada rápida com leve deriva na chegada (120%/s a 34%)',
      fn: (t) => cubicBezier(0.37, 0, 0.33, 0.98, t)
    },

    // --- Clássicas (valores exatos extraídos do Editor de Curvas) ---
    easy_ease: {
      nome: 'Easy Ease',
      categoria: 'Clássicas',
      desc: 'Suavização clássica AE 33.3%/33.3% (50%/s a 50%)',
      fn: (t) => cubicBezier(0.333, 0, 0.667, 1, t)
    },
    suave: {
      nome: 'Suave',
      categoria: 'Clássicas',
      desc: 'Transição gentil Material/AE (91%/s a 30%)',
      fn: (t) => cubicBezier(0.4, 0, 0.2, 1, t)
    },
    ease_in: {
      nome: 'Ease In',
      categoria: 'Clássicas',
      desc: 'Começa devagar e acelera até o fim (51%/s a 94%)',
      fn: (t) => cubicBezier(0.42, 0, 0.98, 1, t)
    },
    ease_out: {
      nome: 'Ease Out',
      categoria: 'Clássicas',
      desc: 'Começa rápido e desacelera suave (51%/s a 6%)',
      fn: (t) => cubicBezier(0.02, 0, 0.58, 1, t)
    },
    estalo: {
      nome: 'Estalo',
      categoria: 'Clássicas',
      desc: 'Golpe instantâneo com assentamento firme (208%/s a 0%)',
      fn: (t) => cubicBezier(0.16, 1, 0.3, 1, t)
    },
    passa_e_volta: {
      nome: 'Passa e volta',
      categoria: 'Clássicas',
      desc: 'Overshoot elástico que ultrapassa 100% e retorna (153%/s a 0%)',
      fn: (t) => cubicBezier(0.34, 1.56, 0.64, 1, t)
    },
    linear: {
      nome: 'Linear',
      categoria: 'Clássicas',
      desc: 'Velocidade constante (33%/s)',
      fn: (t) => clamp01(t)
    },

    // --- Várias chaves (chaves exatas: tempo, valor, velocidade e influência AE) ---
    avanca_e_respira: {
      nome: 'Avança e respira',
      categoria: 'Várias chaves',
      desc: '3 chaves (6s): desacelera sem parar a 12.5%/s no meio',
      fn: (t) => piecewiseCurve([
        { t: 0.0, v: 0.0 },
        { t: 0.5, v: 0.55, bezier: aeSegmentBezier(3.0, 55, 0, 40, 12.5, 40) },
        { t: 1.0, v: 1.0, bezier: aeSegmentBezier(3.0, 45, 12.5, 40, 0, 60) }
      ], t)
    },
    dois_picos: {
      nome: 'Dois picos',
      categoria: 'Várias chaves',
      desc: '3 chaves (7s): dois chicotes completos (82.5% / 85%)',
      fn: (t) => piecewiseCurve([
        { t: 0.0, v: 0.0 },
        { t: 0.5, v: 0.5, bezier: [0.825, 0, 0.15, 1] },
        { t: 1.0, v: 1.0, bezier: [0.825, 0, 0.15, 1] }
      ], t)
    },
    tres_picos: {
      nome: 'Três picos',
      categoria: 'Várias chaves',
      desc: '4 chaves (10s): três batidas rítmicas (82.5% / 85%)',
      fn: (t) => piecewiseCurve([
        { t: 0.0, v: 0.0 },
        { t: 1/3, v: 1/3, bezier: [0.825, 0, 0.15, 1] },
        { t: 2/3, v: 2/3, bezier: [0.825, 0, 0.15, 1] },
        { t: 1.0, v: 1.0, bezier: [0.825, 0, 0.15, 1] }
      ], t)
    },
    segura_no_meio: {
      nome: 'Segura no meio',
      categoria: 'Várias chaves',
      desc: '4 chaves (6s): pico até 50%, pausa congelada 1s, pico final',
      fn: (t) => piecewiseCurve([
        { t: 0.0, v: 0.0 },
        { t: 2.5/6.0, v: 0.5, bezier: [0.825, 0, 0.15, 1] },
        { t: 3.5/6.0, v: 0.5, bezier: [0.4, 0, 0.6, 1] },
        { t: 1.0, v: 1.0, bezier: [0.825, 0, 0.15, 1] }
      ], t)
    },
    freia_e_deriva: {
      nome: 'Freia e deriva',
      categoria: 'Várias chaves',
      desc: '3 chaves (5s): arranca até 80% em 2.2s e deriva a 8%/s até o fim',
      fn: (t) => piecewiseCurve([
        { t: 0.0, v: 0.0 },
        { t: 2.2/5.0, v: 0.8, bezier: aeSegmentBezier(2.2, 80, 0, 70, 8, 50) },
        { t: 1.0, v: 1.0, bezier: aeSegmentBezier(2.8, 20, 8, 50, 0, 45) }
      ], t)
    }
  };

  function evalCurve(name, t) {
    const key = String(name || 'easy_ease').toLowerCase().trim();
    const preset = CURVE_PRESETS[key] || CURVE_PRESETS.easy_ease;
    return preset.fn(clamp01(t));
  }

  function curveVelocity(name, t) {
    const dt = 0.004;
    const t0 = clamp01(t - dt);
    const t1 = clamp01(t + dt);
    if (t1 <= t0) return 0;
    return (evalCurve(name, t1) - evalCurve(name, t0)) / (t1 - t0);
  }

  window.ANIM_CURVES = {
    presets: CURVE_PRESETS,
    eval: evalCurve,
    velocity: curveVelocity,
    cubicBezier,
    clamp01,
    lerp
  };

  // ==========================================
  // 2. CINEMÁTICA INVERSA ANALÍTICA (2-BONE IK)
  // ==========================================
  /**
   * Calcula a posição exata da junta intermediária (joelho ou cotovelo)
   * preservando o comprimento real dos dois segmentos (len1, len2).
   * bendDir: +1 dobra para frente/direita (joelho olhando p/ direita), -1 dobra para trás/esquerda (cotovelo).
   */
  function solveIK2Bone(rootX, rootY, targetX, targetY, len1, len2, bendDir = 1) {
    const dx = targetX - rootX;
    const dy = targetY - rootY;
    const rawDist = Math.hypot(dx, dy);
    const minDist = Math.abs(len1 - len2) + 2;
    const maxDist = (len1 + len2) * 0.992;
    const dist = Math.max(minDist, Math.min(maxDist, rawDist));

    const baseAngle = Math.atan2(dy, dx);
    const cosA = Math.max(-1, Math.min(1, (len1 * len1 + dist * dist - len2 * len2) / (2 * len1 * dist)));
    const angleA = Math.acos(cosA);
    const jointAngle = baseAngle - bendDir * angleA;

    const jointX = rootX + Math.cos(jointAngle) * len1;
    const jointY = rootY + Math.sin(jointAngle) * len1;

    // Recalcula extremidade exata mantendo len2
    const endX = rawDist > maxDist ? rootX + Math.cos(baseAngle) * maxDist : targetX;
    const endY = rawDist > maxDist ? rootY + Math.sin(baseAngle) * maxDist : targetY;

    return {
      rootX,
      rootY,
      jointX,
      jointY,
      endX,
      endY
    };
  }

  // ==========================================
  // 3. GERADOR DE POSES ESQUELÉTICAS CONTÍNUAS
  // ==========================================
  function organicWave(t, freq = 2.0) {
    return Math.sin(t * freq) * 0.65 + Math.sin(t * freq * 1.6180339) * 0.35;
  }

  /**
   * Ciclo de passada real com curva de velocidade na elevação do pé:
   * - Fase de apoio (stance): pé fica plantado deslizando para trás sem flutuar
   * - Fase de balanço (swing): pé levanta em arco elíptico com aceleração suave (pico_suave)
   */
  function computeFootStride(phase, strideLen, liftH, groundYOffset = 0) {
    const p = ((phase % 1) + 1) % 1;
    if (p < 0.5) {
      // Stance (pé apoiado no chão indo da frente para trás)
      const u = p / 0.5;
      const x = lerp(strideLen, -strideLen, u);
      const heelToe = u < 0.15 ? -0.18 * (1 - u / 0.15) : (u > 0.82 ? 0.28 * ((u - 0.82) / 0.18) : 0);
      return { x, y: groundYOffset, angle: heelToe };
    } else {
      // Swing (pé no ar avançando para a próxima passada com curva pico_suave)
      const u = (p - 0.5) / 0.5;
      const eased = evalCurve('pico_suave', u);
      const x = lerp(-strideLen, strideLen, eased);
      const arc = Math.sin(u * Math.PI);
      const y = groundYOffset - Math.pow(arc, 0.85) * liftH;
      const angle = lerp(0.32, -0.22, u);
      return { x, y, angle };
    }
  }

  function makeBasePose() {
    return {
      hipX: 0,
      hipY: -116,
      torsoLean: 0.02,
      headTilt: 0,
      headX: 2,
      headY: 0,
      footL: { x: -16, y: 0, angle: 0 },
      footR: { x: 18, y: 0, angle: 0 },
      handL: { x: -24, y: -110, inPocket: false },
      handR: { x: 26, y: -108, inPocket: false },
      coatSwing: 0,
      coatOpen: 0,
      hairSwing: 0,
      squashX: 1,
      squashY: 1,
      expr: 'neutro',
      prop: null,
      propExtra: 0,
      seatType: null
    };
  }

  function evaluateActionPose(acao, t, opts = {}) {
    const pose = makeBasePose();
    const breath = organicWave(t, 2.2);
    const moveVel = opts.moveVel || 0;

    switch (acao) {
      case 'andando':
      case 'caminhada_firme': {
        const fast = acao === 'caminhada_firme';
        const freq = fast ? 1.55 : 1.18;
        const stride = fast ? 46 : 36;
        const lift = fast ? 24 : 17;
        const phase = t * freq;

        const fR = computeFootStride(phase, stride, lift);
        const fL = computeFootStride(phase + 0.5, stride, lift);

        // Bounce orgânico dobrado (2 picos por ciclo, com leve squash na pisada)
        const doubleStep = Math.sin(phase * Math.PI * 4 - 0.35);
        const bounce = (doubleStep * 0.5 + 0.5) * (fast ? 9 : 6);
        const impact = Math.max(0, -doubleStep);

        pose.hipX = Math.sin(phase * Math.PI * 2) * 3;
        pose.hipY = -114 - bounce + impact * 2.5;
        pose.torsoLean = (fast ? 0.14 : 0.07) + Math.sin(phase * Math.PI * 2) * 0.03;
        // Follow-through atrasado na cabeça
        pose.headTilt = -pose.torsoLean * 0.45 + Math.sin(phase * Math.PI * 4 - 1.1) * 0.04;
        pose.footL = fL;
        pose.footR = fR;

        // Balanço dos braços oposto às pernas com atraso de fase
        const armSwing = Math.sin(phase * Math.PI * 2 - 0.18);
        const armAmp = fast ? 42 : 30;
        pose.handR = {
          x: -armSwing * armAmp + 6,
          y: -112 - Math.abs(armSwing) * 10 - bounce * 0.6,
          inPocket: false
        };
        pose.handL = {
          x: armSwing * armAmp - 4,
          y: -112 - Math.abs(armSwing) * 10 - bounce * 0.6,
          inPocket: false
        };
        pose.coatSwing = -(fast ? 0.42 : 0.24) - Math.sin(phase * Math.PI * 2 - 0.8) * 0.14;
        pose.hairSwing = -(fast ? 0.35 : 0.18) - Math.sin(phase * Math.PI * 4 - 1.2) * 0.12;
        pose.squashX = 1 + impact * 0.025;
        pose.squashY = 1 - impact * 0.025;
        pose.expr = fast ? 'focado' : 'neutro';
        break;
      }

      case 'correndo': {
        const freq = 2.15;
        const phase = t * freq;
        const fR = computeFootStride(phase, 56, 38);
        const fL = computeFootStride(phase + 0.5, 56, 38);
        const doubleStep = Math.sin(phase * Math.PI * 4 - 0.4);
        const bounce = (doubleStep * 0.5 + 0.5) * 18;

        pose.hipX = 4;
        pose.hipY = -106 - bounce;
        pose.torsoLean = 0.32 + Math.sin(phase * Math.PI * 2) * 0.05;
        pose.headTilt = -0.18 + Math.sin(phase * Math.PI * 4 - 1.0) * 0.06;
        pose.footL = fL;
        pose.footR = fR;

        const armSwing = Math.sin(phase * Math.PI * 2 - 0.15);
        pose.handR = {
          x: -armSwing * 52 + 18,
          y: -144 - bounce * 0.7 + Math.cos(phase * Math.PI * 2) * 14,
          inPocket: false
        };
        pose.handL = {
          x: armSwing * 48 + 8,
          y: -140 - bounce * 0.7 - Math.cos(phase * Math.PI * 2) * 14,
          inPocket: false
        };
        pose.coatSwing = -0.78 - Math.sin(phase * Math.PI * 4 - 0.9) * 0.16;
        pose.hairSwing = -0.72 - Math.sin(phase * Math.PI * 4 - 1.3) * 0.18;
        pose.squashX = 1.03 - (doubleStep * 0.03);
        pose.squashY = 0.97 + (doubleStep * 0.03);
        pose.expr = 'focado';
        break;
      }

      case 'fumando': {
        // Ciclo de 3.2s: mão no bolso / ergue cigarro até a boca (curva pico) / segura tragada / baixa soltando fumaça
        const c = (t % 3.2) / 3.2;
        let raise = 0;
        let puff = 0;
        if (c < 0.25) {
          raise = evalCurve('pico_suave', c / 0.25);
        } else if (c < 0.50) {
          raise = 1;
          puff = (c - 0.25) / 0.25;
        } else if (c < 0.72) {
          raise = 1 - evalCurve('easy_ease', (c - 0.50) / 0.22);
          puff = 1;
        } else {
          raise = 0;
        }
        pose.hipY = -116 - breath * 2;
        pose.torsoLean = -0.02 - raise * 0.03;
        pose.headTilt = -0.05 * raise + breath * 0.02;
        pose.footL = { x: -16, y: 0, angle: 0 };
        pose.footR = { x: 18, y: 0, angle: 0.04 };
        pose.handL = { x: -12, y: -124, inPocket: true };
        pose.handR = {
          x: lerp(22, 32, raise),
          y: lerp(-120, -214, raise),
          inPocket: false
        };
        pose.coatSwing = -0.05 + breath * 0.03;
        pose.expr = 'serio';
        pose.prop = 'cigarro_mao';
        pose.propExtra = puff;
        break;
      }

      case 'ajeitar_boina': {
        // Ciclo de 2.4s: ergue a mão até a aba da boina com curva estalo/pico e dá leve inclinação de cabeça
        const c = (t % 2.4) / 2.4;
        let tip = 0;
        if (c < 0.28) tip = evalCurve('pico', c / 0.28);
        else if (c < 0.62) tip = 1;
        else if (c < 0.88) tip = 1 - evalCurve('freio_longo', (c - 0.62) / 0.26);

        pose.hipY = -116 - breath * 1.8;
        pose.torsoLean = 0.04 * tip;
        pose.headTilt = 0.14 * tip;
        pose.footL = { x: -16, y: 0, angle: 0 };
        pose.footR = { x: 20, y: 0, angle: 0 };
        pose.handL = { x: -12, y: -124, inPocket: true };
        pose.handR = {
          x: lerp(22, 26, tip),
          y: lerp(-114, -252, tip),
          inPocket: false
        };
        pose.coatSwing = -0.04 + breath * 0.02;
        pose.expr = 'serio';
        break;
      }

      case 'maos_bolso': {
        pose.hipY = -116 - breath * 2.2;
        pose.torsoLean = -0.03 + breath * 0.015;
        pose.headTilt = 0.04 + organicWave(t, 1.3) * 0.03;
        pose.footL = { x: -14, y: 0, angle: 0 };
        pose.footR = { x: 16, y: 0, angle: 0.05 };
        pose.handL = { x: -10, y: -124, inPocket: true };
        pose.handR = { x: 12, y: -124, inPocket: true };
        pose.coatSwing = -0.06 + organicWave(t, 1.8) * 0.05;
        pose.expr = 'serio';
        break;
      }

      case 'mirando_revolver': {
        // Saca rápido (curva estalo), estabiliza mira, recuo sutil periódico
        const draw = evalCurve('estalo', clamp01(t / 0.35));
        const shotCycle = (t % 1.6) / 1.6;
        let recoil = 0;
        let flash = 0;
        if (t > 0.45 && shotCycle < 0.14) {
          const u = shotCycle / 0.14;
          recoil = Math.sin(u * Math.PI);
          flash = u < 0.45 ? 1 - u / 0.45 : 0;
        }
        pose.hipX = -4 - recoil * 6;
        pose.hipY = -110 - breath * 1.2;
        pose.torsoLean = 0.12 * draw - recoil * 0.08;
        pose.headTilt = -0.04 - recoil * 0.05;
        pose.footL = { x: -34, y: 0, angle: -0.05 };
        pose.footR = { x: 32, y: 0, angle: 0.04 };
        pose.handL = { x: -24, y: -116, inPocket: false };
        pose.handR = {
          x: lerp(22, 86, draw) - recoil * 10,
          y: lerp(-124, -196, draw) - recoil * 12,
          inPocket: false
        };
        pose.coatSwing = -0.18 - recoil * 0.2;
        pose.expr = 'focado';
        pose.prop = 'revolver';
        pose.propExtra = flash;
        break;
      }

      case 'bebendo_uisque': {
        const c = (t % 2.8) / 2.8;
        let sip = 0;
        if (c < 0.28) sip = evalCurve('pico_suave', c / 0.28);
        else if (c < 0.62) sip = 1;
        else if (c < 0.90) sip = 1 - evalCurve('easy_ease', (c - 0.62) / 0.28);

        pose.hipY = -116 - breath * 2;
        pose.torsoLean = -0.05 * sip;
        pose.headTilt = -0.26 * sip;
        pose.footL = { x: -16, y: 0, angle: 0 };
        pose.footR = { x: 18, y: 0, angle: 0 };
        pose.handL = { x: -12, y: -124, inPocket: true };
        pose.handR = {
          x: lerp(34, 24, sip),
          y: lerp(-148, -214, sip),
          inPocket: false
        };
        pose.expr = sip > 0.5 ? 'bebendo' : 'neutro';
        pose.prop = 'uisque';
        pose.propExtra = sip;
        break;
      }

      case 'gritando': {
        const shake = Math.sin(t * 28) * 2.2;
        const pulse = evalCurve('dois_picos', (t % 1.4) / 1.4);
        pose.hipX = 4 + shake * 0.5;
        pose.hipY = -110 - Math.abs(Math.sin(t * 14)) * 5;
        pose.torsoLean = 0.20 + pulse * 0.08;
        pose.headTilt = -0.08 + Math.sin(t * 22) * 0.05;
        pose.footL = { x: -32, y: 0, angle: 0 };
        pose.footR = { x: 34, y: 0, angle: 0 };
        pose.handL = { x: -38, y: -126, inPocket: false };
        pose.handR = { x: 56 + shake, y: -186 - pulse * 14, inPocket: false };
        pose.coatSwing = -0.35;
        pose.expr = 'raiva';
        break;
      }

      case 'socando':
      case 'briga': {
        // Ciclo 0.85s com antecipação (arranque_tardio), golpe (estalo) e retorno elástico
        const c = (t % 0.85) / 0.85;
        let ext = 0;
        let lean = 0.08;
        let shiftX = 0;
        if (c < 0.20) {
          const u = evalCurve('ease_in', c / 0.20);
          ext = -0.35 * u;
          lean = -0.16 * u;
          shiftX = -10 * u;
        } else if (c < 0.38) {
          const u = evalCurve('estalo', (c - 0.20) / 0.18);
          ext = lerp(-0.35, 1.0, u);
          lean = lerp(-0.16, 0.34, u);
          shiftX = lerp(-10, 22, u);
        } else {
          const u = evalCurve('freio_longo', (c - 0.38) / 0.62);
          ext = lerp(1.0, 0.05, u);
          lean = lerp(0.34, 0.08, u);
          shiftX = lerp(22, 0, u);
        }
        pose.hipX = shiftX;
        pose.hipY = -108 - Math.max(0, ext) * 5;
        pose.torsoLean = lean;
        pose.headTilt = -lean * 0.3;
        pose.footL = { x: -38 + shiftX * 0.2, y: 0, angle: 0 };
        pose.footR = { x: 36 + shiftX * 0.3, y: 0, angle: 0 };
        pose.handL = { x: 24 + shiftX * 0.4, y: -178, inPocket: false };
        pose.handR = {
          x: 24 + ext * 74,
          y: -194 + (1 - Math.abs(ext)) * 6,
          inPocket: false
        };
        pose.coatSwing = -0.25 - ext * 0.45;
        pose.hairSwing = -ext * 0.4;
        pose.squashX = 1 + Math.max(0, ext) * 0.05;
        pose.squashY = 1 - Math.max(0, ext) * 0.04;
        pose.expr = 'raiva';
        pose.propExtra = ext > 0.65 ? 1 : 0; // ativa smear frame do soco
        break;
      }

      case 'levando_golpe': {
        const c = (t % 0.85) / 0.85;
        let hit = 0;
        if (c >= 0.18 && c < 0.60) {
          const u = (c - 0.18) / 0.42;
          hit = u < 0.25 ? evalCurve('estalo', u / 0.25) : 1 - evalCurve('freio_longo', (u - 0.25) / 0.75);
        }
        pose.hipX = -26 * hit;
        pose.hipY = -114 - hit * 10;
        pose.torsoLean = -0.40 * hit;
        pose.headTilt = -0.45 * hit;
        pose.footL = { x: -24 - hit * 14, y: 0, angle: 0 };
        pose.footR = { x: 22 - hit * 8, y: -12 * hit, angle: -0.25 * hit };
        pose.handL = { x: -34 - hit * 20, y: -140 - hit * 24, inPocket: false };
        pose.handR = { x: 18 - hit * 16, y: -162 - hit * 20, inPocket: false };
        pose.coatSwing = 0.45 * hit;
        pose.hairSwing = 0.55 * hit;
        pose.expr = hit > 0.35 ? 'golpe' : 'assustado';
        break;
      }

      case 'sentado': {
        pose.hipX = -6;
        pose.hipY = -82 - breath * 1.2;
        pose.torsoLean = 0.08 + breath * 0.015;
        pose.headTilt = 0.06 + organicWave(t, 1.2) * 0.03;
        pose.footL = { x: 18, y: 0, angle: 0 };
        pose.footR = { x: 46, y: -14, angle: 0.22 }; // perna cruzada/relaxada
        pose.handL = { x: -26, y: -102, inPocket: false };
        pose.handR = { x: 34, y: -136 - Math.sin(t * 1.8) * 6, inPocket: false };
        pose.coatSwing = -0.1;
        pose.expr = 'serio';
        pose.seatType = opts.seatType || 'cadeira';
        pose.prop = opts.sitProp || 'uisque';
        break;
      }

      case 'olhando_relogio': {
        const look = evalCurve('pico_suave', clamp01(t / 0.5));
        pose.hipY = -116 - breath * 1.8;
        pose.torsoLean = 0.06 * look;
        pose.headTilt = 0.24 * look;
        pose.footL = { x: -16, y: 0, angle: 0 };
        pose.footR = { x: 18, y: 0, angle: 0 };
        pose.handL = { x: -12, y: -124, inPocket: true };
        pose.handR = {
          x: lerp(20, 48, look),
          y: lerp(-120, -172, look),
          inPocket: false
        };
        pose.expr = 'serio';
        pose.prop = 'relogio';
        pose.propExtra = look;
        break;
      }

      case 'escorado': {
        pose.hipX = -8;
        pose.hipY = -114 - breath * 1.6;
        pose.torsoLean = -0.14;
        pose.headTilt = 0.14 + organicWave(t, 1.1) * 0.03;
        pose.footL = { x: 10, y: 0, angle: 0 };
        pose.footR = { x: 26, y: 0, angle: 0.18 };
        pose.handL = { x: -10, y: -122, inPocket: true };
        pose.handR = { x: 12, y: -122, inPocket: true };
        pose.expr = 'serio';
        pose.seatType = 'poste';
        break;
      }

      case 'sorrateiro': {
        // Tip-toeing / sneaking — passos lentos e altos na ponta dos pés
        const freq = 0.85;
        const phase = t * freq;
        const fR = computeFootStride(phase, 34, 34);
        const fL = computeFootStride(phase + 0.5, 34, 34);
        pose.hipY = -98 - Math.abs(Math.sin(phase * Math.PI * 2)) * 8;
        pose.torsoLean = 0.30 + Math.sin(phase * Math.PI * 2) * 0.05;
        pose.headTilt = -0.22;
        pose.footL = fL;
        pose.footR = fR;
        pose.handL = { x: -34, y: -128 + Math.sin(phase * Math.PI * 2) * 10, inPocket: false };
        pose.handR = { x: 46, y: -146 - Math.sin(phase * Math.PI * 2) * 10, inPocket: false };
        pose.coatSwing = -0.18;
        pose.expr = 'focado';
        break;
      }

      case 'bracos_cruzados': {
        pose.hipY = -116 - breath * 1.5;
        pose.torsoLean = -0.04;
        pose.headTilt = 0.06;
        pose.footL = { x: -16, y: 0, angle: 0 };
        pose.footR = { x: 16, y: 0, angle: 0 };
        pose.handL = { x: 18, y: -168, inPocket: false };
        pose.handR = { x: -14, y: -164, inPocket: false };
        pose.expr = 'raiva';
        break;
      }

      case 'segurando_sobretudo': {
        const phase = t * 1.2;
        const fR = computeFootStride(phase, 36, 18);
        const fL = computeFootStride(phase + 0.5, 36, 18);
        const bounce = (Math.sin(phase * Math.PI * 4 - 0.3) * 0.5 + 0.5) * 7;
        pose.hipY = -114 - bounce;
        pose.torsoLean = 0.08;
        pose.footL = fL;
        pose.footR = fR;
        pose.handL = { x: -24, y: -168 - bounce * 0.5, inPocket: false };
        pose.handR = { x: 26, y: -168 - bounce * 0.5, inPocket: false };
        pose.coatSwing = -0.35;
        pose.coatOpen = 1;
        pose.expr = 'neutro';
        break;
      }

      case 'apontando': {
        const point = evalCurve('estalo', clamp01(t / 0.32));
        pose.hipY = -115 - breath * 1.8;
        pose.torsoLean = 0.10 * point;
        pose.footL = { x: -22, y: 0, angle: 0 };
        pose.footR = { x: 24, y: 0, angle: 0 };
        pose.handL = { x: -14, y: -122, inPocket: true };
        pose.handR = { x: lerp(22, 82, point), y: lerp(-120, -196, point), inPocket: false };
        pose.expr = 'raiva';
        break;
      }

      case 'kamehameha_carregando': {
        const vib = Math.sin(t * 54) * 2.4;
        const charge = clamp01(t / 1.2);
        pose.hipX = -6 + vib * 0.4;
        pose.hipY = -102 + Math.sin(t * 14) * 1.6;
        pose.torsoLean = 0.22 + charge * 0.08;
        pose.headTilt = -0.10;
        pose.footL = { x: -34, y: 0, angle: -0.08 };
        pose.footR = { x: 32, y: 0, angle: 0.08 };
        pose.handL = { x: -24 + vib, y: -126 + vib * 0.5, inPocket: false };
        pose.handR = { x: -16 - vib, y: -116 - vib * 0.5, inPocket: false };
        pose.hairSwing = -0.25 + Math.sin(t * 36) * 0.15;
        pose.squashX = 1.04;
        pose.squashY = 0.96;
        pose.expr = 'gritando';
        pose.prop = 'ki_charge';
        pose.propExtra = charge;
        break;
      }

      case 'kamehameha': {
        const fire = evalCurve('estalo', clamp01(t / 0.24));
        const recoil = Math.sin(t * 48) * 2.2;
        pose.hipX = lerp(-10, 6, fire) - recoil * 0.4;
        pose.hipY = -104;
        pose.torsoLean = lerp(0.18, 0.30, fire);
        pose.headTilt = -0.06;
        pose.footL = { x: -38, y: 0, angle: -0.10 };
        pose.footR = { x: 36, y: 0, angle: 0.06 };
        pose.handL = { x: lerp(-18, 76, fire) + recoil, y: -158 + recoil * 0.4, inPocket: false };
        pose.handR = { x: lerp(-12, 80, fire) + recoil, y: -146 - recoil * 0.4, inPocket: false };
        pose.hairSwing = -0.45 + Math.sin(t * 42) * 0.14;
        pose.expr = 'gritando';
        pose.prop = 'kamehameha_beam';
        pose.propExtra = fire;
        break;
      }

      case 'galick_gun': {
        const fire = evalCurve('estalo', clamp01(t / 0.26));
        const recoil = Math.sin(t * 46) * 2.2;
        pose.hipX = lerp(-8, 5, fire);
        pose.hipY = -105;
        pose.torsoLean = lerp(0.12, 0.26, fire);
        pose.headTilt = -0.08;
        pose.footL = { x: -36, y: 0, angle: -0.08 };
        pose.footR = { x: 34, y: 0, angle: 0.08 };
        pose.handL = { x: lerp(-20, 74, fire) + recoil, y: -162 + recoil * 0.3, inPocket: false };
        pose.handR = { x: lerp(-14, 78, fire) + recoil, y: -148 - recoil * 0.3, inPocket: false };
        pose.hairSwing = -0.35 + Math.sin(t * 40) * 0.12;
        pose.expr = 'gritando';
        pose.prop = 'galick_beam';
        pose.propExtra = fire;
        break;
      }

      case 'super_saiyan': {
        const power = evalCurve('estalo', clamp01(t / 0.35));
        const shake = Math.sin(t * 60) * 1.8;
        const hover = Math.sin(t * 3.8) * 6;
        pose.hipX = shake * 0.5;
        pose.hipY = -114 - power * 8 + hover;
        pose.torsoLean = -0.10 * power;
        pose.headTilt = -0.18 * power;
        pose.footL = { x: -28, y: hover * 0.5, angle: -0.06 };
        pose.footR = { x: 28, y: hover * 0.5, angle: 0.06 };
        pose.handL = { x: -46 + shake, y: -134 + hover, inPocket: false };
        pose.handR = { x: 46 - shake, y: -134 + hover, inPocket: false };
        pose.hairSwing = Math.sin(t * 44) * 0.16;
        pose.squashX = 1.03;
        pose.squashY = 0.98;
        pose.expr = 'gritando';
        pose.prop = 'ssj_aura';
        pose.propExtra = power;
        break;
      }

      case 'kaioken': {
        const shake = Math.sin(t * 65) * 2.2;
        pose.hipX = shake * 0.5;
        pose.hipY = -104;
        pose.torsoLean = 0.12;
        pose.headTilt = -0.06;
        pose.footL = { x: -34, y: 0, angle: -0.08 };
        pose.footR = { x: 34, y: 0, angle: 0.08 };
        pose.handL = { x: -44 + shake, y: -128, inPocket: false };
        pose.handR = { x: 44 - shake, y: -128, inPocket: false };
        pose.expr = 'gritando';
        pose.prop = 'kaioken_aura';
        pose.propExtra = 1;
        break;
      }

      case 'voando': {
        const bob = Math.sin(t * 4.2) * 8;
        pose.hipX = 0;
        pose.hipY = -155 + bob;
        pose.torsoLean = 0.55;
        pose.headTilt = -0.35;
        pose.footL = { x: -64, y: -88 + bob, angle: 0.45 };
        pose.footR = { x: -36, y: -64 + bob, angle: 0.35 };
        pose.handL = { x: -20, y: -158 + bob, inPocket: false };
        pose.handR = { x: 68, y: -214 + bob, inPocket: false };
        pose.hairSwing = -0.55 + Math.sin(t * 18) * 0.08;
        pose.coatSwing = -0.65;
        pose.expr = 'serio';
        pose.prop = 'flight_lines';
        break;
      }

      case 'meditando': {
        const levitate = -32 + Math.sin(t * 2.2) * 10;
        pose.hipY = -88 + levitate;
        pose.torsoLean = 0;
        pose.headTilt = 0.04;
        pose.footL = { x: 16, y: -18 + levitate, angle: 0.3 };
        pose.footR = { x: -16, y: -18 + levitate, angle: -0.3 };
        pose.handL = { x: -34, y: -84 + levitate, inPocket: false };
        pose.handR = { x: 34, y: -84 + levitate, inPocket: false };
        pose.expr = 'olhos_fechados';
        pose.prop = 'meditate_aura';
        break;
      }

      case 'chute_alto': {
        const kick = evalCurve('estalo', clamp01(t / 0.28));
        pose.hipY = -112;
        pose.torsoLean = -0.24 * kick;
        pose.headTilt = 0.12 * kick;
        pose.footL = { x: -16, y: 0, angle: 0 };
        pose.footR = { x: lerp(20, 88, kick), y: lerp(0, -138, kick), angle: -0.5 * kick };
        pose.handL = { x: -34, y: -152, inPocket: false };
        pose.handR = { x: 26, y: -140, inPocket: false };
        pose.expr = 'raiva';
        break;
      }

      case 'defendendo': {
        const guard = evalCurve('estalo', clamp01(t / 0.22));
        const tremble = Math.sin(t * 36) * 1.2;
        pose.hipY = -104;
        pose.torsoLean = -0.08 * guard;
        pose.footL = { x: -26, y: 0, angle: -0.05 };
        pose.footR = { x: 26, y: 0, angle: 0.05 };
        pose.handL = { x: 12 + tremble, y: -194, inPocket: false };
        pose.handR = { x: -8 - tremble, y: -188, inPocket: false };
        pose.expr = 'raiva';
        break;
      }

      case 'teleporte': {
        const phase = (t * 2.4) % 1;
        pose.hipY = -116;
        pose.torsoLean = 0.02;
        pose.footL = { x: -16, y: 0, angle: 0 };
        pose.footR = { x: 18, y: 0, angle: 0 };
        pose.handL = { x: -24, y: -114, inPocket: false };
        pose.handR = { x: 12, y: -222, inPocket: false };
        pose.expr = 'serio';
        pose.prop = 'teleport_blur';
        pose.propExtra = phase;
        break;
      }

      case 'bastao_magico': {
        const swing = Math.sin(t * 3.2) * 0.08;
        pose.hipY = -108;
        pose.torsoLean = 0.10 + swing;
        pose.footL = { x: -28, y: 0, angle: -0.06 };
        pose.footR = { x: 30, y: 0, angle: 0.06 };
        pose.handL = { x: -26, y: -124, inPocket: false };
        pose.handR = { x: 42, y: -172, inPocket: false };
        pose.expr = 'confiante';
        pose.prop = 'power_pole';
        break;
      }

      case 'sentado_mesa': {
        pose.hipY = -80 - breath * 1.2;
        pose.torsoLean = 0.14 + breath * 0.02;
        pose.headTilt = 0.05 + organicWave(t, 1.4) * 0.04;
        pose.footL = { x: 18, y: 0, angle: 0 };
        pose.footR = { x: 34, y: 0, angle: 0 };
        pose.handL = { x: 32, y: -126, inPocket: false };
        pose.handR = { x: 52, y: -124 + Math.sin(t * 2.5) * 4, inPocket: false };
        pose.seatType = 'cadeira';
        pose.expr = 'serio';
        break;
      }

      case 'analisando_mapa': {
        pose.hipY = -108 - breath * 1.4;
        pose.torsoLean = 0.34 + breath * 0.02;
        pose.headTilt = 0.24 + organicWave(t, 1.2) * 0.05;
        pose.footL = { x: -22, y: 0, angle: 0 };
        pose.footR = { x: 16, y: 0, angle: 0 };
        pose.handL = { x: 44, y: -116, inPocket: false };
        pose.handR = { x: 64 + Math.sin(t * 2.2) * 8, y: -120, inPocket: false };
        pose.expr = 'serio';
        break;
      }

      case 'espiando': {
        const peek = evalCurve('pico_suave', clamp01(t / 0.65));
        pose.hipY = -110 - breath * 1.5;
        pose.torsoLean = 0.26 * peek;
        pose.headTilt = 0.14 * peek;
        pose.footL = { x: -22, y: 0, angle: 0 };
        pose.footR = { x: 14, y: 0, angle: 0 };
        pose.handL = { x: 24, y: -148, inPocket: false };
        pose.handR = { x: 36, y: -168, inPocket: false };
        pose.expr = 'assustado';
        break;
      }

      case 'comendo': {
        const chew = Math.abs(Math.sin(t * 8.5));
        pose.hipY = -72;
        pose.torsoLean = 0.12;
        pose.headTilt = 0.08 + chew * 0.06;
        pose.footL = { x: 16, y: -6, angle: 0.2 };
        pose.footR = { x: -16, y: -6, angle: -0.2 };
        pose.handL = { x: 18, y: -136, inPocket: false };
        pose.handR = { x: 26, y: -162 - chew * 18, inPocket: false };
        pose.expr = 'feliz';
        pose.prop = 'noodle_bowl';
        break;
      }

      case 'exaurido': {
        const pant = Math.sin(t * 5.2);
        pose.hipY = -102 + pant * 3;
        pose.torsoLean = 0.42 + pant * 0.04;
        pose.headTilt = 0.32;
        pose.footL = { x: -18, y: 0, angle: 0 };
        pose.footR = { x: 20, y: 0, angle: 0 };
        pose.handL = { x: 10, y: -82 + pant * 4, inPocket: false };
        pose.handR = { x: 24, y: -80 + pant * 4, inPocket: false };
        pose.expr = 'cansado';
        break;
      }

      case 'vitoria': {
        const bounce = Math.abs(Math.sin(t * 4.5)) * 6;
        pose.hipY = -116 - bounce;
        pose.torsoLean = -0.04;
        pose.headTilt = -0.06;
        pose.footL = { x: -18, y: 0, angle: 0 };
        pose.footR = { x: 20, y: 0, angle: 0 };
        pose.handL = { x: -46, y: -234 - bounce, inPocket: false };
        pose.handR = { x: 48, y: -238 - bounce, inPocket: false };
        pose.expr = 'feliz';
        break;
      }

      case 'parado':
      default: {
        pose.hipY = -116 - breath * 2.2;
        pose.torsoLean = 0.02 + breath * 0.015;
        pose.headTilt = organicWave(t, 1.2) * 0.03;
        pose.footL = { x: -15, y: 0, angle: 0 };
        pose.footR = { x: 17, y: 0, angle: 0 };
        pose.handL = { x: -24, y: -112 - breath * 2, inPocket: false };
        pose.handR = { x: 25, y: -112 - breath * 2, inPocket: false };
        pose.coatSwing = -0.04 + organicWave(t, 1.6) * 0.04 - moveVel * 0.12;
        pose.hairSwing = organicWave(t, 1.9) * 0.05;
        pose.expr = 'neutro';
        break;
      }
    }

    // Reage à velocidade real da curva de deslocamento (xInicio -> xFim)
    if (Math.abs(moveVel) > 0.05) {
      pose.coatSwing -= Math.min(0.65, Math.abs(moveVel) * 0.25);
      pose.hairSwing -= Math.min(0.55, Math.abs(moveVel) * 0.22);
    }

    return pose;
  }

  function blendPoses(a, b, alpha) {
    const k = clamp01(alpha);
    return {
      hipX: lerp(a.hipX, b.hipX, k),
      hipY: lerp(a.hipY, b.hipY, k),
      torsoLean: lerp(a.torsoLean, b.torsoLean, k),
      headTilt: lerp(a.headTilt, b.headTilt, k),
      headX: lerp(a.headX, b.headX, k),
      headY: lerp(a.headY, b.headY, k),
      footL: {
        x: lerp(a.footL.x, b.footL.x, k),
        y: lerp(a.footL.y, b.footL.y, k),
        angle: lerp(a.footL.angle, b.footL.angle, k)
      },
      footR: {
        x: lerp(a.footR.x, b.footR.x, k),
        y: lerp(a.footR.y, b.footR.y, k),
        angle: lerp(a.footR.angle, b.footR.angle, k)
      },
      handL: {
        x: lerp(a.handL.x, b.handL.x, k),
        y: lerp(a.handL.y, b.handL.y, k),
        inPocket: k < 0.5 ? a.handL.inPocket : b.handL.inPocket
      },
      handR: {
        x: lerp(a.handR.x, b.handR.x, k),
        y: lerp(a.handR.y, b.handR.y, k),
        inPocket: k < 0.5 ? a.handR.inPocket : b.handR.inPocket
      },
      coatSwing: lerp(a.coatSwing, b.coatSwing, k),
      coatOpen: lerp(a.coatOpen, b.coatOpen, k),
      hairSwing: lerp(a.hairSwing, b.hairSwing, k),
      squashX: lerp(a.squashX, b.squashX, k),
      squashY: lerp(a.squashY, b.squashY, k),
      expr: k < 0.45 ? a.expr : b.expr,
      prop: k < 0.35 ? a.prop : b.prop,
      propExtra: lerp(a.propExtra || 0, b.propExtra || 0, k),
      seatType: k < 0.5 ? a.seatType : b.seatType
    };
  }

  /**
   * Resolve a pose final do personagem suportando:
   * - ação única fluida ("acao": "andando")
   * - sequência coreografada com interpolação suave ("sequencia": [{ acao, ate, curva }])
   */
  function resolveCharacterPose(p, t, opts = {}) {
    const dur = Math.max(0.2, Number(p.duracao || opts.duracao || 2.5));
    const seq = Array.isArray(p.sequencia) && p.sequencia.length > 0 ? p.sequencia : null;

    if (!seq) {
      return evaluateActionPose(p.acao || 'parado', t, opts);
    }

    const prog = clamp01(t / dur);
    let idx = seq.length - 1;
    let prevEnd = 0;
    for (let i = 0; i < seq.length; i++) {
      const end = Number(seq[i].ate ?? ((i + 1) / seq.length));
      if (prog <= end) {
        idx = i;
        break;
      }
      prevEnd = end;
    }

    const curr = seq[idx];
    const segStartSec = prevEnd * dur;
    const localSegT = Math.max(0, t - segStartSec);
    const currPose = evaluateActionPose(curr.acao || 'parado', localSegT, opts);

    if (idx > 0) {
      const blendDur = Number(curr.transicao ?? p.transicao ?? 0.32);
      if (localSegT < blendDur) {
        const prev = seq[idx - 1];
        const prevPose = evaluateActionPose(prev.acao || 'parado', t, opts);
        const curveName = curr.curva || p.curvaTransicao || 'pico_suave';
        const alpha = evalCurve(curveName, localSegT / blendDur);
        return blendPoses(prevPose, currPose, alpha);
      }
    }

    return currPose;
  }


  // ==========================================
  // 4. SISTEMA DE ÂNCORAS INTELIGENTES (ADAPTAÇÃO AO CENÁRIO)
  // Permite que o personagem sente na cadeira, apoie na mesa,
  // espie pela porta ou ajuste escala de perspectiva automaticamente.
  // ==========================================
  const SCENARIO_ANCHORS = {};

  function registerScenarioAnchors(cenarioId, anchorsObj) {
    SCENARIO_ANCHORS[cenarioId] = Object.assign(SCENARIO_ANCHORS[cenarioId] || {}, anchorsObj);
  }

  function getScenarioAnchors(cenarioId) {
    return SCENARIO_ANCHORS[cenarioId] || null;
  }

  function resolveAnchoredTransform(cenarioId, p, w, h, groundY, moveProgress, charIndex) {
    const anchors = SCENARIO_ANCHORS[cenarioId];
    if (!anchors) return null;

    let aIni = null;
    let aFim = null;

    if (p.ancora && anchors[p.ancora]) {
      aIni = anchors[p.ancora];
      aFim = aIni;
    } else if (p.ancoraInicio || p.ancoraFim) {
      aIni = anchors[p.ancoraInicio] || anchors[p.ancoraFim] || null;
      aFim = anchors[p.ancoraFim] || aIni;
    } else if (p.adaptarCenario && p.xInicio === undefined && p.xFim === undefined) {
      const keys = Object.keys(anchors);
      if (keys.length > 0) {
        aIni = anchors[keys[charIndex % keys.length]];
        aFim = aIni;
      }
    }

    if (!aIni && !aFim) return null;

    const xIni = (p.xInicio !== undefined ? p.xInicio : aIni.x) * w;
    const xFim = (p.xFim !== undefined ? p.xFim : aFim.x) * w;
    const yIni = (p.yInicio !== undefined ? p.yInicio : (aIni.y !== undefined ? aIni.y : groundY / h)) * h;
    const yFim = (p.yFim !== undefined ? p.yFim : (aFim.y !== undefined ? aFim.y : yIni / h)) * h;

    const sIni = p.scale !== undefined ? p.scale : (aIni.scale ?? 1.0);
    const sFim = p.scaleFim !== undefined ? p.scaleFim : (p.scale !== undefined ? p.scale : (aFim.scale ?? sIni));

    const currentX = lerp(xIni, xFim, moveProgress);
    const currentY = lerp(yIni, yFim, moveProgress);
    const currentScale = lerp(sIni, sFim, moveProgress);

    const activeAnchor = moveProgress > 0.65 ? aFim : aIni;
    const autoAcao = (!p.acao && (!p.sequencia || p.sequencia.length === 0) && activeAnchor.acao)
      ? activeAnchor.acao
      : null;

    return {
      xIni,
      xFim,
      currentX,
      currentY,
      scale: currentScale,
      flipX: typeof p.flipX === 'boolean' ? p.flipX : activeAnchor.flipX,
      autoAcao,
      layer: activeAnchor.layer || 'mid',
      anchorId: p.ancora || (moveProgress > 0.65 ? p.ancoraFim : p.ancoraInicio) || null
    };
  }

  window.ANIM_ANCHORS = {
    register: registerScenarioAnchors,
    get: getScenarioAnchors,
    resolve: resolveAnchoredTransform,
    all: SCENARIO_ANCHORS
  };

  window.ANIM_SKELETON = {
    solveIK2Bone,
    evaluateActionPose,
    blendPoses,
    resolveCharacterPose,
    organicWave
  };
})();
