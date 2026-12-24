import { useReducedMotion } from 'motion/react';
import React, { useEffect, useRef } from 'react';
import { useHeroBackdropMode } from './heroBackdrop';
import { useTheme } from '../../lib/theme';

interface HeroKineticBackdropProps {
  /** Ref to enclosing hero <section> for full-bleed pointer reaction */
  containerRef?: React.RefObject<HTMLElement | null>;
}

interface RipplePulse {
  x: number;
  y: number;
  startTime: number;
}

interface FiberStreak {
  x: number;
  y: number;
  len: number;
  speed: number;
  depth: number;
  accent: boolean;
}

interface StarNode {
  bx: number;
  by: number;
  vx: number;
  vy: number;
  r: number;
  phase: number;
}

interface BokehMote {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  depth: number;
  phase: number;
  violet: boolean;
}

interface MistPatch {
  x: number;
  y: number;
  rx: number;
  ry: number;
  speed: number;
  phase: number;
  tint: 'violet' | 'slate' | 'light';
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Escenario visual del Hero (60fps) con todos los diseños conservados + fondos sutiles nuevos.
 */
export function HeroKineticBackdrop({ containerRef }: HeroKineticBackdropProps) {
  const prefersReduced = useReducedMotion();
  const { isDark } = useTheme();
  const [mode] = useHeroBackdropMode();

  const isDarkRef = useRef(isDark);
  const modeRef = useRef(mode);
  const drawFrameRef = useRef<(() => void) | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    isDarkRef.current = isDark;
    modeRef.current = mode;
    if (prefersReduced) {
      drawFrameRef.current?.();
    }
  }, [isDark, mode, prefersReduced]);

  useEffect(() => {
    const target = containerRef?.current;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId = 0;
    let time = 0;

    const ripples: RipplePulse[] = [];

    const mouse = {
      tx: 0.68,
      ty: 0.44,
      cx: 0.68,
      cy: 0.44,
      vx: 0,
      vy: 0,
      angle: 0,
      active: 0,
      targetActive: 0,
    };

    const isCompactViewport = () => window.matchMedia('(max-width: 767px)').matches;

    const randFib = mulberry32(847291);
    const fibers: FiberStreak[] = Array.from({ length: isCompactViewport() ? 22 : 42 }, () => {
      const depth = 0.25 + randFib() * 0.75;
      return {
        x: randFib(),
        y: randFib(),
        len: 0.09 + depth * 0.22,
        speed: 0.04 + depth * 0.14,
        depth,
        accent: randFib() > 0.56,
      };
    });

    const randStar = mulberry32(20261224);
    const nodes: StarNode[] = Array.from({ length: isCompactViewport() ? 38 : 66 }, () => ({
      bx: randStar(),
      by: randStar(),
      vx: (randStar() - 0.5) * 0.008,
      vy: (randStar() - 0.5) * 0.006,
      r: 0.9 + randStar() * 1.4,
      phase: randStar() * Math.PI * 2,
    }));

    const randBokeh = mulberry32(991731);
    const bokehMotes: BokehMote[] = Array.from({ length: isCompactViewport() ? 26 : 52 }, () => {
      const depth = 0.18 + randBokeh() * 0.82;
      return {
        x: randBokeh(),
        y: randBokeh(),
        vx: (randBokeh() - 0.5) * 0.005 * depth,
        vy: -0.003 - randBokeh() * 0.006 * depth,
        r: depth > 0.75 ? 10 + randBokeh() * 18 : 1.5 + randBokeh() * 4.5,
        depth,
        phase: randBokeh() * Math.PI * 2,
        violet: randBokeh() > 0.45,
      };
    });

    const randMist = mulberry32(314159);
    const mistPatches: MistPatch[] = Array.from({ length: 10 }, (_, i) => ({
      x: randMist(),
      y: 0.16 + (i / 10) * 0.76,
      rx: 0.34 + randMist() * 0.26,
      ry: 0.16 + randMist() * 0.14,
      speed: (i % 2 === 0 ? 1 : -1) * (0.008 + randMist() * 0.01),
      phase: randMist() * Math.PI * 2,
      tint: i % 3 === 0 ? 'violet' : i % 3 === 1 ? 'slate' : 'light',
    }));

    const randSky = mulberry32(551237);
    const skyStars = Array.from({ length: isCompactViewport() ? 48 : 96 }, () => ({
      x: randSky(),
      y: randSky(),
      r: 0.55 + randSky() * 1.1,
      phase: randSky() * Math.PI * 2,
      speed: 0.6 + randSky() * 1.4,
      violet: randSky() > 0.62,
    }));

    const randWind = mulberry32(773311);
    const windStreams = Array.from({ length: isCompactViewport() ? 42 : 76 }, () => ({
      x: randWind(),
      y: randWind(),
      len: 42 + randWind() * 68,
      speed: 0.04 + randWind() * 0.08,
      accent: randWind() > 0.68,
    }));

    const randFlow = mulberry32(424242);
    const flowParticles = Array.from({ length: isCompactViewport() ? 24 : 44 }, () => ({
      x: randFlow(),
      y: randFlow(),
      speed: 0.0014 + randFlow() * 0.0018,
      life: randFlow(),
      accent: randFlow() > 0.48,
      trail: [] as Array<{ x: number; y: number }>,
    }));

    const randHexSig = mulberry32(606060);
    const hexSignals = Array.from({ length: isCompactViewport() ? 10 : 18 }, () => ({
      offset: randHexSig(),
      speed: 0.14 + randHexSig() * 0.22,
      rowSeed: Math.floor(randHexSig() * 20),
      colSeed: Math.floor(randHexSig() * 30),
      accent: randHexSig() > 0.35,
    }));

    const traceHexPath = (cx: number, cy: number, rad: number, rot = 0) => {
      for (let k = 0; k < 6; k++) {
        const a = rot + (Math.PI / 3) * k;
        const vx = cx + Math.cos(a) * rad;
        const vy = cy + Math.sin(a) * rad;
        if (k === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
    };

    const forEachHex = (r: number, ox: number, oy: number, cb: (cx: number, cy: number, c: number, row: number) => void) => {
      const dxStep = r * 1.5;
      const dyStep = r * Math.sqrt(3);
      const cStart = Math.floor((-r - ox) / dxStep) - 1;
      const cEnd = Math.ceil((width + r - ox) / dxStep) + 1;
      const rStart = Math.floor((-r - oy) / dyStep) - 1;
      const rEnd = Math.ceil((height + r - oy) / dyStep) + 1;
      for (let c = cStart; c <= cEnd; c++) {
        const cx = ox + c * dxStep;
        const yShift = (Math.abs(c) % 2 === 1) ? dyStep * 0.5 : 0;
        for (let row = rStart; row <= rEnd; row++) {
          cb(cx, oy + row * dyStep + yShift, c, row);
        }
      }
    };

    // Mapa temporal de calor para Bio-Malla Viva (celdas que brillan al paso de los hilos)
    const hexHeat = new Map<string, number>();

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, isCompactViewport() ? 1.4 : 2);
      width = Math.max(320, rect.width);
      height = Math.max(320, rect.height);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const onPointerMove = (e: PointerEvent) => {
      if (!target) return;
      const rect = target.getBoundingClientRect();
      const lx = e.clientX - rect.left;
      const ly = e.clientY - rect.top;

      if (rect.width > 0 && rect.height > 0) {
        const nx = Math.max(0, Math.min(1, lx / rect.width));
        const ny = Math.max(0, Math.min(1, ly / rect.height));
        const dvx = (nx - mouse.tx) * 2.0;
        const dvy = (ny - mouse.ty) * 2.0;
        mouse.vx = dvx;
        mouse.vy = dvy;
        if (Math.hypot(dvx, dvy) > 0.002) {
          mouse.angle = Math.atan2(dvy, dvx);
        }
        mouse.tx = nx;
        mouse.ty = ny;
        mouse.targetActive = 1;
      }
    };

    const onPointerDown = (e: PointerEvent) => {
      if (!target || prefersReduced) return;
      const rect = target.getBoundingClientRect();
      ripples.push({
        x: e.clientX - rect.left,
        y: e.clientY - rect.top,
        startTime: time,
      });
      if (ripples.length > 5) ripples.shift();
    };

    const onPointerLeave = () => {
      mouse.targetActive = 0;
      mouse.tx = 0.68;
      mouse.ty = 0.44;
    };

    target?.addEventListener('pointermove', onPointerMove, { passive: true });
    target?.addEventListener('pointerdown', onPointerDown, { passive: true });
    target?.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const drawRipples = (dark: boolean) => {
      for (let r = 0; r < ripples.length; r++) {
        const rip = ripples[r];
        const age = time - rip.startTime;
        const radius = age * 470;
        const alpha = Math.max(0, 1 - age / 2.4) * 0.42;
        if (alpha > 0.01) {
          ctx.beginPath();
          ctx.arc(rip.x, rip.y, radius, 0, Math.PI * 2);
          ctx.strokeStyle = dark
            ? `rgba(181, 167, 255, ${alpha.toFixed(3)})`
            : `rgba(98, 70, 234, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();

          if (radius > 34) {
            ctx.beginPath();
            ctx.arc(rip.x, rip.y, radius - 26, 0, Math.PI * 2);
            ctx.strokeStyle = dark
              ? `rgba(244, 243, 240, ${(alpha * 0.3).toFixed(3)})`
              : `rgba(71, 47, 196, ${(alpha * 0.28).toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
    };

    /* ══════════════════════════════════════════════════════════
     * BYRAL SIGNATURE — Cielo + Marco × Doble Paralaje
     * ══════════════════════════════════════════════════════════ */

    const drawSoftFrame = (dark: boolean, mx: number, intensity = 1) => {
      const a = time * 0.25;
      const pts = [
        { x: width * (0.5 + Math.cos(a) * 0.44), y: 0, alpha: 0.22 * intensity },
        { x: width, y: height * (0.5 + Math.sin(a * 0.78) * 0.38), alpha: 0.18 * intensity },
        { x: width * (0.5 - Math.cos(a * 0.68) * 0.44), y: height, alpha: 0.16 * intensity },
        { x: 0, y: height * (0.48 - Math.sin(a * 0.85) * 0.36), alpha: 0.13 * intensity },
      ];
      for (const p of pts) {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, Math.max(width, height) * 0.38);
        g.addColorStop(0, dark ? `rgba(140, 124, 255, ${p.alpha.toFixed(3)})` : `rgba(98, 70, 234, ${(p.alpha * 0.65).toFixed(3)})`);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      // Filo superior de cristal reactivo a la posición X del cursor
      const fx = Math.max(0.08, Math.min(0.92, mx / (width || 1)));
      const topG = ctx.createLinearGradient(0, 0, width, 0);
      topG.addColorStop(0, 'rgba(140, 124, 255, 0)');
      topG.addColorStop(fx, dark ? `rgba(220, 212, 255, ${(0.42 * intensity).toFixed(3)})` : `rgba(98, 70, 234, ${(0.36 * intensity).toFixed(3)})`);
      topG.addColorStop(1, 'rgba(140, 124, 255, 0)');
      ctx.fillStyle = topG;
      ctx.fillRect(0, 0, width, 1.5);
    };

    const drawStarSpark = (x: number, y: number, rad: number, alpha: number, dark: boolean) => {
      ctx.fillStyle = dark ? `rgba(235, 230, 255, ${alpha.toFixed(3)})` : `rgba(98, 70, 234, ${(alpha * 0.85).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(x, y, rad, 0, Math.PI * 2);
      ctx.fill();

      // Mini destello en cruz óptica (+) para estrellas protagonistas
      if (rad > 1.75) {
        const arm = rad * 2.8;
        ctx.strokeStyle = dark ? `rgba(220, 212, 255, ${(alpha * 0.55).toFixed(3)})` : `rgba(98, 70, 234, ${(alpha * 0.45).toFixed(3)})`;
        ctx.lineWidth = 0.7;
        ctx.beginPath();
        ctx.moveTo(x - arm, y); ctx.lineTo(x + arm, y);
        ctx.moveTo(x, y - arm); ctx.lineTo(x, y + arm);
        ctx.stroke();
      }
    };

    const drawRareShootingStar = (dark: boolean, period = 8.5) => {
      const cycle = time % period;
      if (cycle < 1.05) {
        const p = cycle / 1.05;
        const sx = width * (0.20 + p * 0.62);
        const sy = height * (0.08 + p * 0.25);
        const len = 95;
        const lg = ctx.createLinearGradient(sx, sy, sx - len, sy - len * 0.42);
        const a = Math.sin(p * Math.PI) * 0.58;
        lg.addColorStop(0, dark ? `rgba(240, 236, 255, ${a.toFixed(3)})` : `rgba(98, 70, 234, ${a.toFixed(3)})`);
        lg.addColorStop(1, 'rgba(169, 157, 255, 0)');
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - len, sy - len * 0.42);
        ctx.strokeStyle = lg;
        ctx.lineWidth = 1.15;
        ctx.stroke();
      }
    };

    /* S1. EDICIÓN MAESTRA — Cielo + Marco + Doble Paralaje + Triángulos + Eco clic */
    const drawSigMaster = (dark: boolean, mx: number, my: number) => {
      drawSoftFrame(dark, mx, 1);

      const px = (mx - width * 0.5) / (width || 1);
      const py = (my - height * 0.5) / (height || 1);

      // Capa trasera macro (paralaje inverso + estrellas + vértices)
      const rBack = isCompactViewport() ? 48 : 62;
      const oxB = -px * 22 + Math.sin(time * 0.16) * 8;
      const oyB = -py * 16 + Math.cos(time * 0.14) * 5;

      ctx.beginPath();
      forEachHex(rBack, oxB, oyB, (cx, cy) => traceHexPath(cx, cy, rBack - 2.2));
      ctx.strokeStyle = dark ? 'rgba(140, 124, 255, 0.11)' : 'rgba(98, 70, 234, 0.095)';
      ctx.lineWidth = 0.95;
      ctx.stroke();

      const nearStars: Array<{ x: number; y: number; prox: number }> = [];
      forEachHex(rBack, oxB, oyB, (cx, cy, c, row) => {
        const vx = cx + (rBack - 2.2);
        const vy = cy;
        const dc = Math.hypot(vx - mx, vy - my);
        const prox = dc < 250 ? Math.pow(1 - dc / 250, 1.7) * (0.35 + 0.65 * mouse.active) : 0;
        const tw = 0.48 + 0.52 * Math.sin(time * 0.85 + c * 1.4 + row * 0.9);
        const isStar = (Math.abs(c * 3 + row * 5) % 3) === 0;

        if (isStar || prox > 0.15) {
          drawStarSpark(vx, vy, 0.95 + tw * 0.75 + prox * 1.35, 0.20 * tw + prox * 0.68, dark);
          if (prox > 0.24) nearStars.push({ x: vx, y: vy, prox });
        }

        // Eco del clic encendiendo el panal trasero
        for (const rip of ripples) {
          const age = time - rip.startTime;
          const band = Math.abs(Math.hypot(cx - rip.x, cy - rip.y) - age * 430);
          if (band < 68) {
            const e = (1 - band / 68) * Math.max(0, 1 - age / 2.2);
            ctx.beginPath();
            traceHexPath(cx, cy, rBack - 2.5);
            ctx.strokeStyle = dark ? `rgba(210, 198, 255, ${(e * 0.45).toFixed(3)})` : `rgba(98, 70, 234, ${(e * 0.38).toFixed(3)})`;
            ctx.lineWidth = 1.25;
            ctx.stroke();
          }
        }
      });

      // Triángulos efímeros sutiles entre estrellas cercanas al cursor
      if (nearStars.length >= 2) {
        for (let i = 0; i < nearStars.length; i++) {
          const a = nearStars[i];
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mx, my);
          ctx.strokeStyle = dark ? `rgba(210, 198, 255, ${(a.prox * 0.28).toFixed(3)})` : `rgba(98, 70, 234, ${(a.prox * 0.22).toFixed(3)})`;
          ctx.lineWidth = 0.65;
          ctx.stroke();

          if (i + 1 < nearStars.length) {
            const b = nearStars[i + 1];
            if (Math.hypot(a.x - b.x, a.y - b.y) < 180) {
              ctx.beginPath();
              ctx.moveTo(a.x, a.y);
              ctx.lineTo(b.x, b.y);
              ctx.strokeStyle = dark ? `rgba(181, 167, 255, ${(Math.min(a.prox, b.prox) * 0.32).toFixed(3)})` : `rgba(98, 70, 234, ${(Math.min(a.prox, b.prox) * 0.25).toFixed(3)})`;
              ctx.lineWidth = 0.6;
              ctx.stroke();
            }
          }
        }
      }

      // Capa delantera fina (paralaje directo + halo de cristal)
      const rFront = isCompactViewport() ? 20 : 22;
      const oxF = px * 26;
      const oyF = py * 20;

      ctx.beginPath();
      forEachHex(rFront, oxF, oyF, (cx, cy) => traceHexPath(cx, cy, rFront - 1.2));
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.042)' : 'rgba(20, 20, 19, 0.046)';
      ctx.lineWidth = 0.62;
      ctx.stroke();

      forEachHex(rFront, oxF, oyF, (cx, cy) => {
        const dc = Math.hypot(cx - mx, cy - my);
        if (dc < 185 && mouse.active > 0.04) {
          const v = Math.pow(1 - dc / 185, 1.8) * mouse.active;
          ctx.beginPath();
          traceHexPath(cx, cy, rFront - 1.6);
          ctx.fillStyle = dark ? `rgba(155, 138, 255, ${(v * 0.14).toFixed(3)})` : `rgba(98, 70, 234, ${(v * 0.10).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = dark ? `rgba(218, 210, 255, ${(v * 0.36).toFixed(3)})` : `rgba(98, 70, 234, ${(v * 0.30).toFixed(3)})`;
          ctx.lineWidth = 0.8;
          ctx.stroke();
        }
      });

      // Un pulso silencioso ocasional recorriendo una arista
      const s = hexSignals[0];
      const dxB = rBack * 1.5;
      const dyB = rBack * Math.sqrt(3);
      const pos = ((time * 0.16 + s.offset) % 1.4 - 0.2) * Math.ceil(width / dxB);
      const ci = Math.floor(pos);
      const f = pos - ci;
      const rowB = 2;
      const x1 = oxB + ci * dxB;
      const y1 = oyB + rowB * dyB + (Math.abs(ci) % 2 === 1 ? dyB * 0.5 : 0);
      const x2 = oxB + (ci + 1) * dxB;
      const y2 = oyB + rowB * dyB + (Math.abs(ci + 1) % 2 === 1 ? dyB * 0.5 : 0);
      const hx = x1 + (x2 - x1) * f;
      const hy = y1 + (y2 - y1) * f;
      const lg = ctx.createLinearGradient(x1, y1, hx, hy);
      lg.addColorStop(0, 'rgba(169, 157, 255, 0)');
      lg.addColorStop(1, dark ? 'rgba(228, 222, 255, 0.72)' : 'rgba(98, 70, 234, 0.58)');
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(hx, hy);
      ctx.strokeStyle = lg; ctx.lineWidth = 1.6; ctx.stroke();

      drawRareShootingStar(dark, 9.5);
      drawRipples(dark);
    };

    /* S2. CIELO + DUAL — fusión limpia directa */
    const drawSigSkyDual = (dark: boolean, mx: number, my: number) => {
      drawSoftFrame(dark, mx, 0.85);
      const px = (mx - width * 0.5) / (width || 1);
      const py = (my - height * 0.5) / (height || 1);

      const rBack = isCompactViewport() ? 46 : 58;
      const oxB = -px * 20;
      const oyB = -py * 15;
      ctx.beginPath();
      forEachHex(rBack, oxB, oyB, (cx, cy) => traceHexPath(cx, cy, rBack - 2));
      ctx.strokeStyle = dark ? 'rgba(140, 124, 255, 0.125)' : 'rgba(98, 70, 234, 0.105)';
      ctx.lineWidth = 1;
      ctx.stroke();

      forEachHex(rBack, oxB, oyB, (cx, cy, c, row) => {
        const vx = cx + (rBack - 2);
        const vy = cy;
        const dc = Math.hypot(vx - mx, vy - my);
        const near = dc < 220 ? Math.pow(1 - dc / 220, 1.8) * (0.35 + 0.65 * mouse.active) : 0;
        const tw = 0.5 + 0.5 * Math.sin(time * 0.9 + c * 1.2 + row * 0.8);
        if ((Math.abs(c * 3 + row * 5) % 4) === 0 || near > 0.15) {
          ctx.beginPath();
          ctx.arc(vx, vy, 1.0 + tw * 0.8 + near * 1.4, 0, Math.PI * 2);
          ctx.fillStyle = dark ? `rgba(232, 226, 255, ${(0.22 * tw + near * 0.65).toFixed(3)})` : `rgba(98, 70, 234, ${(0.20 * tw + near * 0.55).toFixed(3)})`;
          ctx.fill();
        }
        if (near > 0.32 && mouse.active > 0.05) {
          ctx.beginPath(); ctx.moveTo(vx, vy); ctx.lineTo(mx, my);
          ctx.strokeStyle = dark ? `rgba(210, 198, 255, ${(near * 0.30).toFixed(3)})` : `rgba(98, 70, 234, ${(near * 0.24).toFixed(3)})`;
          ctx.lineWidth = 0.65; ctx.stroke();
        }
      });

      const rFront = isCompactViewport() ? 20 : 22;
      const oxF = px * 22;
      const oyF = py * 17;
      ctx.beginPath();
      forEachHex(rFront, oxF, oyF, (cx, cy) => traceHexPath(cx, cy, rFront - 1.2));
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.044)' : 'rgba(20, 20, 19, 0.048)';
      ctx.lineWidth = 0.62;
      ctx.stroke();

      forEachHex(rFront, oxF, oyF, (cx, cy) => {
        const dc = Math.hypot(cx - mx, cy - my);
        if (dc < 185 && mouse.active > 0.04) {
          const v = Math.pow(1 - dc / 185, 1.8) * mouse.active;
          ctx.beginPath();
          traceHexPath(cx, cy, rFront - 1.6);
          ctx.fillStyle = dark ? `rgba(169, 157, 255, ${(v * 0.15).toFixed(3)})` : `rgba(98, 70, 234, ${(v * 0.11).toFixed(3)})`;
          ctx.fill();
        }
      });
      drawRipples(dark);
    };

    /* S3. TRIPLE PLANO — 3 capas reales + eco al clic */
    const drawSigTripleParallax = (dark: boolean, mx: number, my: number) => {
      drawSoftFrame(dark, mx, 0.8);
      const px = (mx - width * 0.5) / (width || 1);
      const py = (my - height * 0.5) / (height || 1);

      const layers = [
        { r: isCompactViewport() ? 72 : 96, fx: -34, fy: -26, col: dark ? 'rgba(140, 124, 255, 0.085)' : 'rgba(98, 70, 234, 0.075)', lw: 1.15, delay: 0.18 },
        { r: isCompactViewport() ? 36 : 44, fx: -8, fy: -6, col: dark ? 'rgba(181, 167, 255, 0.11)' : 'rgba(98, 70, 234, 0.09)', lw: 0.85, delay: 0.08 },
        { r: isCompactViewport() ? 18 : 20, fx: 28, fy: 22, col: dark ? 'rgba(244, 243, 240, 0.045)' : 'rgba(20, 20, 19, 0.048)', lw: 0.62, delay: 0 },
      ];

      for (const layer of layers) {
        const ox = px * layer.fx;
        const oy = py * layer.fy;
        ctx.beginPath();
        forEachHex(layer.r, ox, oy, (cx, cy) => traceHexPath(cx, cy, layer.r - 1.5));
        ctx.strokeStyle = layer.col;
        ctx.lineWidth = layer.lw;
        ctx.stroke();

        // Eco con retardo distinto por profundidad
        for (const rip of ripples) {
          const age = time - rip.startTime - layer.delay;
          if (age < 0 || age > 2.2) continue;
          const front = age * 430;
          forEachHex(layer.r, ox, oy, (cx, cy) => {
            const band = Math.abs(Math.hypot(cx - rip.x, cy - rip.y) - front);
            if (band < 58) {
              const e = (1 - band / 58) * Math.max(0, 1 - age / 2.2);
              ctx.beginPath();
              traceHexPath(cx, cy, layer.r - 1.8);
              ctx.strokeStyle = dark
                ? `rgba(210, 198, 255, ${(e * 0.45).toFixed(3)})`
                : `rgba(98, 70, 234, ${(e * 0.36).toFixed(3)})`;
              ctx.lineWidth = layer.lw + 0.5;
              ctx.stroke();
            }
          });
        }
      }

      // Foco en capa intermedia
      forEachHex(layers[1].r, px * layers[1].fx, py * layers[1].fy, (cx, cy) => {
        const dc = Math.hypot(cx - mx, cy - my);
        if (dc < 190 && mouse.active > 0.04) {
          const v = Math.pow(1 - dc / 190, 1.8) * mouse.active;
          ctx.beginPath();
          traceHexPath(cx, cy, layers[1].r - 2);
          ctx.fillStyle = dark ? `rgba(155, 138, 255, ${(v * 0.14).toFixed(3)})` : `rgba(98, 70, 234, ${(v * 0.10).toFixed(3)})`;
          ctx.fill();
        }
      });
    };

    /* S4. CIELO PROFUNDO — estrellas en cruz, triángulos efímeros y fugaz */
    const drawSigDeepSky = (dark: boolean, mx: number, my: number) => {
      drawSoftFrame(dark, mx, 1.05);
      const r = isCompactViewport() ? 36 : 44;

      ctx.beginPath();
      forEachHex(r, 0, 0, (cx, cy) => traceHexPath(cx, cy, r - 2));
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.03)' : 'rgba(20, 20, 19, 0.035)';
      ctx.lineWidth = 0.65;
      ctx.stroke();

      const active: Array<{ x: number; y: number; near: number }> = [];
      forEachHex(r, 0, 0, (cx, cy, c, row) => {
        const vx = cx + (r - 2);
        const vy = cy;
        const dc = Math.hypot(vx - mx, vy - my);
        const near = dc < 270 ? Math.pow(1 - dc / 270, 1.65) * (0.35 + 0.65 * mouse.active) : 0;
        const tw = 0.45 + 0.55 * Math.sin(time * 0.95 + c * 1.7 + row * 1.1);
        const major = (Math.abs(c * 7 + row * 13) % 5) === 0;

        if (major || near > 0.16) {
          drawStarSpark(vx, vy, (major ? 1.5 : 0.9) + tw * 0.7 + near * 1.4, (major ? 0.48 : 0.22) * tw + near * 0.6, dark);
          if (near > 0.18) active.push({ x: vx, y: vy, near });
        }
      });

      // Triángulos translúcidos entre las 3 estrellas más cercanas al cursor
      if (active.length >= 3) {
        active.sort((a, b) => b.near - a.near);
        const [s0, s1, s2] = active;
        const alpha = Math.min(s0.near, s1.near, s2.near) * 0.24;
        if (alpha > 0.03) {
          ctx.beginPath();
          ctx.moveTo(s0.x, s0.y);
          ctx.lineTo(s1.x, s1.y);
          ctx.lineTo(s2.x, s2.y);
          ctx.closePath();
          ctx.fillStyle = dark ? `rgba(140, 124, 255, ${(alpha * 0.45).toFixed(3)})` : `rgba(98, 70, 234, ${(alpha * 0.35).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = dark ? `rgba(210, 198, 255, ${alpha.toFixed(3)})` : `rgba(98, 70, 234, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      }

      drawRareShootingStar(dark, 6.5);
      drawRipples(dark);
    };

    /* S5. FILOS DE LUZ — doble paralaje + destellos viajando en aristas */
    const drawSigEdgeSparks = (dark: boolean, mx: number, my: number) => {
      drawSoftFrame(dark, mx, 0.9);
      const px = (mx - width * 0.5) / (width || 1);
      const py = (my - height * 0.5) / (height || 1);

      const rBack = isCompactViewport() ? 48 : 60;
      const oxB = -px * 22;
      const oyB = -py * 16;
      const dxB = rBack * 1.5;
      const dyB = rBack * Math.sqrt(3);

      ctx.beginPath();
      forEachHex(rBack, oxB, oyB, (cx, cy) => traceHexPath(cx, cy, rBack - 2));
      ctx.strokeStyle = dark ? 'rgba(140, 124, 255, 0.12)' : 'rgba(98, 70, 234, 0.10)';
      ctx.lineWidth = 1;
      ctx.stroke();

      // Destellos de luz deslizándose por aristas del panal trasero
      ctx.lineCap = 'round';
      for (const sig of hexSignals.slice(0, 8)) {
        const totalCols = Math.ceil(width / dxB) + 2;
        const pos = ((time * sig.speed * 0.8 + sig.offset) % 1.4 - 0.2) * totalCols;
        const ci = Math.floor(pos);
        const f = pos - ci;
        const rowB = sig.rowSeed % Math.max(3, Math.ceil(height / dyB));
        const x1 = oxB + ci * dxB;
        const y1 = oyB + rowB * dyB + (Math.abs(ci) % 2 === 1 ? dyB * 0.5 : 0);
        const x2 = oxB + (ci + 1) * dxB;
        const y2 = oyB + rowB * dyB + (Math.abs(ci + 1) % 2 === 1 ? dyB * 0.5 : 0);
        const hx = x1 + (x2 - x1) * f;
        const hy = y1 + (y2 - y1) * f;
        const lg = ctx.createLinearGradient(x1, y1, hx, hy);
        lg.addColorStop(0, 'rgba(169, 157, 255, 0)');
        lg.addColorStop(1, dark ? 'rgba(228, 222, 255, 0.65)' : 'rgba(98, 70, 234, 0.52)');
        ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo(hx, hy);
        ctx.strokeStyle = lg; ctx.lineWidth = 1.6; ctx.stroke();
      }

      // Capa delantera fina en paralaje inverso
      const rFront = isCompactViewport() ? 20 : 22;
      ctx.beginPath();
      forEachHex(rFront, px * 24, py * 18, (cx, cy) => traceHexPath(cx, cy, rFront - 1.2));
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.045)' : 'rgba(20, 20, 19, 0.05)';
      ctx.lineWidth = 0.62;
      ctx.stroke();

      // Arco sutil en el horizonte inferior
      const arcR = Math.max(width, height) * 1.15;
      ctx.beginPath();
      ctx.arc(width * 0.5, height + arcR * 0.9, arcR, Math.PI * 1.32, Math.PI * 1.68);
      ctx.strokeStyle = dark ? 'rgba(181, 167, 255, 0.16)' : 'rgba(98, 70, 234, 0.14)';
      ctx.lineWidth = 1;
      ctx.stroke();

      drawRipples(dark);
    };

    /* S6. BRUMA + MARCO — Cielo + Marco + Niebla Andina */
    const drawSigMistFrame = (dark: boolean, mx: number, my: number) => {
      drawSoftFrame(dark, mx, 1.0);

      for (const m of mistPatches.slice(0, 6)) {
        const driftX = ((((m.x + time * m.speed * 1.2) % 1.5) + 1.5) % 1.5) - 0.25;
        const cx = driftX * width;
        const cy = m.y * height + Math.sin(time * 0.25 + m.phase) * 20;
        const rx = m.rx * width;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx);
        g.addColorStop(0, dark ? 'rgba(140, 124, 255, 0.11)' : 'rgba(98, 70, 234, 0.08)');
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      const r = isCompactViewport() ? 34 : 42;
      forEachHex(r, 0, 0, (cx, cy, c, row) => {
        const dc = Math.hypot(cx - mx, cy - my);
        const near = dc < 250 ? Math.pow(1 - dc / 250, 1.7) * (0.35 + 0.65 * mouse.active) : 0;
        const tw = 0.5 + 0.5 * Math.sin(time * 0.8 + c * 1.3 + row * 0.7);
        ctx.beginPath();
        traceHexPath(cx, cy, r - 2);
        ctx.strokeStyle = near > 0.06
          ? dark ? `rgba(210, 198, 255, ${(0.12 + near * 0.36).toFixed(3)})` : `rgba(98, 70, 234, ${(0.10 + near * 0.32).toFixed(3)})`
          : dark ? 'rgba(244, 243, 240, 0.032)' : 'rgba(20, 20, 19, 0.036)';
        ctx.lineWidth = 0.7;
        ctx.stroke();

        if ((Math.abs(c * 3 + row * 5) % 4) === 0 || near > 0.22) {
          drawStarSpark(cx + (r - 2), cy, 0.9 + tw * 0.7 + near * 1.2, 0.22 * tw + near * 0.6, dark);
        }
      });
      drawRipples(dark);
    };

    /* S7. PULSO ASTRAL — doble panal + señales saltando entre estrellas */
    const drawSigAstralPulse = (dark: boolean, mx: number, my: number) => {
      drawSoftFrame(dark, mx, 0.85);
      const px = (mx - width * 0.5) / (width || 1);
      const py = (my - height * 0.5) / (height || 1);

      const rBack = isCompactViewport() ? 46 : 56;
      const oxB = -px * 18;
      const oyB = -py * 14;
      ctx.beginPath();
      forEachHex(rBack, oxB, oyB, (cx, cy) => traceHexPath(cx, cy, rBack - 2));
      ctx.strokeStyle = dark ? 'rgba(140, 124, 255, 0.11)' : 'rgba(98, 70, 234, 0.09)';
      ctx.lineWidth = 0.95;
      ctx.stroke();

      const stars: Array<{ x: number; y: number }> = [];
      forEachHex(rBack, oxB, oyB, (cx, cy, c, row) => {
        if ((Math.abs(c * 3 + row * 5) % 3) === 0) {
          const vx = cx + (rBack - 2);
          const tw = 0.5 + 0.5 * Math.sin(time * 1.1 + c * 1.4 + row * 0.9);
          drawStarSpark(vx, cy, 1.1 + tw * 0.75, 0.28 + tw * 0.34, dark);
          stars.push({ x: vx, y: cy });
        }
      });

      // Señales viajando entre parejas de estrellas
      for (let i = 0; i + 1 < stars.length; i += 4) {
        const a = stars[i];
        const b = stars[i + 1];
        if (Math.hypot(a.x - b.x, a.y - b.y) > 280) continue;
        const p = (time * 0.28 + i * 0.17) % 1;
        const sx = a.x + (b.x - a.x) * p;
        const sy = a.y + (b.y - a.y) * p;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y);
        ctx.strokeStyle = dark ? 'rgba(169, 157, 255, 0.08)' : 'rgba(98, 70, 234, 0.07)';
        ctx.lineWidth = 0.65; ctx.stroke();

        ctx.beginPath(); ctx.arc(sx, sy, 1.8, 0, Math.PI * 2);
        ctx.fillStyle = dark ? 'rgba(235, 230, 255, 0.78)' : 'rgba(98, 70, 234, 0.68)';
        ctx.fill();
      }

      const rFront = isCompactViewport() ? 20 : 22;
      ctx.beginPath();
      forEachHex(rFront, px * 22, py * 17, (cx, cy) => traceHexPath(cx, cy, rFront - 1.2));
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.036)' : 'rgba(20, 20, 19, 0.042)';
      ctx.lineWidth = 0.6;
      ctx.stroke();
      drawRipples(dark);
    };

    /* S8. DUAL CRISTAL — doble paralaje + refracción cromática en cruces */
    const drawSigDualCrystal = (dark: boolean, mx: number, my: number) => {
      drawSoftFrame(dark, mx, 0.8);
      const px = (mx - width * 0.5) / (width || 1);
      const py = (my - height * 0.5) / (height || 1);

      // Dispersión cromática suave siguiendo al cursor entre las dos capas
      const spread = 24 + mouse.active * 26;
      const specCols = dark
        ? [{ dx: -spread, c: 'rgba(92, 138, 255, 0.14)' }, { dx: 0, c: 'rgba(155, 138, 255, 0.18)' }, { dx: spread, c: 'rgba(220, 174, 255, 0.12)' }]
        : [{ dx: -spread, c: 'rgba(84, 128, 245, 0.09)' }, { dx: 0, c: 'rgba(98, 70, 234, 0.12)' }, { dx: spread, c: 'rgba(168, 124, 245, 0.08)' }];
      for (const sp of specCols) {
        const g = ctx.createRadialGradient(mx + sp.dx, my, 0, mx + sp.dx, my, 240);
        g.addColorStop(0, sp.c);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      const rBack = isCompactViewport() ? 48 : 60;
      ctx.beginPath();
      forEachHex(rBack, -px * 22, -py * 16, (cx, cy) => traceHexPath(cx, cy, rBack - 2));
      ctx.strokeStyle = dark ? 'rgba(169, 157, 255, 0.16)' : 'rgba(98, 70, 234, 0.13)';
      ctx.lineWidth = 1.05;
      ctx.stroke();

      const rFront = isCompactViewport() ? 20 : 22;
      ctx.beginPath();
      forEachHex(rFront, px * 24, py * 18, (cx, cy) => traceHexPath(cx, cy, rFront - 1.2));
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.055)' : 'rgba(20, 20, 19, 0.058)';
      ctx.lineWidth = 0.65;
      ctx.stroke();

      forEachHex(rFront, px * 24, py * 18, (cx, cy) => {
        const dc = Math.hypot(cx - mx, cy - my);
        if (dc < 180 && mouse.active > 0.04) {
          const v = Math.pow(1 - dc / 180, 1.8) * mouse.active;
          ctx.beginPath();
          traceHexPath(cx, cy, rFront - 1.5);
          ctx.strokeStyle = dark ? `rgba(228, 222, 255, ${(v * 0.45).toFixed(3)})` : `rgba(98, 70, 234, ${(v * 0.36).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        }
      });
      drawRipples(dark);
    };

    /* ══════════════════════════════════════════════════════════
     * HEX ULTIMATE — 8 fusiones insignia UI/UX
     * ══════════════════════════════════════════════════════════ */

    /* U1. HEX · AURORA + PULSO + VÉRTICES */
    const drawHexAuroraPulse = (dark: boolean, mx: number, my: number) => {
      // Aurora profunda en el fondo
      const orbs = [
        { x: width * (0.72 + Math.sin(time * 0.23) * 0.08), y: height * (0.30 + Math.cos(time * 0.19) * 0.08), r: 0.48, d: 'rgba(140, 124, 255, 0.28)', l: 'rgba(98, 70, 234, 0.18)' },
        { x: width * (0.20 + Math.cos(time * 0.18) * 0.09), y: height * (0.68 + Math.sin(time * 0.21) * 0.08), r: 0.42, d: 'rgba(84, 130, 255, 0.18)', l: 'rgba(116, 134, 245, 0.13)' },
        { x: mx / (width || 1), y: my / (height || 1), r: 0.34, d: 'rgba(196, 152, 255, 0.18)', l: 'rgba(120, 95, 247, 0.12)' },
      ];
      for (const o of orbs) {
        const g = ctx.createRadialGradient(o.x * width, o.y * height, 0, o.x * width, o.y * height, Math.max(width, height) * o.r);
        g.addColorStop(0, dark ? o.d : o.l);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      const r = isCompactViewport() ? 26 : 30;
      const autoWaveT = (time * 0.22) % 1;
      const autoR = autoWaveT * Math.max(width, height) * 0.72;

      ctx.beginPath();
      forEachHex(r, 0, 0, (cx, cy) => traceHexPath(cx, cy, r - 1.6));
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.055)' : 'rgba(20, 20, 19, 0.055)';
      ctx.lineWidth = 0.75;
      ctx.stroke();

      forEachHex(r, 0, 0, (cx, cy) => {
        let energy = 0;
        const dc = Math.hypot(cx - mx, cy - my);
        if (dc < 230) energy = Math.max(energy, Math.pow(1 - dc / 230, 1.7) * (0.35 + 0.65 * mouse.active));

        const da = Math.abs(Math.hypot(cx - width * 0.72, cy - height * 0.42) - autoR);
        if (da < 70) energy = Math.max(energy, (1 - da / 70) * Math.sin(autoWaveT * Math.PI) * 0.72);

        for (const rip of ripples) {
          const age = time - rip.startTime;
          const band = Math.abs(Math.hypot(cx - rip.x, cy - rip.y) - age * 460);
          if (band < 75) energy = Math.max(energy, (1 - band / 75) * Math.max(0, 1 - age / 2.4) * 1.1);
        }

        if (energy > 0.06) {
          const e = Math.min(1, energy);
          ctx.beginPath();
          traceHexPath(cx, cy, r - 2.0);
          ctx.fillStyle = dark
            ? `rgba(169, 157, 255, ${(e * 0.14).toFixed(3)})`
            : `rgba(98, 70, 234, ${(e * 0.10).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = dark
            ? `rgba(220, 212, 255, ${(0.18 + e * 0.56).toFixed(3)})`
            : `rgba(98, 70, 234, ${(0.15 + e * 0.46).toFixed(3)})`;
          ctx.lineWidth = 0.9 + e * 0.55;
          ctx.stroke();

          if (e > 0.45) {
            for (let k = 0; k < 6; k += 2) {
              const a = (Math.PI / 3) * k;
              ctx.beginPath();
              ctx.arc(cx + Math.cos(a) * (r - 2), cy + Math.sin(a) * (r - 2), 1.5, 0, Math.PI * 2);
              ctx.fillStyle = dark ? `rgba(255, 255, 255, ${(e * 0.75).toFixed(3)})` : `rgba(98, 70, 234, ${(e * 0.7).toFixed(3)})`;
              ctx.fill();
            }
          }
        }
      });
    };

    /* U2. HEX · MACRO + CIRCUITO + NIEBLA */
    const drawHexMacroCircuit = (dark: boolean, mx: number, my: number) => {
      const r = isCompactViewport() ? 46 : 58;
      const dxStep = r * 1.5;
      const dyStep = r * Math.sqrt(3);

      // Bruma muy sutil de fondo
      for (const m of mistPatches.slice(0, 4)) {
        const driftX = ((((m.x + time * m.speed * 1.1) % 1.4) + 1.4) % 1.4) - 0.2;
        const g = ctx.createRadialGradient(driftX * width, m.y * height, 0, driftX * width, m.y * height, m.rx * width * 0.8);
        g.addColorStop(0, dark ? 'rgba(140, 124, 255, 0.11)' : 'rgba(98, 70, 234, 0.075)');
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      // Base macro arquitectónica
      forEachHex(r, 0, 0, (cx, cy) => {
        const dc = Math.hypot(cx - mx, cy - my);
        let vis = 0.06;
        if (dc < 300) vis = Math.max(vis, 0.06 + Math.pow(1 - dc / 300, 1.8) * 0.45 * (0.4 + 0.6 * mouse.active));
        ctx.beginPath();
        traceHexPath(cx, cy, r - 2.2);
        ctx.strokeStyle = dc < 240
          ? dark ? `rgba(181, 167, 255, ${vis.toFixed(3)})` : `rgba(98, 70, 234, ${(vis * 0.9).toFixed(3)})`
          : dark ? 'rgba(244, 243, 240, 0.055)' : 'rgba(20, 20, 19, 0.06)';
        ctx.lineWidth = dc < 240 ? 1.05 : 0.75;
        ctx.stroke();

        if (dc < 180 && mouse.active > 0.05) {
          ctx.fillStyle = dark ? `rgba(140, 124, 255, ${(vis * 0.14).toFixed(3)})` : `rgba(98, 70, 234, ${(vis * 0.10).toFixed(3)})`;
          ctx.fill();
        }
      });

      // Señales luminosas de fibra recorriendo los vértices de las celdas grandes
      ctx.lineCap = 'round';
      for (const sig of hexSignals.slice(0, 12)) {
        const totalCols = Math.ceil(width / dxStep) + 2;
        const pos = ((time * sig.speed * 0.75 + sig.offset) % 1.3 - 0.15) * totalCols;
        const baseRow = sig.rowSeed % Math.max(3, Math.ceil(height / dyStep));
        const colIdx = Math.floor(pos);
        const frac = pos - colIdx;

        const c1 = colIdx;
        const cx1 = c1 * dxStep;
        const cy1 = baseRow * dyStep + (Math.abs(c1) % 2 === 1 ? dyStep * 0.5 : 0);
        const cx2 = (c1 + 1) * dxStep;
        const cy2 = baseRow * dyStep + (Math.abs(c1 + 1) % 2 === 1 ? dyStep * 0.5 : 0);

        const hx = cx1 + (cx2 - cx1) * frac;
        const hy = cy1 + (cy2 - cy1) * frac;

        const lg = ctx.createLinearGradient(cx1, cy1, hx, hy);
        lg.addColorStop(0, 'rgba(140, 124, 255, 0)');
        lg.addColorStop(1, dark ? 'rgba(220, 212, 255, 0.72)' : 'rgba(98, 70, 234, 0.58)');
        ctx.beginPath();
        ctx.moveTo(cx1, cy1);
        ctx.lineTo(hx, hy);
        ctx.strokeStyle = lg;
        ctx.lineWidth = 1.65;
        ctx.stroke();

        // Halo puntual en la cabeza
        const hGlow = ctx.createRadialGradient(hx, hy, 0, hx, hy, 18);
        hGlow.addColorStop(0, dark ? 'rgba(235, 230, 255, 0.65)' : 'rgba(98, 70, 234, 0.45)');
        hGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = hGlow;
        ctx.beginPath();
        ctx.arc(hx, hy, 18, 0, Math.PI * 2);
        ctx.fill();
      }
      drawRipples(dark);
    };

    /* U3. HEX · BIO-MALLA VIVA — hilos curl que encienden cada hexágono */
    const drawHexBioMesh = (dark: boolean, mx: number, my: number) => {
      const r = isCompactViewport() ? 22 : 24;
      const dxStep = r * 1.5;
      const dyStep = r * Math.sqrt(3);

      // Enfriar el mapa de calor lentamente
      for (const [key, val] of hexHeat.entries()) {
        const next = val - 0.016;
        if (next <= 0.02) hexHeat.delete(key);
        else hexHeat.set(key, next);
      }

      // Base sutil del micro-panal
      ctx.beginPath();
      forEachHex(r, 0, 0, (cx, cy) => traceHexPath(cx, cy, r - 1.2));
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.04)' : 'rgba(20, 20, 19, 0.044)';
      ctx.lineWidth = 0.68;
      ctx.stroke();

      // Actualizar partículas curl y depositar calor en la celda que pisan
      ctx.lineCap = 'round';
      for (const p of flowParticles) {
        const px = p.x * width;
        const py = p.y * height;
        let angle =
          Math.sin(p.x * 4.8 + time * 0.24) * 1.7 +
          Math.cos(p.y * 4.2 - time * 0.20) * 1.5;
        const dx = px - mx;
        const dy = py - my;
        const d = Math.hypot(dx, dy);
        if (d < 200 && mouse.active > 0.04) {
          angle += Math.atan2(dy, dx) * (1 - d / 200) * 0.45 * mouse.active;
        }
        p.x += Math.cos(angle) * p.speed * 1.1;
        p.y += Math.sin(angle) * p.speed * 1.1 * (width / (height || 1));
        p.life += 0.004;
        p.trail.push({ x: p.x * width, y: p.y * height });
        if (p.trail.length > 18) p.trail.shift();

        if (p.x < -0.05 || p.x > 1.05 || p.y < -0.05 || p.y > 1.05 || p.life > 1) {
          p.x = (p.x + 1.1) % 1;
          p.y = (p.y + 1.1) % 1;
          p.life = 0;
          p.trail.length = 0;
          continue;
        }

        // Registrar celda caliente
        const cEst = Math.round((p.x * width) / dxStep);
        const yOff = Math.abs(cEst) % 2 === 1 ? dyStep * 0.5 : 0;
        const rEst = Math.round((p.y * height - yOff) / dyStep);
        const hKey = `${cEst},${rEst}`;
        hexHeat.set(hKey, Math.min(1, (hexHeat.get(hKey) ?? 0) + 0.18));

        if (p.trail.length > 2) {
          const fadeLife = Math.sin(p.life * Math.PI);
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let i = 1; i < p.trail.length; i++) ctx.lineTo(p.trail[i].x, p.trail[i].y);
          const a = fadeLife * (p.accent ? (dark ? 0.34 : 0.28) : (dark ? 0.16 : 0.14));
          ctx.strokeStyle = p.accent
            ? dark ? `rgba(196, 184, 255, ${a.toFixed(3)})` : `rgba(98, 70, 234, ${a.toFixed(3)})`
            : dark ? `rgba(244, 243, 240, ${a.toFixed(3)})` : `rgba(20, 20, 19, ${a.toFixed(3)})`;
          ctx.lineWidth = p.accent ? 1.2 : 0.75;
          ctx.stroke();
        }
      }

      // Pintar las celdas calientes + cercanía al cursor
      for (const [key, val] of hexHeat.entries()) {
        const [cs, rs] = key.split(',');
        const c = Number(cs);
        const row = Number(rs);
        const cx = c * dxStep;
        const cy = row * dyStep + (Math.abs(c) % 2 === 1 ? dyStep * 0.5 : 0);
        ctx.beginPath();
        traceHexPath(cx, cy, r - 1.5);
        ctx.fillStyle = dark
          ? `rgba(140, 124, 255, ${(val * 0.22).toFixed(3)})`
          : `rgba(98, 70, 234, ${(val * 0.14).toFixed(3)})`;
        ctx.fill();
        ctx.strokeStyle = dark
          ? `rgba(210, 198, 255, ${(val * 0.52).toFixed(3)})`
          : `rgba(98, 70, 234, ${(val * 0.42).toFixed(3)})`;
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }

      if (mouse.active > 0.04) {
        const cCur = Math.round(mx / dxStep);
        const yOff = Math.abs(cCur) % 2 === 1 ? dyStep * 0.5 : 0;
        const rCur = Math.round((my - yOff) / dyStep);
        hexHeat.set(`${cCur},${rCur}`, 0.9);
      }
      drawRipples(dark);
    };

    /* U4. HEX · CRISTAL ESPECTRAL — dispersión cromática por faceta */
    const drawHexSpectralCrystal = (dark: boolean, mx: number, my: number) => {
      const r = isCompactViewport() ? 28 : 34;

      ctx.beginPath();
      forEachHex(r, 0, 0, (cx, cy) => traceHexPath(cx, cy, r - 1.6));
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.05)' : 'rgba(20, 20, 19, 0.055)';
      ctx.lineWidth = 0.72;
      ctx.stroke();

      forEachHex(r, 0, 0, (cx, cy) => {
        const dc = Math.hypot(cx - mx, cy - my);
        const near = dc < 270 ? Math.pow(1 - dc / 270, 1.65) * (0.4 + 0.6 * mouse.active) : 0;
        const drift = Math.sin(cx * 0.006 + time * 0.55) * Math.cos(cy * 0.005 - time * 0.4);
        const spec = Math.max(near, drift > 0.7 ? (drift - 0.7) * 1.15 : 0);

        if (spec > 0.06) {
          const rad = r - 2.0;
          const ang = Math.atan2(my - cy, mx - cx);
          const gx = Math.cos(ang) * rad;
          const gy = Math.sin(ang) * rad;
          const g = ctx.createLinearGradient(cx - gx, cy - gy, cx + gx, cy + gy);
          if (dark) {
            g.addColorStop(0, `rgba(92, 138, 255, ${(spec * 0.22).toFixed(3)})`);
            g.addColorStop(0.5, `rgba(169, 157, 255, ${(spec * 0.26).toFixed(3)})`);
            g.addColorStop(1, `rgba(226, 178, 255, ${(spec * 0.16).toFixed(3)})`);
          } else {
            g.addColorStop(0, `rgba(88, 128, 245, ${(spec * 0.14).toFixed(3)})`);
            g.addColorStop(0.5, `rgba(98, 70, 234, ${(spec * 0.18).toFixed(3)})`);
            g.addColorStop(1, `rgba(168, 118, 245, ${(spec * 0.11).toFixed(3)})`);
          }

          ctx.beginPath();
          traceHexPath(cx, cy, rad);
          ctx.fillStyle = g;
          ctx.fill();
          ctx.strokeStyle = dark
            ? `rgba(228, 222, 255, ${(0.14 + spec * 0.52).toFixed(3)})`
            : `rgba(98, 70, 234, ${(0.14 + spec * 0.44).toFixed(3)})`;
          ctx.lineWidth = 0.85 + spec * 0.5;
          ctx.stroke();
        }
      });
      drawRipples(dark);
    };

    /* U5. HEX · RELIEVE CENITAL — baldosas mate con foco de museo */
    const drawHexZenithTiles = (dark: boolean, mx: number, my: number) => {
      const r = isCompactViewport() ? 30 : 35;
      const lampX = width * 0.56 + (mx - width * 0.5) * 0.45;
      const lampY = -height * 0.08 + (my - height * 0.5) * 0.25;

      // Halo cenital suave detrás de la retícula
      const topGlow = ctx.createRadialGradient(lampX, lampY, 0, lampX, lampY, Math.max(width, height) * 0.65);
      topGlow.addColorStop(0, dark ? 'rgba(181, 167, 255, 0.22)' : 'rgba(98, 70, 234, 0.14)');
      topGlow.addColorStop(0.5, dark ? 'rgba(91, 70, 232, 0.06)' : 'rgba(120, 95, 247, 0.04)');
      topGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = topGlow;
      ctx.fillRect(0, 0, width, height);

      forEachHex(r, 0, 0, (cx, cy, c, row) => {
        const dl = Math.hypot(cx - mx, cy - my);
        const near = dl < 250 ? Math.pow(1 - dl / 250, 1.8) * (0.35 + 0.65 * mouse.active) : 0;
        const lampFall = Math.max(0, 1 - Math.hypot(cx - lampX, cy - lampY) / (Math.max(width, height) * 0.78));
        const breathe = Math.sin(time * 0.55 + c * 0.35 + row * 0.22) * 0.5 + 0.5;
        const lift = near * 5.2 + lampFall * 1.6 + breathe * 0.8;
        const rad = r - 2.6;

        ctx.beginPath();
        traceHexPath(cx, cy - lift, rad);
        if (dark) {
          const fillA = 0.28 + lampFall * 0.14 + near * 0.22;
          ctx.fillStyle = near > 0.12 ? `rgba(36, 33, 52, ${fillA.toFixed(3)})` : `rgba(19, 20, 25, ${fillA.toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(${near > 0.1 ? '196, 184, 255' : '244, 243, 240'}, ${(0.05 + lampFall * 0.11 + near * 0.42).toFixed(3)})`;
        } else {
          ctx.fillStyle = `rgba(255, 255, 255, ${(0.22 + lampFall * 0.32 + near * 0.30).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = `rgba(${near > 0.1 ? '98, 70, 234' : '20, 20, 19'}, ${(0.06 + lampFall * 0.08 + near * 0.34).toFixed(3)})`;
        }
        ctx.lineWidth = near > 0.1 ? 1.0 : 0.72;
        ctx.stroke();

        // Borde iluminado superior apuntando hacia el foco cenital
        const topA = (lampFall * 0.22 + near * 0.38) * (dark ? 1 : 1.3);
        ctx.beginPath();
        ctx.moveTo(cx - rad * 0.5, cy - lift - rad * 0.866);
        ctx.lineTo(cx + rad * 0.5, cy - lift - rad * 0.866);
        ctx.strokeStyle = dark
          ? `rgba(244, 240, 255, ${Math.min(0.65, topA).toFixed(3)})`
          : `rgba(255, 255, 255, ${Math.min(0.95, topA).toFixed(3)})`;
        ctx.lineWidth = 1.0;
        ctx.stroke();
      });
      drawRipples(dark);
    };

    /* U6. HEX · INTERFERENCIA VIVA — ondas 2D modulando tamaño y giro */
    const drawHexInterferenceLive = (dark: boolean, mx: number, my: number) => {
      const r = isCompactViewport() ? 22 : 24;
      const s1x = width * (0.28 + Math.sin(time * 0.22) * 0.09);
      const s1y = height * (0.44 + Math.cos(time * 0.19) * 0.08);
      const s2x = width * (0.74 + Math.cos(time * 0.21) * 0.08);
      const s2y = height * (0.56 + Math.sin(time * 0.18) * 0.09);

      forEachHex(r, 0, 0, (cx, cy) => {
        const d1 = Math.hypot(cx - s1x, cy - s1y);
        const d2 = Math.hypot(cx - s2x, cy - s2y);
        const dm = Math.hypot(cx - mx, cy - my);
        const w1 = Math.sin(d1 * 0.036 - time * 2.1);
        const w2 = Math.sin(d2 * 0.036 - time * 2.15);
        const wm = mouse.active > 0.04 ? Math.sin(dm * 0.05 - time * 2.8) * Math.exp(-dm / 300) * mouse.active : 0;
        const amp = (w1 + w2 + wm) / 2.6;
        const energy = Math.max(0, amp);

        const rad = r * (0.36 + energy * 0.56);
        const rot = energy * 0.35;

        ctx.beginPath();
        traceHexPath(cx, cy, rad, rot);
        if (energy > 0.32) {
          ctx.fillStyle = dark
            ? `rgba(155, 138, 255, ${(energy * 0.20).toFixed(3)})`
            : `rgba(98, 70, 234, ${(energy * 0.14).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = dark
            ? `rgba(210, 198, 255, ${(0.18 + energy * 0.52).toFixed(3)})`
            : `rgba(98, 70, 234, ${(0.16 + energy * 0.44).toFixed(3)})`;
          ctx.lineWidth = 0.9;
        } else {
          ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.048)' : 'rgba(20, 20, 19, 0.052)';
          ctx.lineWidth = 0.65;
        }
        ctx.stroke();
      });
      drawRipples(dark);
    };

    /* U7. HEX · LENTE DUAL — doble panal curvado por lente gravitacional */
    const drawHexGravitationalDual = (dark: boolean, mx: number, my: number) => {
      const px = (mx - width * 0.5) / (width || 1);
      const py = (my - height * 0.5) / (height || 1);

      const warp = (x: number, y: number): [number, number, number] => {
        const dx = x - mx;
        const dy = y - my;
        const d = Math.hypot(dx, dy);
        if (d > 2 && d < 280 && mouse.active > 0.02) {
          const f = Math.pow(1 - d / 280, 2) * mouse.active;
          const push = f * 26;
          return [x + (dx / d) * push, y + (dy / d) * push, f];
        }
        return [x, y, 0];
      };

      // Capa macro trasera
      const rBack = isCompactViewport() ? 48 : 62;
      ctx.beginPath();
      forEachHex(rBack, -px * 20, -py * 15, (cx, cy) => {
        const [wx, wy] = warp(cx, cy);
        traceHexPath(wx, wy, rBack - 2.2);
      });
      ctx.strokeStyle = dark ? 'rgba(140, 124, 255, 0.14)' : 'rgba(98, 70, 234, 0.11)';
      ctx.lineWidth = 1.05;
      ctx.stroke();

      // Capa nano delantera curvada
      const rFront = isCompactViewport() ? 18 : 20;
      forEachHex(rFront, px * 16, py * 12, (cx, cy) => {
        const [wx, wy, f] = warp(cx, cy);
        ctx.beginPath();
        traceHexPath(wx, wy, rFront - 1.2 - f * 2.5);
        if (f > 0.08) {
          ctx.fillStyle = dark ? `rgba(169, 157, 255, ${(f * 0.18).toFixed(3)})` : `rgba(98, 70, 234, ${(f * 0.13).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = dark ? `rgba(220, 212, 255, ${(0.22 + f * 0.56).toFixed(3)})` : `rgba(98, 70, 234, ${(0.18 + f * 0.45).toFixed(3)})`;
          ctx.lineWidth = 0.85;
          ctx.stroke();
        } else {
          ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.036)' : 'rgba(20, 20, 19, 0.042)';
          ctx.lineWidth = 0.6;
          ctx.stroke();
        }
      });
      drawRipples(dark);
    };

    /* U8. HEX · CIELO + MARCO — vértices estelares + enlaces + edge glow */
    const drawHexSkyFrame = (dark: boolean, mx: number, my: number) => {
      // Marco luminoso suave en los bordes
      const a = time * 0.28;
      const edgePts = [
        { x: width * (0.5 + Math.cos(a) * 0.44), y: 0 },
        { x: width, y: height * (0.5 + Math.sin(a * 0.8) * 0.38) },
        { x: width * (0.5 - Math.cos(a * 0.7) * 0.44), y: height },
      ];
      for (const ep of edgePts) {
        const g = ctx.createRadialGradient(ep.x, ep.y, 0, ep.x, ep.y, Math.max(width, height) * 0.34);
        g.addColorStop(0, dark ? 'rgba(140, 124, 255, 0.20)' : 'rgba(98, 70, 234, 0.12)');
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      const r = isCompactViewport() ? 34 : 42;
      forEachHex(r, 0, 0, (cx, cy, c, row) => {
        const dc = Math.hypot(cx - mx, cy - my);
        const near = dc < 240 ? Math.pow(1 - dc / 240, 1.8) * (0.35 + 0.65 * mouse.active) : 0;
        const tw = 0.5 + 0.5 * Math.sin(time * 0.9 + c * 1.3 + row * 0.8);

        ctx.beginPath();
        traceHexPath(cx, cy, r - 2.0);
        ctx.strokeStyle = near > 0.08
          ? dark ? `rgba(196, 184, 255, ${(0.12 + near * 0.36).toFixed(3)})` : `rgba(98, 70, 234, ${(0.10 + near * 0.30).toFixed(3)})`
          : dark ? 'rgba(244, 243, 240, 0.036)' : 'rgba(20, 20, 19, 0.042)';
        ctx.lineWidth = 0.7;
        ctx.stroke();

        // Micro-estrella en el vértice derecho
        const vx = cx + (r - 2);
        const vy = cy;
        if ((Math.abs(c * 3 + row * 5) % 4) === 0 || near > 0.2) {
          ctx.beginPath();
          ctx.arc(vx, vy, 1.0 + tw * 0.9 + near * 1.3, 0, Math.PI * 2);
          ctx.fillStyle = dark
            ? `rgba(235, 230, 255, ${(0.22 * tw + near * 0.65).toFixed(3)})`
            : `rgba(98, 70, 234, ${(0.20 * tw + near * 0.55).toFixed(3)})`;
          ctx.fill();
        }

        // Enlace fino al cursor cuando cruza una celda destacada
        if (near > 0.36 && mouse.active > 0.06) {
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(mx, my);
          ctx.strokeStyle = dark
            ? `rgba(210, 198, 255, ${((near - 0.3) * 0.36).toFixed(3)})`
            : `rgba(98, 70, 234, ${((near - 0.3) * 0.30).toFixed(3)})`;
          ctx.lineWidth = 0.65;
          ctx.stroke();
        }
      });
      drawRipples(dark);
    };

    /* ══════════════════════════════════════════════════════════
     * HEX LAB — 10 evoluciones del panal Micro-Hex
     * ══════════════════════════════════════════════════════════ */

    /* H1. HEX · PULSO EN ONDAS — ondas automáticas + ondas al clic */
    const drawHexPulseWaves = (dark: boolean, mx: number, my: number) => {
      const r = isCompactViewport() ? 24 : 26;
      const autoWaves = [
        { x: width * 0.72, y: height * 0.44, t: (time * 0.24) % 1 },
        { x: width * 0.24, y: height * 0.72, t: (time * 0.19 + 0.5) % 1 },
      ];
      const maxWaveR = Math.max(width, height) * 0.68;

      // Batch de base ultra-ligero
      ctx.beginPath();
      forEachHex(r, 0, 0, (cx, cy) => {
        traceHexPath(cx, cy, r - 1.5);
      });
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.042)' : 'rgba(20, 20, 19, 0.048)';
      ctx.lineWidth = 0.7;
      ctx.stroke();

      // Celdas encendidas por pulso, ondas de clic y cursor
      forEachHex(r, 0, 0, (cx, cy) => {
        let energy = 0;
        for (const w of autoWaves) {
          const d = Math.hypot(cx - w.x, cy - w.y);
          const front = w.t * maxWaveR;
          const band = Math.abs(d - front);
          if (band < 68) {
            energy = Math.max(energy, (1 - band / 68) * Math.sin(w.t * Math.PI) * 0.85);
          }
        }
        for (const rip of ripples) {
          const age = time - rip.startTime;
          const front = age * 460;
          const band = Math.abs(Math.hypot(cx - rip.x, cy - rip.y) - front);
          if (band < 75) {
            energy = Math.max(energy, (1 - band / 75) * Math.max(0, 1 - age / 2.4) * 1.15);
          }
        }
        const dc = Math.hypot(cx - mx, cy - my);
        if (dc < 210) {
          energy = Math.max(energy, Math.pow(1 - dc / 210, 1.7) * (0.35 + 0.65 * mouse.active));
        }

        if (energy > 0.07) {
          const e = Math.min(1, energy);
          ctx.beginPath();
          traceHexPath(cx, cy, r - 1.8 - (1 - e) * 1.5);
          ctx.fillStyle = dark
            ? `rgba(140, 124, 255, ${(e * 0.17).toFixed(3)})`
            : `rgba(98, 70, 234, ${(e * 0.12).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = dark
            ? `rgba(196, 184, 255, ${(0.14 + e * 0.52).toFixed(3)})`
            : `rgba(98, 70, 234, ${(0.12 + e * 0.44).toFixed(3)})`;
          ctx.lineWidth = 0.9 + e * 0.6;
          ctx.stroke();
        }
      });
    };

    /* H2. HEX · CIRCUITO VIVO — señales de fibra óptica saltando por aristas */
    const drawHexCircuit = (dark: boolean, mx: number, my: number) => {
      const r = isCompactViewport() ? 28 : 30;
      const dxStep = r * 1.5;
      const dyStep = r * Math.sqrt(3);

      // Base del panal
      ctx.beginPath();
      forEachHex(r, 0, 0, (cx, cy) => traceHexPath(cx, cy, r - 1.2));
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.048)' : 'rgba(20, 20, 19, 0.052)';
      ctx.lineWidth = 0.75;
      ctx.stroke();

      // Hover sutil de celdas
      forEachHex(r, 0, 0, (cx, cy) => {
        const d = Math.hypot(cx - mx, cy - my);
        if (d < 190 && mouse.active > 0.04) {
          const near = Math.pow(1 - d / 190, 2) * mouse.active;
          ctx.beginPath();
          traceHexPath(cx, cy, r - 1.6);
          ctx.fillStyle = dark ? `rgba(140, 124, 255, ${(near * 0.14).toFixed(3)})` : `rgba(98, 70, 234, ${(near * 0.10).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = dark ? `rgba(181, 167, 255, ${(near * 0.45).toFixed(3)})` : `rgba(98, 70, 234, ${(near * 0.36).toFixed(3)})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      });

      // Señales luminosas viajando por caminos en zigzag hexagonal
      ctx.lineCap = 'round';
      for (const sig of hexSignals) {
        const travel = (time * sig.speed + sig.offset) % 1.3 - 0.15;
        const baseCol = Math.floor(travel * Math.ceil(width / dxStep));
        const baseRow = (sig.rowSeed % Math.max(4, Math.ceil(height / dyStep)));
        const tailLen = 5;

        for (let k = 0; k < tailLen; k++) {
          const c = baseCol - k;
          const fade = 1 - k / tailLen;
          const cx1 = c * dxStep;
          const cy1 = baseRow * dyStep + (Math.abs(c) % 2 === 1 ? dyStep * 0.5 : 0);
          const cx2 = (c + 1) * dxStep;
          const cy2 = baseRow * dyStep + (Math.abs(c + 1) % 2 === 1 ? dyStep * 0.5 : 0);

          ctx.beginPath();
          ctx.moveTo(cx1, cy1);
          ctx.lineTo(cx2, cy2);
          ctx.strokeStyle = sig.accent
            ? dark ? `rgba(181, 167, 255, ${(fade * 0.58).toFixed(3)})` : `rgba(98, 70, 234, ${(fade * 0.48).toFixed(3)})`
            : dark ? `rgba(244, 243, 240, ${(fade * 0.38).toFixed(3)})` : `rgba(20, 20, 19, ${(fade * 0.30).toFixed(3)})`;
          ctx.lineWidth = 1.4 * fade + 0.5;
          ctx.stroke();

          if (k === 0) {
            ctx.beginPath();
            ctx.arc(cx2, cy2, 2.3, 0, Math.PI * 2);
            ctx.fillStyle = sig.accent ? (dark ? '#E2DCFF' : '#6246EA') : (dark ? '#FFFFFF' : '#141413');
            ctx.fill();
          }
        }
      }
      drawRipples(dark);
    };

    /* H3. HEX · NIEBLA REVELADA — panal + bruma suave */
    const drawHexMist = (dark: boolean, mx: number, my: number) => {
      const r = isCompactViewport() ? 22 : 24;
      // Primero la bruma atmosférica suave
      for (const m of mistPatches.slice(0, 6)) {
        const driftX = ((((m.x + time * m.speed * 1.4) % 1.4) + 1.4) % 1.4) - 0.2;
        const cx = driftX * width;
        const cy = m.y * height + Math.sin(time * 0.28 + m.phase) * 24;
        const rx = m.rx * width * 0.9;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rx);
        g.addColorStop(0, dark ? 'rgba(140, 124, 255, 0.14)' : 'rgba(98, 70, 234, 0.09)');
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      // Solo se dibujan nítidamente los hexágonos dentro de la niebla o cerca del cursor
      forEachHex(r, 0, 0, (cx, cy) => {
        let vis = 0;
        const dc = Math.hypot(cx - mx, cy - my);
        if (dc < 250) vis = Math.max(vis, Math.pow(1 - dc / 250, 1.5) * (0.4 + 0.6 * mouse.active));
        for (const m of mistPatches.slice(0, 5)) {
          const driftX = (((((m.x + time * m.speed * 1.4) % 1.4) + 1.4) % 1.4) - 0.2) * width;
          const myP = m.y * height + Math.sin(time * 0.28 + m.phase) * 24;
          const dm = Math.hypot(cx - driftX, cy - myP);
          const mr = m.rx * width * 0.65;
          if (dm < mr) vis = Math.max(vis, (1 - dm / mr) * 0.68);
        }

        if (vis > 0.06) {
          ctx.beginPath();
          traceHexPath(cx, cy, r - 1.5);
          ctx.strokeStyle = dark
            ? `rgba(181, 167, 255, ${(vis * 0.42).toFixed(3)})`
            : `rgba(98, 70, 234, ${(vis * 0.36).toFixed(3)})`;
          ctx.lineWidth = 0.8 + vis * 0.4;
          ctx.stroke();
          if (dc < 180) {
            ctx.fillStyle = dark
              ? `rgba(140, 124, 255, ${(vis * 0.10).toFixed(3)})`
              : `rgba(98, 70, 234, ${(vis * 0.075).toFixed(3)})`;
            ctx.fill();
          }
        }
      });
      drawRipples(dark);
    };

    /* H4. HEX · BALDOSAS MATE — relieve arquitectónico y brillo especular */
    const drawHexRelief = (dark: boolean, mx: number, my: number) => {
      const r = isCompactViewport() ? 30 : 34;

      forEachHex(r, 0, 0, (cx, cy, c, row) => {
        const dc = Math.hypot(cx - mx, cy - my);
        const near = dc < 240 ? Math.pow(1 - dc / 240, 1.8) * (0.35 + 0.65 * mouse.active) : 0;
        const breathe = Math.sin(time * 0.65 + c * 0.35 + row * 0.25) * 0.5 + 0.5;
        const lift = near * 4.5 + breathe * 1.2;

        ctx.beginPath();
        traceHexPath(cx, cy - lift, r - 2.6);

        if (dark) {
          const fillA = 0.24 + near * 0.28 + breathe * 0.06;
          ctx.fillStyle = near > 0.1
            ? `rgba(34, 32, 48, ${fillA.toFixed(3)})`
            : `rgba(20, 21, 27, ${fillA.toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = near > 0.08
            ? `rgba(181, 167, 255, ${(0.18 + near * 0.45).toFixed(3)})`
            : 'rgba(244, 243, 240, 0.07)';
        } else {
          ctx.fillStyle = near > 0.1
            ? `rgba(255, 255, 255, ${(0.55 + near * 0.28).toFixed(3)})`
            : `rgba(250, 249, 246, ${(0.35 + breathe * 0.12).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = near > 0.08
            ? `rgba(98, 70, 234, ${(0.16 + near * 0.40).toFixed(3)})`
            : 'rgba(20, 20, 19, 0.08)';
        }
        ctx.lineWidth = near > 0.1 ? 1.05 : 0.75;
        ctx.stroke();

        // Pequeño filo superior especular para sensación de baldosa biselada
        ctx.beginPath();
        ctx.moveTo(cx - (r - 4) * 0.5, cy - lift - (r - 4) * 0.866);
        ctx.lineTo(cx + (r - 4) * 0.5, cy - lift - (r - 4) * 0.866);
        ctx.strokeStyle = dark
          ? `rgba(255, 255, 255, ${(0.045 + near * 0.24).toFixed(3)})`
          : `rgba(255, 255, 255, ${(0.45 + near * 0.42).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      });
      drawRipples(dark);
    };

    /* H5. HEX · MACRO ARQUITECTÓNICO — hexágonos grandes, aireados */
    const drawHexMacro = (dark: boolean, mx: number, my: number) => {
      const r = isCompactViewport() ? 48 : 66;
      const ox = (mx - width * 0.5) * -0.025;
      const oy = (my - height * 0.5) * -0.025;

      ctx.beginPath();
      forEachHex(r, ox, oy, (cx, cy) => traceHexPath(cx, cy, r - 2));
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.068)' : 'rgba(20, 20, 19, 0.072)';
      ctx.lineWidth = 0.9;
      ctx.stroke();

      forEachHex(r, ox, oy, (cx, cy, c, row) => {
        const dc = Math.hypot(cx - mx, cy - my);
        const near = dc < 310 ? Math.pow(1 - dc / 310, 1.8) * (0.35 + 0.65 * mouse.active) : 0;
        const softCycle = Math.sin(time * 0.35 + c * 0.9 + row * 0.7) * 0.5 + 0.5;

        if (near > 0.06 || softCycle > 0.84) {
          const glow = Math.max(near, softCycle > 0.84 ? (softCycle - 0.84) * 2.2 : 0);
          ctx.beginPath();
          traceHexPath(cx, cy, r - 3);
          ctx.fillStyle = dark
            ? `rgba(140, 124, 255, ${(glow * 0.085).toFixed(3)})`
            : `rgba(98, 70, 234, ${(glow * 0.065).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = dark
            ? `rgba(181, 167, 255, ${(glow * 0.42).toFixed(3)})`
            : `rgba(98, 70, 234, ${(glow * 0.36).toFixed(3)})`;
          ctx.lineWidth = 1.15;
          ctx.stroke();

          // Anillo interior minimalista en celdas grandes activas
          ctx.beginPath();
          traceHexPath(cx, cy, r * 0.62);
          ctx.strokeStyle = dark
            ? `rgba(220, 212, 255, ${(glow * 0.18).toFixed(3)})`
            : `rgba(98, 70, 234, ${(glow * 0.16).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }

        // Pequeño vértice brillante en la esquina superior derecha
        if ((Math.abs(c + row) % 3) === 0 || near > 0.25) {
          ctx.beginPath();
          ctx.arc(cx + (r - 2) * 0.5, cy - (r - 2) * 0.866, 1.3 + near * 1.4, 0, Math.PI * 2);
          ctx.fillStyle = dark
            ? `rgba(218, 210, 255, ${(0.18 + near * 0.62).toFixed(3)})`
            : `rgba(98, 70, 234, ${(0.16 + near * 0.52).toFixed(3)})`;
          ctx.fill();
        }
      });
      drawRipples(dark);
    };

    /* H6. HEX · NANO GRAFENO — micro-panal ultra-fino con ola táctil */
    const drawHexNano = (dark: boolean, mx: number, my: number) => {
      const r = isCompactViewport() ? 14 : 13;

      // Batch de todas las celdas base (ultra-rápido a 60fps)
      ctx.beginPath();
      forEachHex(r, 0, 0, (cx, cy) => traceHexPath(cx, cy, r - 0.8));
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.042)' : 'rgba(20, 20, 19, 0.045)';
      ctx.lineWidth = 0.65;
      ctx.stroke();

      // Solo se rellenan las celdas cercanas al cursor o cresta de onda
      forEachHex(r, 0, 0, (cx, cy) => {
        const dc = Math.hypot(cx - mx, cy - my);
        const near = dc < 195 ? Math.pow(1 - dc / 195, 1.8) * (0.4 + 0.6 * mouse.active) : 0;
        const band = Math.sin((cx * 0.008 + cy * 0.006) - time * 1.25);
        const wave = band > 0.72 ? (band - 0.72) * 1.2 : 0;
        const v = Math.min(1, Math.max(near, wave * 0.6));

        if (v > 0.08) {
          ctx.beginPath();
          traceHexPath(cx, cy, r - 1.1);
          ctx.fillStyle = dark
            ? `rgba(155, 138, 255, ${(v * 0.24).toFixed(3)})`
            : `rgba(98, 70, 234, ${(v * 0.16).toFixed(3)})`;
          ctx.fill();
          if (near > 0.22) {
            ctx.strokeStyle = dark
              ? `rgba(220, 212, 255, ${(near * 0.55).toFixed(3)})`
              : `rgba(98, 70, 234, ${(near * 0.45).toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      });
      drawRipples(dark);
    };

    /* H7. HEX · ESCALA VIVA — celdas que respiran y se expanden */
    const drawHexScaleWave = (dark: boolean, mx: number, my: number) => {
      const r = isCompactViewport() ? 24 : 26;

      forEachHex(r, 0, 0, (cx, cy) => {
        const wave = (Math.sin(cx * 0.008 + time * 0.9) * Math.cos(cy * 0.008 - time * 0.65) + 1) * 0.5;
        const dc = Math.hypot(cx - mx, cy - my);
        const near = dc < 240 ? Math.pow(1 - dc / 240, 1.8) * (0.35 + 0.65 * mouse.active) : 0;
        const scale = 0.42 + wave * 0.42 + near * 0.24;
        const rad = Math.min(r - 1.2, r * scale);

        ctx.beginPath();
        traceHexPath(cx, cy, rad, near * 0.25);
        if (near > 0.12 || wave > 0.72) {
          ctx.fillStyle = dark
            ? `rgba(140, 124, 255, ${(0.05 + near * 0.16).toFixed(3)})`
            : `rgba(98, 70, 234, ${(0.04 + near * 0.12).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = dark
            ? `rgba(181, 167, 255, ${(0.18 + near * 0.48).toFixed(3)})`
            : `rgba(98, 70, 234, ${(0.16 + near * 0.42).toFixed(3)})`;
          ctx.lineWidth = 0.9;
        } else {
          ctx.strokeStyle = dark
            ? `rgba(244, 243, 240, ${(0.04 + wave * 0.06).toFixed(3)})`
            : `rgba(20, 20, 19, ${(0.045 + wave * 0.065).toFixed(3)})`;
          ctx.lineWidth = 0.7;
        }
        ctx.stroke();
      });
      drawRipples(dark);
    };

    /* H8. HEX · FACETAS TALLADAS — micro-caras isométricas reactivas */
    const drawHexFaceted = (dark: boolean, mx: number, my: number) => {
      const r = isCompactViewport() ? 28 : 32;

      forEachHex(r, 0, 0, (cx, cy) => {
        const dc = Math.hypot(cx - mx, cy - my);
        const near = dc < 270 ? Math.pow(1 - dc / 270, 1.7) * (0.4 + 0.6 * mouse.active) : 0;
        const rad = r - 1.8;

        ctx.beginPath();
        traceHexPath(cx, cy, rad);
        ctx.strokeStyle = near > 0.08
          ? dark ? `rgba(181, 167, 255, ${(0.14 + near * 0.36).toFixed(3)})` : `rgba(98, 70, 234, ${(0.12 + near * 0.32).toFixed(3)})`
          : dark ? 'rgba(244, 243, 240, 0.055)' : 'rgba(20, 20, 19, 0.06)';
        ctx.lineWidth = 0.75;
        ctx.stroke();

        // Tres radios interiores formando un cubo isométrico sutil
        const angleToMouse = Math.atan2(my - cy, mx - cx);
        if (near > 0.05) {
          // Cara orientada hacia el cursor iluminada suavemente
          const faceIdx = Math.floor(((angleToMouse + Math.PI) / (Math.PI * 2)) * 3) % 3;
          const a0 = (faceIdx * 2 * Math.PI) / 3;
          const a1 = a0 + Math.PI / 3;
          const a2 = a0 + (2 * Math.PI) / 3;
          ctx.beginPath();
          ctx.moveTo(cx, cy);
          ctx.lineTo(cx + Math.cos(a0) * rad, cy + Math.sin(a0) * rad);
          ctx.lineTo(cx + Math.cos(a1) * rad, cy + Math.sin(a1) * rad);
          ctx.lineTo(cx + Math.cos(a2) * rad, cy + Math.sin(a2) * rad);
          ctx.closePath();
          ctx.fillStyle = dark
            ? `rgba(169, 157, 255, ${(near * 0.22).toFixed(3)})`
            : `rgba(98, 70, 234, ${(near * 0.15).toFixed(3)})`;
          ctx.fill();

          ctx.beginPath();
          for (let k = 0; k < 3; k++) {
            const a = (k * 2 * Math.PI) / 3;
            ctx.moveTo(cx, cy);
            ctx.lineTo(cx + Math.cos(a) * rad, cy + Math.sin(a) * rad);
          }
          ctx.strokeStyle = dark
            ? `rgba(220, 212, 255, ${(near * 0.34).toFixed(3)})`
            : `rgba(98, 70, 234, ${(near * 0.28).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      });
      drawRipples(dark);
    };

    /* H9. HEX · DOBLE PARALAJE — panal grande atrás + fino delante */
    const drawHexDualParallax = (dark: boolean, mx: number, my: number) => {
      const px = (mx - width * 0.5) / (width || 1);
      const py = (my - height * 0.5) / (height || 1);

      // Capa trasera: panal macro con suave deriva
      const rBack = isCompactViewport() ? 46 : 58;
      ctx.beginPath();
      forEachHex(rBack, -px * 18 + Math.sin(time * 0.2) * 10, -py * 14, (cx, cy) => {
        traceHexPath(cx, cy, rBack - 2);
      });
      ctx.strokeStyle = dark ? 'rgba(140, 124, 255, 0.13)' : 'rgba(98, 70, 234, 0.11)';
      ctx.lineWidth = 1.05;
      ctx.stroke();

      // Capa delantera: panal fino con paralaje inverso
      const rFront = isCompactViewport() ? 20 : 22;
      ctx.beginPath();
      forEachHex(rFront, px * 22, py * 18, (cx, cy) => {
        traceHexPath(cx, cy, rFront - 1.2);
      });
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.05)' : 'rgba(20, 20, 19, 0.055)';
      ctx.lineWidth = 0.65;
      ctx.stroke();

      // Foco de luz sobre la capa delantera
      forEachHex(rFront, px * 22, py * 18, (cx, cy) => {
        const dc = Math.hypot(cx - mx, cy - my);
        if (dc < 190 && mouse.active > 0.04) {
          const v = Math.pow(1 - dc / 190, 1.8) * mouse.active;
          ctx.beginPath();
          traceHexPath(cx, cy, rFront - 1.6);
          ctx.fillStyle = dark
            ? `rgba(169, 157, 255, ${(v * 0.16).toFixed(3)})`
            : `rgba(98, 70, 234, ${(v * 0.11).toFixed(3)})`;
          ctx.fill();
        }
      });
      drawRipples(dark);
    };

    /* H10. HEX · LENTE + NODOS — panal que curva el espacio al cursor */
    const drawHexLens = (dark: boolean, mx: number, my: number) => {
      const r = isCompactViewport() ? 24 : 26;

      forEachHex(r, 0, 0, (cx, cy) => {
        const dx = cx - mx;
        const dy = cy - my;
        const d = Math.hypot(dx, dy);
        let wx = cx;
        let wy = cy;
        let near = 0;

        if (d < 260 && mouse.active > 0.03) {
          near = Math.pow(1 - d / 260, 1.9) * mouse.active;
          const push = near * 22;
          wx += (dx / (d || 1)) * push;
          wy += (dy / (d || 1)) * push;
        }

        const wave = Math.sin(cx * 0.006 + cy * 0.005 - time * 0.9) * 0.5 + 0.5;
        ctx.beginPath();
        traceHexPath(wx, wy, r - 1.5 - near * 2.5);
        if (near > 0.08) {
          ctx.fillStyle = dark
            ? `rgba(140, 124, 255, ${(near * 0.14).toFixed(3)})`
            : `rgba(98, 70, 234, ${(near * 0.10).toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = dark
            ? `rgba(196, 184, 255, ${(0.18 + near * 0.55).toFixed(3)})`
            : `rgba(98, 70, 234, ${(0.16 + near * 0.45).toFixed(3)})`;
          ctx.lineWidth = 0.95;
          ctx.stroke();

          ctx.beginPath();
          ctx.arc(wx, wy, 1.3 + near * 1.4, 0, Math.PI * 2);
          ctx.fillStyle = dark
            ? `rgba(235, 230, 255, ${(near * 0.78).toFixed(3)})`
            : `rgba(98, 70, 234, ${(near * 0.65).toFixed(3)})`;
          ctx.fill();
        } else {
          ctx.strokeStyle = dark
            ? `rgba(244, 243, 240, ${(0.03 + wave * 0.03).toFixed(3)})`
            : `rgba(20, 20, 19, ${(0.035 + wave * 0.03).toFixed(3)})`;
          ctx.lineWidth = 0.7;
          ctx.stroke();
        }
      });
      drawRipples(dark);
    };

    /* ══════════════════════════════════════════════════════════
     * INNOVACIÓN — sistemas físicos y generativos interactivos
     * ══════════════════════════════════════════════════════════ */

    /* I1. LENTE GRAVITACIONAL — curvatura espacial real sobre retícula */
    const drawGravitationalLens = (dark: boolean, mx: number, my: number) => {
      const gap = isCompactViewport() ? 38 : 40;
      const seg = 16;

      // Segunda lente flotante sutil para que viva incluso sin mover el mouse
      const autoX = width * (0.70 + Math.sin(time * 0.25) * 0.08);
      const autoY = height * (0.44 + Math.cos(time * 0.21) * 0.07);

      const warpPoint = (x: number, y: number): [number, number, number] => {
        let px = x;
        let py = y;
        let energy = 0;

        const lenses = [
          { lx: mx, ly: my, mass: 2600 + mouse.active * 4200, rad: 280 },
          { lx: autoX, ly: autoY, mass: 3400, rad: 260 },
        ];

        for (const l of lenses) {
          const dx = px - l.lx;
          const dy = py - l.ly;
          const d = Math.hypot(dx, dy);
          if (d > 4 && d < l.rad) {
            const falloff = Math.pow(1 - d / l.rad, 2);
            const strength = (l.mass / (d * d + 2800)) * falloff * 24;
            px += (dx / d) * strength;
            py += (dy / d) * strength;
            energy = Math.max(energy, falloff);
          }
        }
        return [px, py, energy];
      };

      const drawCurve = (isHoriz: boolean, fixedCoord: number, maxSpan: number) => {
        ctx.beginPath();
        let maxE = 0;
        for (let s = 0; s <= maxSpan; s += seg) {
          const [wx, wy, e] = isHoriz ? warpPoint(s, fixedCoord) : warpPoint(fixedCoord, s);
          if (e > maxE) maxE = e;
          if (s === 0) ctx.moveTo(wx, wy);
          else ctx.lineTo(wx, wy);
        }
        if (maxE > 0.22) {
          ctx.strokeStyle = dark
            ? `rgba(181, 167, 255, ${(0.09 + maxE * 0.28).toFixed(3)})`
            : `rgba(98, 70, 234, ${(0.08 + maxE * 0.24).toFixed(3)})`;
          ctx.lineWidth = 0.75 + maxE * 0.55;
        } else {
          ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.068)' : 'rgba(20, 20, 19, 0.072)';
          ctx.lineWidth = 0.75;
        }
        ctx.stroke();
      };

      for (let y = 0; y <= height + gap; y += gap) drawCurve(true, y, width + seg);
      for (let x = 0; x <= width + gap; x += gap) drawCurve(false, x, height + seg);

      // Sutil anillo de distorsión cromática en la lente activa
      const ring = ctx.createRadialGradient(mx, my, 12, mx, my, 130);
      ring.addColorStop(0, 'rgba(140, 124, 255, 0)');
      ring.addColorStop(0.55, dark ? 'rgba(140, 124, 255, 0.08)' : 'rgba(98, 70, 234, 0.06)');
      ring.addColorStop(0.75, dark ? 'rgba(96, 178, 255, 0.06)' : 'rgba(96, 140, 245, 0.04)');
      ring.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = ring;
      ctx.fillRect(0, 0, width, height);

      drawRipples(dark);
    };

    /* I2. INTERFERENCIA FÍSICA — superposición real de ondas 2D */
    const drawWaveInterference = (dark: boolean, mx: number, my: number) => {
      const gap = isCompactViewport() ? 22 : 20;
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      const offX = (width - (cols - 1) * gap) * 0.5;
      const offY = (height - (rows - 1) * gap) * 0.5;

      const s1x = width * (0.30 + Math.sin(time * 0.24) * 0.08);
      const s1y = height * (0.42 + Math.cos(time * 0.2) * 0.09);
      const s2x = width * (0.74 + Math.cos(time * 0.22) * 0.07);
      const s2y = height * (0.58 + Math.sin(time * 0.19) * 0.08);

      const k = 0.042;
      const w = time * 2.4;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offX + c * gap;
          const y = offY + r * gap;

          const d1 = Math.hypot(x - s1x, y - s1y);
          const d2 = Math.hypot(x - s2x, y - s2y);
          const dm = Math.hypot(x - mx, y - my);

          const w1 = Math.sin(d1 * k - w);
          const w2 = Math.sin(d2 * k - w * 1.05);
          const wm = mouse.active > 0.04 ? Math.sin(dm * 0.055 - w * 1.4) * Math.exp(-dm / 340) * mouse.active : 0;

          const amp = (w1 + w2 + wm) / 2.6;
          const intensity = Math.max(0, amp);

          if (intensity > 0.18) {
            const rad = 0.8 + intensity * 2.4;
            const alpha = (intensity - 0.15) * (dark ? 0.56 : 0.44);
            ctx.fillStyle = intensity > 0.55
              ? dark ? `rgba(196, 184, 255, ${alpha.toFixed(3)})` : `rgba(98, 70, 234, ${alpha.toFixed(3)})`
              : dark ? `rgba(244, 243, 240, ${(alpha * 0.65).toFixed(3)})` : `rgba(20, 20, 19, ${(alpha * 0.5).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, rad, 0, Math.PI * 2);
            ctx.fill();
          }
        }
      }
    };

    /* I3. FLUJO BIOLUMINISCENTE — hilos guiados por pseudo-curl noise */
    const drawBioFlow = (dark: boolean, mx: number, my: number) => {
      ctx.lineCap = 'round';
      for (const p of flowParticles) {
        const px = p.x * width;
        const py = p.y * height;

        // Campo vectorial curl suave
        let angle =
          Math.sin(p.x * 5.2 + time * 0.25) * 1.8 +
          Math.cos(p.y * 4.4 - time * 0.22) * 1.6;

        // Desviación suave alrededor del cursor
        const dx = px - mx;
        const dy = py - my;
        const d = Math.hypot(dx, dy);
        if (d < 200 && mouse.active > 0.04) {
          angle += Math.atan2(dy, dx) * (1 - d / 200) * 0.45 * mouse.active;
        }

        p.x += Math.cos(angle) * p.speed;
        p.y += Math.sin(angle) * p.speed * (width / (height || 1));
        p.life += 0.004;

        p.trail.push({ x: p.x * width, y: p.y * height });
        if (p.trail.length > 24) p.trail.shift();

        // Reinicio limpio si sale o agota su ciclo
        if (p.x < -0.05 || p.x > 1.05 || p.y < -0.05 || p.y > 1.05 || p.life > 1) {
          p.x = (p.x + 1.1) % 1;
          p.y = (p.y + 1.1) % 1;
          p.life = 0;
          p.trail.length = 0;
          continue;
        }

        if (p.trail.length > 2) {
          const fadeLife = Math.sin(p.life * Math.PI);
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let i = 1; i < p.trail.length; i++) {
            ctx.lineTo(p.trail[i].x, p.trail[i].y);
          }
          const a = fadeLife * (p.accent ? (dark ? 0.42 : 0.34) : (dark ? 0.18 : 0.16));
          ctx.strokeStyle = p.accent
            ? dark ? `rgba(181, 167, 255, ${a.toFixed(3)})` : `rgba(98, 70, 234, ${a.toFixed(3)})`
            : dark ? `rgba(244, 243, 240, ${a.toFixed(3)})` : `rgba(20, 20, 19, ${a.toFixed(3)})`;
          ctx.lineWidth = p.accent ? 1.35 : 0.85;
          ctx.stroke();

          // Cabeza luminosa
          const head = p.trail[p.trail.length - 1];
          ctx.beginPath();
          ctx.arc(head.x, head.y, p.accent ? 1.8 : 1.1, 0, Math.PI * 2);
          ctx.fillStyle = p.accent
            ? dark ? `rgba(232, 226, 255, ${(a * 1.35).toFixed(3)})` : `rgba(98, 70, 234, ${(a * 1.25).toFixed(3)})`
            : dark ? `rgba(244, 243, 240, ${(a * 1.2).toFixed(3)})` : `rgba(20, 20, 19, ${(a * 1.1).toFixed(3)})`;
          ctx.fill();
        }
      }
      drawRipples(dark);
    };

    /* I4. ARMÓNICO LISSAJOUS — osciloscopio analógico silencioso */
    const drawLissajous = (dark: boolean, mx: number, my: number) => {
      const cx = width * 0.54 + (mx - width * 0.5) * 0.04;
      const cy = height * 0.50 + (my - height * 0.5) * 0.04;
      const rx = width * 0.44;
      const ry = height * 0.40;
      const fx = 3;
      const fy = 2 + Math.sin(time * 0.08) * 0.06;

      for (let layer = 0; layer < 5; layer++) {
        const phase = time * 0.22 + layer * 0.14 + (mouse.cx - 0.5) * 1.4;
        const scale = 1 - layer * 0.07;
        ctx.beginPath();
        const segs = 260;
        for (let i = 0; i <= segs; i++) {
          const t = (i / segs) * Math.PI * 2;
          const px = cx + Math.sin(t * fx + phase) * rx * scale;
          const py = cy + Math.sin(t * fy + (mouse.cy - 0.5) * 0.6) * ry * scale;
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        const a = layer === 0 ? (dark ? 0.36 : 0.28) : (dark ? 0.14 - layer * 0.02 : 0.12 - layer * 0.018);
        ctx.strokeStyle = layer === 0
          ? dark ? `rgba(181, 167, 255, ${a.toFixed(3)})` : `rgba(98, 70, 234, ${a.toFixed(3)})`
          : dark ? `rgba(244, 243, 240, ${Math.max(0.03, a).toFixed(3)})` : `rgba(20, 20, 19, ${Math.max(0.03, a).toFixed(3)})`;
        ctx.lineWidth = layer === 0 ? 1.4 : 0.75;
        ctx.stroke();
      }

      // Un punto de señal recorriendo la curva principal
      const sigT = time * 0.65;
      const spx = cx + Math.sin(sigT * fx + time * 0.22 + (mouse.cx - 0.5) * 1.4) * rx;
      const spy = cy + Math.sin(sigT * fy + (mouse.cy - 0.5) * 0.6) * ry;
      const spGlow = ctx.createRadialGradient(spx, spy, 0, spx, spy, 44);
      spGlow.addColorStop(0, dark ? 'rgba(228, 222, 255, 0.72)' : 'rgba(98, 70, 234, 0.52)');
      spGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = spGlow;
      ctx.beginPath();
      ctx.arc(spx, spy, 44, 0, Math.PI * 2);
      ctx.fill();

      drawRipples(dark);
    };

    /* I5. LENTE FRESNEL — dispersión cromática sutil por bandas */
    const drawFresnelLens = (dark: boolean, mx: number, my: number) => {
      const bands = 14;
      const bh = height / bands;

      // Dispersión RGB/amatista que se abre cuando el cursor viaja
      const spread = 16 + mouse.active * 34;
      const spectrum = dark
        ? [
            { dx: -spread, col: 'rgba(92, 138, 255, 0.14)' },
            { dx: 0, col: 'rgba(154, 134, 255, 0.19)' },
            { dx: spread, col: 'rgba(218, 168, 255, 0.13)' },
          ]
        : [
            { dx: -spread, col: 'rgba(84, 128, 245, 0.10)' },
            { dx: 0, col: 'rgba(98, 70, 234, 0.13)' },
            { dx: spread, col: 'rgba(168, 124, 245, 0.09)' },
          ];

      for (let b = 0; b < bands; b++) {
        const y0 = b * bh;
        const shiftWave = Math.sin(b * 0.65 + time * 0.45) * 42;
        for (const s of spectrum) {
          const cx = mx + s.dx + shiftWave;
          const cy = my + (y0 - my) * 0.25;
          const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, Math.max(width, height) * 0.34);
          g.addColorStop(0, s.col);
          g.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = g;
          ctx.fillRect(0, y0, width, bh + 0.5);
        }

        // Filo refractivo Fresnel casi invisible entre bandas
        ctx.beginPath();
        ctx.moveTo(0, y0 + 0.5);
        ctx.lineTo(width, y0 + 0.5);
        ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.04)' : 'rgba(20, 20, 19, 0.04)';
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
      drawRipples(dark);
    };

    /* I6. TINTA MAGNÉTICA — gotas suaves que se fusionan cerca del cursor */
    const drawLiquidInk = (dark: boolean, mx: number, my: number) => {
      const drops = [
        { x: width * (0.28 + Math.sin(time * 0.26) * 0.12), y: height * (0.42 + Math.cos(time * 0.21) * 0.14), r: 190 },
        { x: width * (0.72 + Math.cos(time * 0.22) * 0.11), y: height * (0.36 + Math.sin(time * 0.27) * 0.12), r: 220 },
        { x: width * (0.58 + Math.sin(time * 0.19 + 1.4) * 0.14), y: height * (0.72 + Math.cos(time * 0.23 + 0.8) * 0.10), r: 185 },
        { x: mx, y: my, r: 140 + mouse.active * 45 },
      ];

      // Dibujamos isocontornos suaves sobre una malla amplia con líneas limpias
      const step = isCompactViewport() ? 22 : 20;
      for (let y = 0; y <= height; y += step) {
        for (let x = 0; x <= width; x += step) {
          let field = 0;
          for (const d of drops) {
            const dx = x - d.x;
            const dy = y - d.y;
            field += (d.r * d.r) / (dx * dx + dy * dy + 6000);
          }

          if (field > 0.92 && field < 1.28) {
            const rim = 1 - Math.abs(field - 1.08) / 0.2;
            const a = Math.max(0, rim) * (dark ? 0.56 : 0.44);
            ctx.fillStyle = dark
              ? `rgba(181, 167, 255, ${a.toFixed(3)})`
              : `rgba(98, 70, 234, ${a.toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(x, y, 1.3 + Math.max(0, rim) * 1.4, 0, Math.PI * 2);
            ctx.fill();
          } else if (field >= 1.28) {
            const a = Math.min(dark ? 0.14 : 0.10, (field - 1.25) * 0.14);
            ctx.fillStyle = dark
              ? `rgba(140, 124, 255, ${a.toFixed(3)})`
              : `rgba(98, 70, 234, ${a.toFixed(3)})`;
            ctx.fillRect(x - step * 0.5, y - step * 0.5, step, step);
          }
        }
      }
    };

    /* ══════════════════════════════════════════════════════════
     * TANDA 4 — nuevos fondos atmosféricos y editoriales
     * ══════════════════════════════════════════════════════════ */

    /* T4-1. MARCO LUMINOSO — centro puro y luz respirando en los bordes */
    const drawEdgeGlow = (dark: boolean, mx: number, my: number) => {
      const a = time * 0.32;
      const points = [
        { x: width * (0.5 + Math.cos(a) * 0.45), y: 0, c: dark ? 'rgba(140, 124, 255, 0.28)' : 'rgba(98, 70, 234, 0.18)' },
        { x: width, y: height * (0.5 + Math.sin(a * 0.8) * 0.4), c: dark ? 'rgba(169, 157, 255, 0.24)' : 'rgba(120, 95, 247, 0.15)' },
        { x: width * (0.5 - Math.cos(a * 0.7) * 0.45), y: height, c: dark ? 'rgba(91, 70, 232, 0.22)' : 'rgba(98, 70, 234, 0.12)' },
        { x: 0, y: height * (0.5 - Math.sin(a * 0.9) * 0.4), c: dark ? 'rgba(116, 134, 245, 0.18)' : 'rgba(120, 95, 247, 0.11)' },
      ];
      for (const p of points) {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, Math.max(width, height) * 0.38);
        g.addColorStop(0, p.c);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }

      // Línea fina de luz en el borde superior que sigue la X del cursor
      const topLine = ctx.createLinearGradient(0, 0, width, 0);
      const fx = Math.max(0.1, Math.min(0.9, mx / (width || 1)));
      topLine.addColorStop(0, 'rgba(140, 124, 255, 0)');
      topLine.addColorStop(fx, dark ? 'rgba(218, 210, 255, 0.45)' : 'rgba(98, 70, 234, 0.38)');
      topLine.addColorStop(1, 'rgba(140, 124, 255, 0)');
      ctx.fillStyle = topLine;
      ctx.fillRect(0, 0, width, 1.5);

      // Reflejo muy leve bajo el cursor sin manchar el texto
      const cSpot = ctx.createRadialGradient(mx, my, 0, mx, my, 210);
      cSpot.addColorStop(0, dark ? 'rgba(169, 157, 255, 0.06)' : 'rgba(98, 70, 234, 0.045)');
      cSpot.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = cSpot;
      ctx.fillRect(0, 0, width, height);

      drawRipples(dark);
    };

    /* T4-2. RETÍCULA SUIZA + — cruces tipográficas limpias */
    const drawSwissCrosses = (dark: boolean, mx: number, my: number) => {
      const gap = isCompactViewport() ? 42 : 48;
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      const offX = (width - (cols - 1) * gap) * 0.5;
      const offY = (height - (rows - 1) * gap) * 0.5;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offX + c * gap;
          const y = offY + r * gap;
          const d = Math.hypot(x - mx, y - my);
          const near = d < 240 ? Math.pow(1 - d / 240, 1.7) * (0.35 + 0.65 * mouse.active) : 0;
          const arm = 3.2 + near * 3.6;
          const rot = near * Math.PI * 0.25 + Math.sin(time * 0.4 + c * 0.25 + r * 0.18) * 0.08;

          ctx.save();
          ctx.translate(x, y);
          ctx.rotate(rot);
          ctx.beginPath();
          ctx.moveTo(-arm, 0); ctx.lineTo(arm, 0);
          ctx.moveTo(0, -arm); ctx.lineTo(0, arm);
          ctx.strokeStyle = near > 0.08
            ? dark
              ? `rgba(181, 167, 255, ${(0.24 + near * 0.6).toFixed(3)})`
              : `rgba(98, 70, 234, ${(0.22 + near * 0.54).toFixed(3)})`
            : dark
              ? 'rgba(244, 243, 240, 0.11)'
              : 'rgba(20, 20, 19, 0.11)';
          ctx.lineWidth = near > 0.12 ? 1.15 : 0.8;
          ctx.stroke();
          ctx.restore();
        }
      }
      drawRipples(dark);
    };

    /* T4-3. TÚNEL DE VIENTO — corrientes finas rodeando al cursor */
    const drawWindTunnel = (dark: boolean, mx: number, my: number) => {
      ctx.lineCap = 'round';
      for (const s of windStreams) {
        const x0 = ((((s.x + time * s.speed) % 1.2) + 1.2) % 1.2 - 0.1) * width;
        const yBase = s.y * height;

        ctx.beginPath();
        const segs = 12;
        for (let k = 0; k <= segs; k++) {
          const t = k / segs;
          const px = x0 + t * s.len;
          const dx = px - mx;
          const dy = yBase - my;
          const d = Math.hypot(dx, dy);
          let deflect = 0;
          if (d < 220 && mouse.active > 0.04) {
            const fall = Math.pow(1 - d / 220, 1.8);
            deflect = (dy >= 0 ? 1 : -1) * fall * 34 * mouse.active;
          }
          const py = yBase + Math.sin(px * 0.008 + time * 0.55) * 6 + deflect;
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }

        const near = Math.hypot(x0 + s.len * 0.5 - mx, yBase - my) < 220 && mouse.active > 0.04;
        const g = ctx.createLinearGradient(x0, yBase, x0 + s.len, yBase);
        const col = s.accent || near
          ? dark ? '169, 157, 255' : '98, 70, 234'
          : dark ? '244, 243, 240' : '20, 20, 19';
        const peak = near ? 0.55 : s.accent ? 0.30 : 0.14;
        g.addColorStop(0, `rgba(${col}, 0)`);
        g.addColorStop(0.5, `rgba(${col}, ${peak})`);
        g.addColorStop(1, `rgba(${col}, 0)`);
        ctx.strokeStyle = g;
        ctx.lineWidth = near ? 1.25 : 0.85;
        ctx.stroke();
      }
      drawRipples(dark);
    };

    /* T4-4. SOMBRAS DE VENTANAL — franjas anchas de luz de tarde */
    const drawWindowBlinds = (dark: boolean, mx: number) => {
      ctx.save();
      const slant = 0.34;
      const bandCount = 6;
      const bandW = width * 0.095;
      const gap = width * 0.17;
      const shift = Math.sin(time * 0.14) * width * 0.05 + (mx - width * 0.5) * 0.08;

      for (let i = -1; i < bandCount + 1; i++) {
        const bx = i * gap + shift;
        const g = ctx.createLinearGradient(bx, 0, bx + bandW * 0.8, height);
        if (dark) {
          g.addColorStop(0, 'rgba(220, 212, 255, 0.065)');
          g.addColorStop(0.42, 'rgba(140, 124, 255, 0.045)');
          g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        } else {
          g.addColorStop(0, 'rgba(255, 255, 255, 0.42)');
          g.addColorStop(0.45, 'rgba(255, 255, 255, 0.14)');
          g.addColorStop(1, 'rgba(98, 70, 234, 0)');
        }
        ctx.beginPath();
        ctx.moveTo(bx, -20);
        ctx.lineTo(bx + bandW, -20);
        ctx.lineTo(bx + bandW - height * slant, height + 20);
        ctx.lineTo(bx - height * slant, height + 20);
        ctx.closePath();
        ctx.fillStyle = g;
        ctx.fill();
      }
      ctx.restore();
      drawRipples(dark);
    };

    /* T4-5. CÁUSTICAS DE LUZ — filamentos fluidos entrelazados */
    const drawCaustics = (dark: boolean, mx: number, my: number) => {
      const ribbons = 9;
      const step = 22;
      for (let i = 0; i < ribbons; i++) {
        const t = i / (ribbons - 1);
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const xn = x / width;
          const y =
            height * (0.14 + t * 0.72) +
            Math.sin(xn * 5.2 + time * 0.42 + i * 1.1) * 44 +
            Math.cos(xn * 8.4 - time * 0.28 + i * 0.7) * 20;
          const d = Math.hypot(x - mx, y - my);
          const pull = d < 280 ? Math.pow(1 - d / 280, 2) * 22 * mouse.active : 0;
          if (x === -step) ctx.moveTo(x, y - pull);
          else ctx.lineTo(x, y - pull);
        }
        const a = 0.08 + (i % 3 === 0 ? 0.12 : 0.04);
        ctx.strokeStyle = dark
          ? `rgba(${i % 2 === 0 ? '181, 167, 255' : '132, 168, 255'}, ${a.toFixed(3)})`
          : `rgba(${i % 2 === 0 ? '98, 70, 234' : '108, 128, 224'}, ${(a * 0.85).toFixed(3)})`;
        ctx.lineWidth = i % 3 === 0 ? 12 : 6;
        ctx.lineCap = 'round';
        ctx.stroke();

        // Núcleo fino brillante dentro de cada cáustica
        ctx.strokeStyle = dark
          ? `rgba(240, 236, 255, ${(a * 0.7).toFixed(3)})`
          : `rgba(98, 70, 234, ${(a * 0.65).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();
      }
    };

    /* T4-6. ESTRATOS DE PIZARRA — capas geológicas anchas */
    const drawSlateStrata = (dark: boolean, mx: number, my: number) => {
      const layers = 7;
      const step = 28;
      for (let l = 0; l < layers; l++) {
        const t = l / (layers - 1);
        const yBase = height * (0.28 + t * 0.68);
        ctx.beginPath();
        ctx.moveTo(-step, height + 20);
        for (let x = -step; x <= width + step; x += step) {
          const xn = x / width;
          const bump = Math.sin(xn * 2.5 + l * 0.9 + time * 0.12) * 32 + Math.cos(xn * 5.2 - l * 0.6) * 12;
          const p = (mx - width * 0.5) / (width || 1);
          const y = yBase + bump + p * (l + 1) * 4 + (my - height * 0.5) * 0.015 * l;
          ctx.lineTo(x, y);
        }
        ctx.lineTo(width + step, height + 20);
        ctx.closePath();

        if (dark) {
          const alpha = 0.14 + t * 0.12;
          ctx.fillStyle = l === 2 ? `rgba(140, 124, 255, 0.06)` : `rgba(24, 25, 31, ${alpha.toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = l === 2 ? 'rgba(169, 157, 255, 0.28)' : 'rgba(244, 243, 240, 0.065)';
        } else {
          const alpha = 0.04 + t * 0.035;
          ctx.fillStyle = l === 2 ? 'rgba(98, 70, 234, 0.045)' : `rgba(20, 20, 19, ${alpha.toFixed(3)})`;
          ctx.fill();
          ctx.strokeStyle = l === 2 ? 'rgba(98, 70, 234, 0.22)' : 'rgba(20, 20, 19, 0.07)';
        }
        ctx.lineWidth = l === 2 ? 1.15 : 0.8;
        ctx.stroke();
      }
      drawRipples(dark);
    };

    /* T4-7. VETAS ORGÁNICAS — curvas fluidas elongadas tipo madera/piedra */
    const drawOrganicGrain = (dark: boolean, mx: number, my: number) => {
      const count = isCompactViewport() ? 12 : 20;
      const step = 20;
      for (let i = 0; i < count; i++) {
        const t = i / (count - 1);
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const xn = x / width;
          const distKnot = Math.hypot(x - width * 0.72, (height * t) - height * 0.48);
          const knot = Math.exp(-Math.pow(distKnot / 220, 2)) * 42 * (t > 0.48 ? 1 : -1);
          const dCur = Math.hypot(x - mx, height * t - my);
          const warp = dCur < 200 ? Math.pow(1 - dCur / 200, 2) * 14 * mouse.active : 0;
          const y =
            height * (0.04 + t * 0.92) +
            knot +
            Math.sin(xn * 3.1 + time * 0.16 + i * 0.12) * 12 +
            (height * t > my ? warp : -warp);
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const major = i % 5 === 0;
        ctx.strokeStyle = major
          ? dark ? 'rgba(169, 157, 255, 0.20)' : 'rgba(98, 70, 234, 0.17)'
          : dark ? 'rgba(244, 243, 240, 0.06)' : 'rgba(20, 20, 19, 0.065)';
        ctx.lineWidth = major ? 1.15 : 0.7;
        ctx.stroke();
      }
      drawRipples(dark);
    };

    /* T4-8. CIELO DE ALTURA — micro-destellos serenos y estrella fugaz */
    const drawHighAltitudeSky = (dark: boolean, mx: number, my: number) => {
      // Sutil gradiente atmosférico vertical
      const grad = ctx.createLinearGradient(0, 0, 0, height);
      if (dark) {
        grad.addColorStop(0, 'rgba(20, 22, 34, 0.42)');
        grad.addColorStop(1, 'rgba(11, 12, 14, 0)');
      } else {
        grad.addColorStop(0, 'rgba(202, 198, 224, 0.22)');
        grad.addColorStop(1, 'rgba(244, 243, 239, 0)');
      }
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      for (const s of skyStars) {
        const px = s.x * width + (mx - width * 0.5) * 0.015 * s.r;
        const py = s.y * height + (my - height * 0.5) * 0.015 * s.r;
        const tw = 0.45 + 0.55 * (Math.sin(time * s.speed + s.phase) * 0.5 + 0.5);
        const a = (dark ? 0.62 : 0.42) * tw;
        ctx.fillStyle = s.violet
          ? dark ? `rgba(196, 184, 255, ${a.toFixed(3)})` : `rgba(98, 70, 234, ${a.toFixed(3)})`
          : dark ? `rgba(244, 243, 240, ${a.toFixed(3)})` : `rgba(20, 20, 19, ${(a * 0.65).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(px, py, s.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Un trazo fugaz fino cada ~7 segundos
      const cycle = time % 7.5;
      if (cycle < 1.15) {
        const p = cycle / 1.15;
        const sx = width * (0.22 + p * 0.58);
        const sy = height * (0.10 + p * 0.26);
        const len = 85;
        const lg = ctx.createLinearGradient(sx, sy, sx - len, sy - len * 0.44);
        const a = Math.sin(p * Math.PI) * 0.65;
        lg.addColorStop(0, dark ? `rgba(235, 230, 255, ${a.toFixed(3)})` : `rgba(98, 70, 234, ${a.toFixed(3)})`);
        lg.addColorStop(1, 'rgba(169, 157, 255, 0)');
        ctx.beginPath();
        ctx.moveTo(sx, sy);
        ctx.lineTo(sx - len, sy - len * 0.44);
        ctx.strokeStyle = lg;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      drawRipples(dark);
    };

    /* ══════════════════════════════════════════════════════════
     * TANDA 3 — nuevos fondos puros y editoriales
     * ══════════════════════════════════════════════════════════ */

    /* T3-1. TRAMA HALFTONE — puntos que varían de tamaño en olas */
    const drawHalftoneWave = (dark: boolean, mx: number, my: number) => {
      const gap = isCompactViewport() ? 24 : 26;
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      const offX = (width - (cols - 1) * gap) * 0.5;
      const offY = (height - (rows - 1) * gap) * 0.5;

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offX + c * gap;
          const y = offY + r * gap;
          const d = Math.hypot(x - mx, y - my);
          const near = d < 280 ? Math.pow(1 - d / 280, 1.8) * (0.3 + 0.7 * mouse.active) : 0;

          const wave =
            (Math.sin(x * 0.0085 + time * 0.8) * Math.cos(y * 0.009 - time * 0.55) + 1) * 0.5;
          const size = 0.7 + wave * 2.1 + near * 3.1;
          const alpha = 0.06 + wave * 0.14 + near * 0.38;

          if (near > 0.12 || wave > 0.68) {
            ctx.fillStyle = dark
              ? `rgba(169, 157, 255, ${alpha.toFixed(3)})`
              : `rgba(98, 70, 234, ${(alpha * 0.85).toFixed(3)})`;
          } else {
            ctx.fillStyle = dark
              ? `rgba(244, 243, 240, ${(alpha * 0.78).toFixed(3)})`
              : `rgba(20, 20, 19, ${(alpha * 0.72).toFixed(3)})`;
          }

          ctx.beginPath();
          ctx.arc(x, y, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      drawRipples(dark);
    };

    /* T3-2. LUZ CENITAL — cono suave de museo siguiendo al cursor */
    const drawSpotlightZenith = (dark: boolean, mx: number, my: number) => {
      const originX = width * 0.58 + (mx - width * 0.5) * 0.12;
      const originY = -height * 0.18;
      const targetX = mx * 0.55 + width * 0.32;
      const spreadTop = width * 0.14;
      const spreadBot = width * 0.58;

      ctx.save();
      ctx.beginPath();
      ctx.moveTo(originX - spreadTop, originY);
      ctx.lineTo(originX + spreadTop, originY);
      ctx.lineTo(targetX + spreadBot, height + 20);
      ctx.lineTo(targetX - spreadBot, height + 20);
      ctx.closePath();

      const beam = ctx.createLinearGradient(originX, 0, targetX, height);
      if (dark) {
        beam.addColorStop(0, 'rgba(220, 212, 255, 0.22)');
        beam.addColorStop(0.28, 'rgba(140, 124, 255, 0.13)');
        beam.addColorStop(0.68, 'rgba(91, 70, 232, 0.045)');
        beam.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        beam.addColorStop(0, 'rgba(255, 255, 255, 0.65)');
        beam.addColorStop(0.32, 'rgba(98, 70, 234, 0.10)');
        beam.addColorStop(0.7, 'rgba(120, 95, 247, 0.03)');
        beam.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = beam;
      ctx.fill();

      // Segundo halo difuso pegado al borde superior
      const ceiling = ctx.createRadialGradient(originX, 0, 0, originX, 0, width * 0.52);
      ceiling.addColorStop(0, dark ? 'rgba(244, 240, 255, 0.18)' : 'rgba(98, 70, 234, 0.13)');
      ceiling.addColorStop(0.45, dark ? 'rgba(140, 124, 255, 0.06)' : 'rgba(120, 95, 247, 0.04)');
      ceiling.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = ceiling;
      ctx.fillRect(0, 0, width, height);

      // Reflejo muy tenue en el "piso" bajo el cursor
      const floor = ctx.createRadialGradient(
        targetX,
        height * 0.88 + (my - height * 0.5) * 0.06,
        0,
        targetX,
        height * 0.88,
        width * 0.36
      );
      floor.addColorStop(0, dark ? 'rgba(140, 124, 255, 0.09)' : 'rgba(98, 70, 234, 0.06)');
      floor.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = floor;
      ctx.fillRect(0, 0, width, height);
      ctx.restore();

      drawRipples(dark);
    };

    /* T3-3. MALLA SEDOSA — degradados fluidos sobrios sin líneas */
    const drawChromaticMesh = (dark: boolean, mx: number, my: number) => {
      const nodesMesh = [
        { x: 0.18 + Math.sin(time * 0.17) * 0.12, y: 0.25 + Math.cos(time * 0.15) * 0.12, r: 0.58, d: 'rgba(66, 74, 122, 0.32)', l: 'rgba(182, 186, 224, 0.42)' },
        { x: 0.80 + Math.cos(time * 0.14) * 0.10, y: 0.22 + Math.sin(time * 0.19) * 0.10, r: 0.55, d: 'rgba(128, 110, 235, 0.26)', l: 'rgba(120, 95, 247, 0.22)' },
        { x: 0.52 + Math.sin(time * 0.13 + 2.0) * 0.15, y: 0.62 + Math.cos(time * 0.16 + 1.0) * 0.14, r: 0.62, d: 'rgba(72, 56, 152, 0.24)', l: 'rgba(186, 174, 238, 0.26)' },
        { x: 0.22 + Math.cos(time * 0.20 + 0.7) * 0.10, y: 0.82 + Math.sin(time * 0.12 + 2.1) * 0.08, r: 0.48, d: 'rgba(44, 52, 74, 0.36)', l: 'rgba(214, 206, 194, 0.34)' },
        { x: mx / (width || 1), y: my / (height || 1), r: 0.42, d: 'rgba(169, 157, 255, 0.14)', l: 'rgba(98, 70, 234, 0.10)' },
      ];
      for (const n of nodesMesh) {
        const cx = n.x * width;
        const cy = n.y * height;
        const rad = Math.max(width, height) * n.r;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        g.addColorStop(0, dark ? n.d : n.l);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }
    };

    /* T3-4. AGUA EN CALMA — ondas concéntricas amplias y silenciosas */
    const drawStillWater = (dark: boolean, mx: number, my: number) => {
      const sources = [
        { x: width * 0.76, y: height * 0.44, speed: 46, maxR: Math.max(width, height) * 0.72, accent: true },
        { x: width * 0.20, y: height * 0.72, speed: 34, maxR: Math.max(width, height) * 0.56, accent: false },
      ];

      for (const s of sources) {
        const count = 6;
        for (let k = 0; k < count; k++) {
          const p = ((time * s.speed) / s.maxR + k / count) % 1;
          const r = 16 + p * s.maxR;
          const alpha = Math.sin(p * Math.PI) * (s.accent ? (dark ? 0.20 : 0.18) : (dark ? 0.11 : 0.10));
          ctx.beginPath();
          ctx.arc(s.x, s.y, r, 0, Math.PI * 2);
          ctx.strokeStyle = s.accent
            ? dark ? `rgba(169, 157, 255, ${alpha.toFixed(3)})` : `rgba(98, 70, 234, ${alpha.toFixed(3)})`
            : dark ? `rgba(244, 243, 240, ${alpha.toFixed(3)})` : `rgba(20, 20, 19, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.05;
          ctx.stroke();
        }
      }

      // Dos ondas discretas acompañando el cursor
      if (mouse.active > 0.04) {
        for (let k = 0; k < 2; k++) {
          const p = (time * 0.45 + k * 0.5) % 1;
          const r = 18 + p * 180;
          const alpha = (1 - p) * 0.28 * mouse.active;
          ctx.beginPath();
          ctx.arc(mx, my, r, 0, Math.PI * 2);
          ctx.strokeStyle = dark
            ? `rgba(220, 212, 255, ${alpha.toFixed(3)})`
            : `rgba(98, 70, 234, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 0.9;
          ctx.stroke();
        }
      }
      drawRipples(dark);
    };

    /* T3-5. CORTINA DE LUZ — líneas verticales finísimas */
    const drawVerticalCurtain = (dark: boolean, mx: number) => {
      const gap = isCompactViewport() ? 22 : 26;
      const count = Math.ceil(width / gap);

      for (let i = 0; i <= count; i++) {
        const x = i * gap + 0.5;
        const dCursor = Math.abs(x - mx);
        const near = dCursor < 220 ? Math.pow(1 - dCursor / 220, 1.8) * (0.35 + 0.65 * mouse.active) : 0;

        // Línea base ultra-tenue
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.strokeStyle = dark
          ? `rgba(244, 243, 240, ${(0.025 + near * 0.055).toFixed(3)})`
          : `rgba(20, 20, 19, ${(0.028 + near * 0.05).toFixed(3)})`;
        ctx.lineWidth = 0.75;
        ctx.stroke();

        // Pequeño pulso de luz deslizándose en calma
        const seed = Math.sin(i * 12.9898) * 43758.5453;
        const frac = seed - Math.floor(seed);
        if (frac > 0.35) {
          const speed = 0.05 + (frac - 0.35) * 0.14;
          const pos = ((frac * 3.1 + time * speed) % 1.4) - 0.2;
          const yHead = pos * height;
          const seg = height * (0.14 + (i % 3) * 0.06);
          const lg = ctx.createLinearGradient(0, yHead - seg, 0, yHead);
          const a = (i % 4 === 0 ? 0.38 : 0.18) + near * 0.36;
          lg.addColorStop(0, 'rgba(140, 124, 255, 0)');
          lg.addColorStop(
            0.7,
            dark
              ? i % 4 === 0 ? `rgba(169, 157, 255, ${a.toFixed(3)})` : `rgba(244, 243, 240, ${(a * 0.7).toFixed(3)})`
              : i % 4 === 0 ? `rgba(98, 70, 234, ${a.toFixed(3)})` : `rgba(20, 20, 19, ${(a * 0.55).toFixed(3)})`
          );
          lg.addColorStop(1, 'rgba(140, 124, 255, 0)');
          ctx.beginPath();
          ctx.moveTo(x, yHead - seg);
          ctx.lineTo(x, yHead);
          ctx.strokeStyle = lg;
          ctx.lineWidth = 1.0 + near * 0.5;
          ctx.stroke();
        }
      }
      drawRipples(dark);
    };

    /* T3-6. TRAMA ISOMÉTRICA — diagonales a 30° estilo cuaderno técnico */
    const drawIsometricLattice = (dark: boolean, mx: number, my: number) => {
      const step = isCompactViewport() ? 48 : 54;
      const slope = Math.tan(Math.PI / 6); // 30 deg
      const span = width * slope;

      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.048)' : 'rgba(20, 20, 19, 0.055)';
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      for (let y = -span; y <= height + span; y += step) {
        ctx.moveTo(0, y);
        ctx.lineTo(width, y + span);
        ctx.moveTo(0, y);
        ctx.lineTo(width, y - span);
      }
      ctx.stroke();

      // Luz circular sutil que tiñe la trama cerca del puntero
      const g = ctx.createRadialGradient(mx, my, 0, mx, my, 270);
      if (dark) {
        g.addColorStop(0, 'rgba(140, 124, 255, 0.14)');
        g.addColorStop(0.55, 'rgba(91, 70, 232, 0.04)');
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        g.addColorStop(0, 'rgba(98, 70, 234, 0.10)');
        g.addColorStop(0.55, 'rgba(120, 95, 247, 0.025)');
        g.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, width, height);

      // Destello suave de rombo flotante deslizándose sobre el retículo
      const cell = Math.floor((time * 0.45) % 4);
      const rCx = width * (0.25 + cell * 0.18);
      const rCy = height * (0.36 + (cell % 2) * 0.22);
      ctx.beginPath();
      ctx.moveTo(rCx, rCy - 24);
      ctx.lineTo(rCx + 42, rCy);
      ctx.lineTo(rCx, rCy + 24);
      ctx.lineTo(rCx - 42, rCy);
      ctx.closePath();
      ctx.strokeStyle = dark ? 'rgba(181, 167, 255, 0.24)' : 'rgba(98, 70, 234, 0.22)';
      ctx.fillStyle = dark ? 'rgba(140, 124, 255, 0.05)' : 'rgba(98, 70, 234, 0.04)';
      ctx.fill();
      ctx.stroke();

      drawRipples(dark);
    };

    /* T3-7. RELIEVE SONORO — líneas horizontales suaves tipo espectro */
    const drawHorizontalSpectrum = (dark: boolean, mx: number, my: number) => {
      const rows = isCompactViewport() ? 18 : 26;
      const step = 20;

      for (let i = 0; i < rows; i++) {
        const t = i / (rows - 1);
        const yBase = height * (0.10 + t * 0.80);
        const isAccent = i % 5 === 2;

        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const xn = x / width;
          const envelope = Math.sin(xn * Math.PI);
          const distC = Math.hypot(x - mx, yBase - my);
          const bump = distC < 240 ? Math.pow(1 - distC / 240, 2) * 18 * mouse.active : 0;
          const wave =
            Math.sin(xn * 6.5 + time * 0.7 + i * 0.45) * 9 * envelope +
            Math.cos(xn * 11 - time * 0.45 + i * 0.3) * 4 * envelope;
          const y = yBase + wave - bump;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = isAccent
          ? dark ? 'rgba(169, 157, 255, 0.22)' : 'rgba(98, 70, 234, 0.20)'
          : dark ? 'rgba(244, 243, 240, 0.065)' : 'rgba(20, 20, 19, 0.065)';
        ctx.lineWidth = isAccent ? 1.1 : 0.75;
        ctx.stroke();
      }
      drawRipples(dark);
    };

    /* T3-8. SEDA MINIMAL — solo 6 curvas amplias, versión limpia */
    const drawMinimalSilk = (dark: boolean, mx: number, my: number) => {
      const count = 6;
      const step = 28;
      for (let i = 0; i < count; i++) {
        const t = i / (count - 1);
        const heroLine = i === 2 || i === 3;
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const xn = x / width;
          const baseY = height * (0.26 + t * 0.52) - (xn - 0.5) * height * 0.22;
          const wave = Math.sin(xn * 2.6 + time * (0.3 + t * 0.08) + i * 0.7) * 34;
          const d = Math.hypot(x - mx, baseY - my);
          const bend = d < 320 ? Math.pow(1 - d / 320, 2) * 26 * mouse.active : 0;
          const y = baseY + wave + (baseY > my ? bend : -bend);
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        const g = ctx.createLinearGradient(0, 0, width, 0);
        if (heroLine) {
          g.addColorStop(0, 'rgba(140, 124, 255, 0)');
          g.addColorStop(0.5, dark ? 'rgba(181, 167, 255, 0.36)' : 'rgba(98, 70, 234, 0.28)');
          g.addColorStop(1, 'rgba(140, 124, 255, 0)');
        } else {
          g.addColorStop(0, 'rgba(244, 243, 240, 0)');
          g.addColorStop(0.5, dark ? 'rgba(244, 243, 240, 0.10)' : 'rgba(20, 20, 19, 0.09)');
          g.addColorStop(1, 'rgba(244, 243, 240, 0)');
        }
        ctx.strokeStyle = g;
        ctx.lineWidth = heroLine ? 1.5 : 0.85;
        ctx.stroke();
      }
      drawRipples(dark);
    };

    /* ══════════════════════════════════════════════════════════
     * NUEVOS FONDOS SUTILES (sin objetos 3D grandes)
     * ══════════════════════════════════════════════════════════ */

    /* N1. NIEBLA ANDINA — bruma atmosférica en capas horizontales */
    const drawNieblaAndina = (dark: boolean, mx: number, my: number) => {
      // Base de luz de cielo muy suave
      const sky = ctx.createLinearGradient(0, 0, 0, height);
      if (dark) {
        sky.addColorStop(0, 'rgba(34, 38, 52, 0.28)');
        sky.addColorStop(0.55, 'rgba(18, 19, 25, 0.08)');
        sky.addColorStop(1, 'rgba(11, 12, 14, 0)');
      } else {
        sky.addColorStop(0, 'rgba(205, 200, 224, 0.24)');
        sky.addColorStop(0.6, 'rgba(232, 228, 220, 0.08)');
        sky.addColorStop(1, 'rgba(244, 243, 239, 0)');
      }
      ctx.fillStyle = sky;
      ctx.fillRect(0, 0, width, height);

      for (const m of mistPatches) {
        const driftX = (((m.x + time * m.speed) % 1.5) + 1.5) % 1.5 - 0.25;
        const cx = driftX * width + (mx - width * 0.5) * 0.03;
        const cy = m.y * height + Math.sin(time * 0.25 + m.phase) * 20 + (my - height * 0.5) * 0.02;
        const rx = m.rx * width;
        const ry = m.ry * height;

        ctx.save();
        ctx.translate(cx, cy);
        ctx.scale(1, ry / rx);
        const g = ctx.createRadialGradient(0, 0, 0, 0, 0, rx);
        if (dark) {
          if (m.tint === 'violet') {
            g.addColorStop(0, 'rgba(140, 124, 255, 0.14)');
            g.addColorStop(0.5, 'rgba(91, 70, 232, 0.05)');
          } else if (m.tint === 'slate') {
            g.addColorStop(0, 'rgba(128, 144, 178, 0.11)');
            g.addColorStop(0.55, 'rgba(84, 96, 126, 0.035)');
          } else {
            g.addColorStop(0, 'rgba(232, 230, 242, 0.08)');
            g.addColorStop(0.55, 'rgba(200, 198, 214, 0.025)');
          }
          g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        } else {
          if (m.tint === 'violet') {
            g.addColorStop(0, 'rgba(98, 70, 234, 0.10)');
            g.addColorStop(0.5, 'rgba(120, 95, 247, 0.035)');
          } else if (m.tint === 'slate') {
            g.addColorStop(0, 'rgba(120, 128, 148, 0.11)');
            g.addColorStop(0.55, 'rgba(140, 148, 165, 0.035)');
          } else {
            g.addColorStop(0, 'rgba(255, 255, 255, 0.45)');
            g.addColorStop(0.55, 'rgba(255, 255, 255, 0.12)');
          }
          g.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(0, 0, rx, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
      drawRipples(dark);
    };

    /* N2. PLANO TÉCNICO — retícula arquitectónica revelada por luz suave */
    const drawBlueprint = (dark: boolean, mx: number, my: number) => {
      const small = 32;
      const large = small * 4;

      // Líneas menores sutiles
      ctx.beginPath();
      for (let x = 0; x <= width; x += small) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += small) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.035)' : 'rgba(20, 20, 19, 0.04)';
      ctx.lineWidth = 0.75;
      ctx.stroke();

      // Líneas mayores + cruces de registro
      ctx.beginPath();
      for (let x = 0; x <= width; x += large) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = 0; y <= height; y += large) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.08)' : 'rgba(20, 20, 19, 0.085)';
      ctx.lineWidth = 0.9;
      ctx.stroke();

      // Destello suave que ilumina la retícula cerca del cursor
      const spotX = mx;
      const spotY = my;
      const glow = ctx.createRadialGradient(spotX, spotY, 0, spotX, spotY, 260);
      if (dark) {
        glow.addColorStop(0, 'rgba(140, 124, 255, 0.16)');
        glow.addColorStop(0.55, 'rgba(140, 124, 255, 0.04)');
        glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        glow.addColorStop(0, 'rgba(98, 70, 234, 0.11)');
        glow.addColorStop(0.55, 'rgba(98, 70, 234, 0.025)');
        glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      // Cruces de registro (+) reactivas al puntero
      for (let x = 0; x <= width; x += large) {
        for (let y = 0; y <= height; y += large) {
          const d = Math.hypot(x - spotX, y - spotY);
          const near = d < 240 ? Math.pow(1 - d / 240, 1.6) * (0.35 + 0.65 * mouse.active) : 0;
          const arm = 4 + near * 4;
          ctx.beginPath();
          ctx.moveTo(x - arm, y + 0.5);
          ctx.lineTo(x + arm, y + 0.5);
          ctx.moveTo(x + 0.5, y - arm);
          ctx.lineTo(x + 0.5, y + arm);
          ctx.strokeStyle = near > 0.05
            ? dark
              ? `rgba(181, 167, 255, ${(0.28 + near * 0.6).toFixed(3)})`
              : `rgba(98, 70, 234, ${(0.26 + near * 0.55).toFixed(3)})`
            : dark
              ? 'rgba(244, 243, 240, 0.18)'
              : 'rgba(20, 20, 19, 0.18)';
          ctx.lineWidth = near > 0.1 ? 1.15 : 0.85;
          ctx.stroke();
        }
      }

      // Barrido ortogonal imperceptible
      const scanY = ((time * 36) % (height + 160)) - 80;
      const sg = ctx.createLinearGradient(0, scanY - 40, 0, scanY + 40);
      sg.addColorStop(0, 'rgba(140, 124, 255, 0)');
      sg.addColorStop(0.5, dark ? 'rgba(169, 157, 255, 0.045)' : 'rgba(98, 70, 234, 0.035)');
      sg.addColorStop(1, 'rgba(140, 124, 255, 0)');
      ctx.fillStyle = sg;
      ctx.fillRect(0, scanY - 40, width, 80);

      drawRipples(dark);
    };

    /* N3. HORMIGÓN MINERAL — luz rasante diagonal sobre estuco suave */
    const drawMineralConcrete = (dark: boolean, mx: number, my: number) => {
      // Manchas amplias suaves de densidad tonal
      const pools = [
        { x: 0.2, y: 0.28, r: 0.55, a: dark ? 0.07 : 0.06 },
        { x: 0.82, y: 0.22, r: 0.48, a: dark ? 0.09 : 0.075 },
        { x: 0.55, y: 0.78, r: 0.62, a: dark ? 0.06 : 0.055 },
      ];
      pools.forEach((p, idx) => {
        const cx = width * p.x + Math.sin(time * 0.14 + idx) * 28;
        const cy = height * p.y + Math.cos(time * 0.11 + idx) * 18;
        const rad = Math.max(width, height) * p.r;
        const g = ctx.createRadialGradient(cx, cy, 0, cx, cy, rad);
        if (dark) {
          g.addColorStop(0, idx === 1 ? `rgba(140, 124, 255, ${p.a})` : `rgba(210, 206, 198, ${p.a})`);
          g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        } else {
          g.addColorStop(0, idx === 1 ? `rgba(98, 70, 234, ${p.a})` : `rgba(120, 114, 104, ${p.a})`);
          g.addColorStop(1, 'rgba(255, 255, 255, 0)');
        }
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      });

      // Luz rasante diagonal tipo ventana de estudio brutalista
      const sweep = Math.sin(time * 0.18) * width * 0.08 + (mx - width * 0.5) * 0.14;
      const gLight = ctx.createLinearGradient(
        width * 0.18 + sweep,
        0,
        width * 0.78 + sweep,
        height
      );
      if (dark) {
        gLight.addColorStop(0, 'rgba(255, 255, 255, 0)');
        gLight.addColorStop(0.4, 'rgba(244, 243, 240, 0.055)');
        gLight.addColorStop(0.54, 'rgba(169, 157, 255, 0.055)');
        gLight.addColorStop(0.75, 'rgba(255, 255, 255, 0)');
      } else {
        gLight.addColorStop(0, 'rgba(255, 255, 255, 0)');
        gLight.addColorStop(0.42, 'rgba(255, 255, 255, 0.42)');
        gLight.addColorStop(0.56, 'rgba(98, 70, 234, 0.045)');
        gLight.addColorStop(0.78, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = gLight;
      ctx.fillRect(0, 0, width, height);

      // Lámpara suave de cercanía bajo el cursor
      const lamp = ctx.createRadialGradient(mx, my, 0, mx, my, 320);
      lamp.addColorStop(0, dark ? 'rgba(244, 243, 240, 0.06)' : 'rgba(255, 255, 255, 0.35)');
      lamp.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = lamp;
      ctx.fillRect(0, 0, width, height);

      // Veta fina horizontal casi imperceptible (sutil huella de encofrado)
      const bandH = Math.max(96, height / 6);
      for (let y = bandH; y < height; y += bandH) {
        ctx.beginPath();
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
        ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.032)' : 'rgba(20, 20, 19, 0.042)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    /* N4. SEDA MOIRÉ — dos mallas paralelas ultrafinas en interferencia */
    const drawMoire = (dark: boolean) => {
      const spacing = isCompactViewport() ? 16 : 14;
      const diag = Math.hypot(width, height) * 0.72;
      const cx = width * 0.5;
      const cy = height * 0.5;

      const drawGridLayer = (angle: number, stroke: string, lw: number) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(angle);
        ctx.beginPath();
        for (let y = -diag; y <= diag; y += spacing) {
          ctx.moveTo(-diag, y);
          ctx.lineTo(diag, y);
        }
        ctx.strokeStyle = stroke;
        ctx.lineWidth = lw;
        ctx.stroke();
        ctx.restore();
      };

      const baseA = -0.18 + (mouse.cx - 0.5) * 0.08;
      const offsetA = 0.065 + Math.sin(time * 0.22) * 0.026 + (mouse.cy - 0.5) * 0.06;

      drawGridLayer(
        baseA,
        dark ? 'rgba(244, 243, 240, 0.065)' : 'rgba(20, 20, 19, 0.065)',
        0.7
      );
      drawGridLayer(
        baseA + offsetA,
        dark ? 'rgba(169, 157, 255, 0.11)' : 'rgba(98, 70, 234, 0.10)',
        0.75
      );

      // Viñeta suave para que no cargue los bordes ni el titular
      const v = ctx.createRadialGradient(
        width * (0.64 + (mouse.cx - 0.5) * 0.12),
        height * (0.45 + (mouse.cy - 0.5) * 0.1),
        0,
        width * 0.5,
        height * 0.5,
        Math.max(width, height) * 0.65
      );
      v.addColorStop(0, dark ? 'rgba(140, 124, 255, 0.09)' : 'rgba(98, 70, 234, 0.06)');
      v.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = v;
      ctx.fillRect(0, 0, width, height);
    };

    /* N5. POLVO DE LUZ — motas bokeh flotando en penumbra */
    const drawBokehDust = (dark: boolean, mx: number, my: number) => {
      // Halo ambiental muy tenue
      const amb = ctx.createRadialGradient(
        width * 0.66,
        height * 0.36,
        0,
        width * 0.66,
        height * 0.36,
        Math.max(width, height) * 0.55
      );
      amb.addColorStop(0, dark ? 'rgba(140, 124, 255, 0.11)' : 'rgba(98, 70, 234, 0.08)');
      amb.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = amb;
      ctx.fillRect(0, 0, width, height);

      for (const m of bokehMotes) {
        const xNorm = (((m.x + m.vx * time) % 1.06) + 1.06) % 1.06 - 0.03;
        const yNorm = (((m.y + m.vy * time) % 1.1) + 1.1) % 1.1 - 0.05;
        const px = xNorm * width + (mx - width * 0.5) * (0.04 * m.depth);
        const py = yNorm * height + (my - height * 0.5) * (0.03 * m.depth) + Math.sin(time * 0.5 + m.phase) * 8;
        const twinkle = 0.55 + Math.sin(time * 0.9 + m.phase) * 0.45;

        const isSoftOrb = m.r > 8;
        if (isSoftOrb) {
          const g = ctx.createRadialGradient(px, py, 0, px, py, m.r);
          const a = (dark ? 0.065 : 0.055) * twinkle;
          if (m.violet) {
            g.addColorStop(0, dark ? `rgba(169, 157, 255, ${a.toFixed(3)})` : `rgba(98, 70, 234, ${a.toFixed(3)})`);
          } else {
            g.addColorStop(0, dark ? `rgba(244, 243, 240, ${(a * 0.75).toFixed(3)})` : `rgba(140, 134, 122, ${(a * 0.85).toFixed(3)})`);
          }
          g.addColorStop(1, 'rgba(0, 0, 0, 0)');
          ctx.fillStyle = g;
          ctx.beginPath();
          ctx.arc(px, py, m.r, 0, Math.PI * 2);
          ctx.fill();
        } else {
          const a = (dark ? 0.34 : 0.28) * twinkle * (0.4 + 0.6 * m.depth);
          ctx.fillStyle = m.violet
            ? dark ? `rgba(196, 184, 255, ${a.toFixed(3)})` : `rgba(98, 70, 234, ${a.toFixed(3)})`
            : dark ? `rgba(244, 243, 240, ${(a * 0.85).toFixed(3)})` : `rgba(20, 20, 19, ${(a * 0.55).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, m.r * 0.65, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      drawRipples(dark);
    };

    /* N6. MICRO-HEX — panal discreto que se enciende cerca del cursor */
    const drawMicroHex = (dark: boolean, mx: number, my: number) => {
      const r = isCompactViewport() ? 24 : 26;
      const dxStep = r * 1.5;
      const dyStep = r * Math.sqrt(3);
      const cols = Math.ceil(width / dxStep) + 2;
      const rows = Math.ceil(height / dyStep) + 2;

      const traceHex = (cx: number, cy: number, rad: number) => {
        ctx.beginPath();
        for (let k = 0; k < 6; k++) {
          const a = (Math.PI / 3) * k;
          const vx = cx + Math.cos(a) * rad;
          const vy = cy + Math.sin(a) * rad;
          if (k === 0) ctx.moveTo(vx, vy);
          else ctx.lineTo(vx, vy);
        }
        ctx.closePath();
      };

      for (let c = -1; c < cols; c++) {
        for (let row = -1; row < rows; row++) {
          const cx = c * dxStep;
          const cy = row * dyStep + (c % 2 === 0 ? 0 : dyStep * 0.5);
          const d = Math.hypot(cx - mx, cy - my);
          const wave = Math.sin((cx + cy) * 0.008 - time * 1.1) * 0.5 + 0.5;
          const proximity = d < 220 ? Math.pow(1 - d / 220, 1.8) * (0.35 + 0.65 * mouse.active) : 0;

          traceHex(cx, cy, r - 1.5);
          if (proximity > 0.06) {
            ctx.fillStyle = dark
              ? `rgba(140, 124, 255, ${(proximity * 0.14).toFixed(3)})`
              : `rgba(98, 70, 234, ${(proximity * 0.10).toFixed(3)})`;
            ctx.fill();
            ctx.strokeStyle = dark
              ? `rgba(181, 167, 255, ${(0.14 + proximity * 0.44).toFixed(3)})`
              : `rgba(98, 70, 234, ${(0.12 + proximity * 0.36).toFixed(3)})`;
            ctx.lineWidth = 0.9;
            ctx.stroke();
          } else {
            ctx.strokeStyle = dark
              ? `rgba(244, 243, 240, ${(0.025 + wave * 0.022).toFixed(3)})`
              : `rgba(20, 20, 19, ${(0.03 + wave * 0.025).toFixed(3)})`;
            ctx.lineWidth = 0.7;
            ctx.stroke();
          }
        }
      }
      drawRipples(dark);
    };

    /* ══════════════════════════════════════════════════════════
     * TANDA 2 (conservada)
     * ══════════════════════════════════════════════════════════ */

    const drawEclipse = (dark: boolean, mx: number, my: number) => {
      const cx = width * 0.68 + (mouse.cx - 0.5) * 28;
      const cy = height * 0.48 + (mouse.cy - 0.5) * 22;
      const R = Math.min(width, height) * (isCompactViewport() ? 0.36 : 0.42);
      const lightAngle = Math.atan2(my - cy, mx - cx) * 0.4 + time * 0.16;

      const outer = ctx.createRadialGradient(
        cx + Math.cos(lightAngle) * R * 0.22,
        cy + Math.sin(lightAngle) * R * 0.22,
        R * 0.82,
        cx,
        cy,
        R * 2.25
      );
      if (dark) {
        outer.addColorStop(0, 'rgba(155, 138, 255, 0.34)');
        outer.addColorStop(0.28, 'rgba(104, 80, 240, 0.14)');
        outer.addColorStop(0.6, 'rgba(72, 56, 175, 0.045)');
        outer.addColorStop(1, 'rgba(0, 0, 0, 0)');
      } else {
        outer.addColorStop(0, 'rgba(98, 70, 234, 0.22)');
        outer.addColorStop(0.32, 'rgba(120, 95, 247, 0.09)');
        outer.addColorStop(0.65, 'rgba(181, 167, 255, 0.03)');
        outer.addColorStop(1, 'rgba(255, 255, 255, 0)');
      }
      ctx.fillStyle = outer;
      ctx.fillRect(0, 0, width, height);

      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(-0.22 + Math.sin(time * 0.1) * 0.03);
      ctx.scale(1.55, 0.44);
      ctx.beginPath();
      ctx.arc(0, 0, R * 1.15, 0, Math.PI * 2);
      ctx.strokeStyle = dark ? 'rgba(210, 200, 255, 0.24)' : 'rgba(98, 70, 234, 0.22)';
      ctx.lineWidth = 1.1;
      ctx.stroke();

      ctx.beginPath();
      ctx.arc(0, 0, R * 1.32, Math.PI * 0.12, Math.PI * 0.88);
      ctx.strokeStyle = dark ? 'rgba(140, 124, 255, 0.35)' : 'rgba(98, 70, 234, 0.26)';
      ctx.lineWidth = 1.6;
      ctx.stroke();
      ctx.restore();

      ctx.save();
      for (let k = 0; k < 3; k++) {
        const aStart = lightAngle - 1.15 + k * 0.08;
        const aEnd = lightAngle + 1.15 - k * 0.08;
        ctx.beginPath();
        ctx.arc(cx, cy, R + 1 + k * 2.5, aStart, aEnd);
        ctx.strokeStyle = dark
          ? ['rgba(248, 245, 255, 0.78)', 'rgba(169, 157, 255, 0.52)', 'rgba(91, 70, 232, 0.28)'][k]
          : ['rgba(98, 70, 234, 0.62)', 'rgba(120, 95, 247, 0.34)', 'rgba(181, 167, 255, 0.20)'][k];
        ctx.lineWidth = 2.6 - k * 0.6;
        ctx.stroke();
      }
      ctx.restore();

      const coreGrad = ctx.createRadialGradient(
        cx - Math.cos(lightAngle) * R * 0.25,
        cy - Math.sin(lightAngle) * R * 0.25,
        R * 0.1,
        cx,
        cy,
        R
      );
      if (dark) {
        coreGrad.addColorStop(0, '#07080A');
        coreGrad.addColorStop(0.76, '#090A0D');
        coreGrad.addColorStop(0.95, 'rgba(140, 124, 255, 0.12)');
        coreGrad.addColorStop(1, 'rgba(218, 210, 255, 0.32)');
      } else {
        coreGrad.addColorStop(0, '#F4F3EF');
        coreGrad.addColorStop(0.78, '#ECEAE3');
        coreGrad.addColorStop(0.95, 'rgba(98, 70, 234, 0.10)');
        coreGrad.addColorStop(1, 'rgba(98, 70, 234, 0.28)');
      }
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = coreGrad;
      ctx.fill();
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.11)' : 'rgba(20, 20, 19, 0.10)';
      ctx.lineWidth = 1;
      ctx.stroke();

      const sparkX = cx + Math.cos(lightAngle) * R;
      const sparkY = cy + Math.sin(lightAngle) * R;
      const spark = ctx.createRadialGradient(sparkX, sparkY, 0, sparkX, sparkY, 54);
      spark.addColorStop(0, dark ? 'rgba(255, 255, 255, 0.72)' : 'rgba(98, 70, 234, 0.45)');
      spark.addColorStop(0.35, dark ? 'rgba(169, 157, 255, 0.30)' : 'rgba(120, 95, 247, 0.18)');
      spark.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = spark;
      ctx.beginPath();
      ctx.arc(sparkX, sparkY, 54, 0, Math.PI * 2);
      ctx.fill();
    };

    const drawMagneticField = (dark: boolean, mx: number, my: number) => {
      const gap = isCompactViewport() ? 38 : 42;
      const cols = Math.ceil(width / gap) + 1;
      const rows = Math.ceil(height / gap) + 1;
      const offsetX = (width - (cols - 1) * gap) * 0.5;
      const offsetY = (height - (rows - 1) * gap) * 0.5;
      ctx.lineCap = 'round';

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const x = offsetX + c * gap;
          const y = offsetY + r * gap;
          const dx = mx - x;
          const dy = my - y;
          const dist = Math.hypot(dx, dy);
          const baseAngle = Math.sin(x * 0.0028 + time * 0.42) * 1.1 + Math.cos(y * 0.0032 - time * 0.31) * 0.9;
          const radius = 320;
          const infl = dist < radius ? Math.pow(1 - dist / radius, 1.8) * (0.4 + 0.6 * mouse.active) : 0;
          const angle = baseAngle + Math.sin(Math.atan2(dy, dx) - baseAngle) * infl * 1.45;
          let rippleBoost = 0;
          for (const rip of ripples) {
            const age = time - rip.startTime;
            const band = Math.abs(Math.hypot(x - rip.x, y - rip.y) - age * 460);
            if (band < 70) rippleBoost = Math.max(rippleBoost, (1 - band / 70) * Math.max(0, 1 - age / 2.2));
          }
          const len = 7 + infl * 12 + rippleBoost * 9;
          const hx = Math.cos(angle) * len * 0.5;
          const hy = Math.sin(angle) * len * 0.5;
          const glowMix = Math.min(1, infl * 1.15 + rippleBoost);
          if (glowMix > 0.14) {
            const alpha = (dark ? 0.28 : 0.26) + glowMix * 0.56;
            ctx.strokeStyle = dark ? `rgba(178, 166, 255, ${alpha.toFixed(3)})` : `rgba(98, 70, 234, ${alpha.toFixed(3)})`;
            ctx.lineWidth = 1.1 + glowMix * 0.7;
          } else {
            ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.16)' : 'rgba(20, 20, 19, 0.16)';
            ctx.lineWidth = 0.85;
          }
          ctx.beginPath();
          ctx.moveTo(x - hx, y - hy);
          ctx.lineTo(x + hx, y + hy);
          ctx.stroke();
        }
      }
    };

    const drawFlutedGlass = (dark: boolean, mx: number, my: number) => {
      const blobs = [
        { x: mx * 0.65 + width * (0.28 + Math.sin(time * 0.24) * 0.12), y: my * 0.55 + height * (0.26 + Math.cos(time * 0.19) * 0.1), r: Math.max(width, height) * 0.44, color: dark ? 'rgba(148, 132, 255, 0.42)' : 'rgba(98, 70, 234, 0.28)' },
        { x: width * (0.24 + Math.cos(time * 0.21) * 0.12), y: height * (0.68 + Math.sin(time * 0.18) * 0.1), r: Math.max(width, height) * 0.36, color: dark ? 'rgba(84, 118, 255, 0.26)' : 'rgba(116, 134, 245, 0.18)' },
        { x: width * (0.82 + Math.sin(time * 0.16) * 0.08), y: height * (0.34 + Math.cos(time * 0.22) * 0.14), r: Math.max(width, height) * 0.32, color: dark ? 'rgba(225, 212, 255, 0.22)' : 'rgba(169, 146, 255, 0.22)' },
      ];
      for (const b of blobs) {
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r);
        g.addColorStop(0, b.color);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }
      const ribW = isCompactViewport() ? 28 : 38;
      const count = Math.ceil(width / ribW) + 1;
      for (let i = 0; i < count; i++) {
        const x = i * ribW;
        const distCursor = Math.abs(x + ribW * 0.5 - mx);
        const refract = distCursor < 320 ? Math.pow(1 - distCursor / 320, 2) * (0.4 + 0.6 * mouse.active) : 0;
        const rg = ctx.createLinearGradient(x, 0, x + ribW, 0);
        if (dark) {
          rg.addColorStop(0, 'rgba(0, 0, 0, 0.42)');
          rg.addColorStop(0.18, `rgba(255, 255, 255, ${(0.055 + refract * 0.08).toFixed(3)})`);
          rg.addColorStop(0.55, 'rgba(255, 255, 255, 0.01)');
          rg.addColorStop(0.86, `rgba(169, 157, 255, ${(0.04 + refract * 0.14).toFixed(3)})`);
          rg.addColorStop(1, 'rgba(0, 0, 0, 0.5)');
        } else {
          rg.addColorStop(0, 'rgba(20, 20, 19, 0.09)');
          rg.addColorStop(0.22, `rgba(255, 255, 255, ${(0.52 + refract * 0.24).toFixed(3)})`);
          rg.addColorStop(0.6, 'rgba(255, 255, 255, 0.04)');
          rg.addColorStop(0.88, `rgba(98, 70, 234, ${(0.05 + refract * 0.11).toFixed(3)})`);
          rg.addColorStop(1, 'rgba(20, 20, 19, 0.11)');
        }
        ctx.fillStyle = rg;
        ctx.fillRect(x, 0, ribW, height);
        ctx.beginPath();
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
        ctx.strokeStyle = dark ? 'rgba(255, 255, 255, 0.04)' : 'rgba(20, 20, 19, 0.05)';
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const drawOrbitalDial = (dark: boolean, mx: number, my: number) => {
      const cx = width * 0.68 + (mouse.cx - 0.5) * 18;
      const cy = height * 0.5 + (mouse.cy - 0.5) * 14;
      const maxR = Math.max(width, height) * 0.62;
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.06)' : 'rgba(20, 20, 19, 0.06)';
      ctx.lineWidth = 0.8;
      ctx.beginPath();
      ctx.moveTo(0, cy); ctx.lineTo(width, cy);
      ctx.moveTo(cx, 0); ctx.lineTo(cx, height);
      ctx.stroke();

      [0.22, 0.34, 0.48, 0.64, 0.82].forEach((f, idx) => {
        const r = maxR * f;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = dark
          ? idx === 2 ? 'rgba(169, 157, 255, 0.24)' : 'rgba(244, 243, 240, 0.09)'
          : idx === 2 ? 'rgba(98, 70, 234, 0.22)' : 'rgba(20, 20, 19, 0.09)';
        ctx.lineWidth = idx === 2 ? 1.15 : 0.75;
        ctx.stroke();
        const rot = time * (idx % 2 === 0 ? 0.14 : -0.11) + idx * 1.1;
        ctx.beginPath();
        ctx.arc(cx, cy, r, rot, rot + (idx % 2 === 0 ? 1.2 : 0.75));
        ctx.strokeStyle = dark ? 'rgba(181, 167, 255, 0.46)' : 'rgba(98, 70, 234, 0.42)';
        ctx.lineWidth = 1.6;
        ctx.stroke();
      });

      const sweepAngle = time * 0.35;
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(sweepAngle);
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.arc(0, 0, maxR * 0.64, -0.45, 0);
      ctx.closePath();
      const sg = ctx.createLinearGradient(0, 0, maxR * 0.64, 0);
      sg.addColorStop(0, dark ? 'rgba(140, 124, 255, 0.02)' : 'rgba(98, 70, 234, 0.015)');
      sg.addColorStop(1, dark ? 'rgba(169, 157, 255, 0.16)' : 'rgba(98, 70, 234, 0.11)');
      ctx.fillStyle = sg;
      ctx.fill();
      ctx.restore();

      const ang = Math.atan2(my - cy, mx - cx);
      const ox = cx + Math.cos(ang) * maxR * 0.48;
      const oy = cy + Math.sin(ang) * maxR * 0.48;
      ctx.beginPath();
      ctx.arc(ox, oy, 4, 0, Math.PI * 2);
      ctx.fillStyle = dark ? '#C4B8FF' : '#6246EA';
      ctx.fill();
    };

    const drawDotWave = (dark: boolean, mx: number, my: number) => {
      const cols = isCompactViewport() ? 28 : 52;
      const rows = isCompactViewport() ? 18 : 28;
      const spacingX = (width * 1.25) / cols;
      const spacingZ = 42;
      const horizonY = height * 0.24;
      const fov = 560;
      for (let rz = rows - 1; rz >= 0; rz--) {
        const z = rz * spacingZ + 120;
        const scale = fov / (fov + z);
        const depthAlpha = Math.pow(1 - rz / rows, 1.35);
        for (let cxIdx = 0; cxIdx < cols; cxIdx++) {
          const wx = (cxIdx - (cols - 1) * 0.5) * spacingX;
          const wave = Math.sin(cxIdx * 0.22 + time * 0.95 + rz * 0.19) * 34 + Math.cos(rz * 0.31 - time * 0.72 + cxIdx * 0.08) * 26;
          const px = width * 0.5 + wx * scale;
          let py = horizonY + (190 - wave) * scale;
          const d = Math.hypot(px - mx, py - my);
          let highlight = 0;
          if (d < 220 && mouse.active > 0.04) {
            highlight = Math.pow(1 - d / 220, 2) * mouse.active;
            py -= highlight * 22;
          }
          const crest = Math.max(0, (wave + 12) / 62);
          const size = Math.max(0.7, (1.1 + crest * 1.6 + highlight * 1.8) * scale * 1.5);
          const alpha = Math.min(0.95, (0.14 + crest * 0.36 + highlight * 0.5) * depthAlpha);
          ctx.fillStyle = crest > 0.55 || highlight > 0.25
            ? dark ? `rgba(181, 167, 255, ${alpha.toFixed(3)})` : `rgba(98, 70, 234, ${alpha.toFixed(3)})`
            : dark ? `rgba(244, 243, 240, ${(alpha * 0.72).toFixed(3)})` : `rgba(20, 20, 19, ${(alpha * 0.65).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(px, py, size, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const drawMercurySilk = (dark: boolean, mx: number, my: number) => {
      const bands = isCompactViewport() ? 16 : 26;
      const step = 22;
      for (let b = 0; b < bands; b++) {
        const t = b / (bands - 1);
        const yCenter = height * (0.08 + t * 0.88);
        const amp = 48 + Math.sin(t * Math.PI) * 52;
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const xn = x / width;
          const pull = Math.exp(-Math.pow((x - mx) / 280, 2) - Math.pow((yCenter - my) / 220, 2)) * 44 * mouse.active;
          const y = yCenter + Math.sin(xn * 4.2 + time * 0.45 + b * 0.24) * amp * 0.52 + Math.cos(xn * 2.1 - time * 0.32 + b * 0.12) * 28 - pull;
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.lineTo(width + step, height + 20);
        ctx.lineTo(-step, height + 20);
        ctx.closePath();
        const lum = Math.sin(t * Math.PI * 3 + time * 0.4) * 0.5 + 0.5;
        const grad = ctx.createLinearGradient(0, yCenter - amp, width, yCenter + amp);
        if (dark) {
          const baseA = 0.04 + lum * 0.05;
          grad.addColorStop(0, `rgba(18, 19, 25, ${baseA + 0.04})`);
          grad.addColorStop(0.45, `rgba(140, 124, 255, ${(baseA + 0.045 * lum).toFixed(3)})`);
          grad.addColorStop(0.65, `rgba(240, 238, 255, ${(baseA * 1.15).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(11, 12, 14, 0.02)');
        } else {
          const baseA = 0.028 + lum * 0.036;
          grad.addColorStop(0, 'rgba(244, 243, 239, 0.02)');
          grad.addColorStop(0.5, `rgba(98, 70, 234, ${(baseA + 0.03 * lum).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(20, 20, 19, 0.02)');
        }
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = dark ? `rgba(232, 226, 255, ${(0.055 + lum * 0.14).toFixed(3)})` : `rgba(98, 70, 234, ${(0.05 + lum * 0.12).toFixed(3)})`;
        ctx.lineWidth = b % 4 === 0 ? 1.1 : 0.55;
        ctx.stroke();
      }
    };

    const drawOpticalFibers = (dark: boolean, mx: number) => {
      const slant = 0.24;
      for (let g = 0; g < 9; g++) {
        const gx = width * (0.06 + g * 0.12);
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx - height * slant, height);
        ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.035)' : 'rgba(20, 20, 19, 0.04)';
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }
      for (const f of fibers) {
        const travel = ((f.y + time * f.speed) % 1.4) - 0.2;
        const headX = f.x * width * 1.12 - travel * height * slant;
        const headY = travel * height;
        const segLen = f.len * height;
        const tailX = headX + segLen * slant;
        const tailY = headY - segLen;
        const cursorBoost = Math.abs(headX - mx) < 180 && mouse.active > 0.04 ? (1 - Math.abs(headX - mx) / 180) * 0.45 * mouse.active : 0;
        const grad = ctx.createLinearGradient(headX, headY, tailX, tailY);
        const a = Math.min(0.9, f.depth * (dark ? 0.55 : 0.48) + cursorBoost);
        if (f.accent) {
          grad.addColorStop(0, dark ? `rgba(218, 210, 255, ${a.toFixed(3)})` : `rgba(98, 70, 234, ${a.toFixed(3)})`);
          grad.addColorStop(0.25, dark ? `rgba(140, 124, 255, ${(a * 0.65).toFixed(3)})` : `rgba(120, 95, 247, ${(a * 0.55).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(140, 124, 255, 0)');
        } else {
          grad.addColorStop(0, dark ? `rgba(244, 243, 240, ${(a * 0.8).toFixed(3)})` : `rgba(20, 20, 19, ${(a * 0.55).toFixed(3)})`);
          grad.addColorStop(1, 'rgba(244, 243, 240, 0)');
        }
        ctx.beginPath();
        ctx.moveTo(tailX, tailY);
        ctx.lineTo(headX, headY);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 0.8 + f.depth * 1.15;
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(headX, headY, 1.0 + f.depth * 1.2 + cursorBoost * 1.5, 0, Math.PI * 2);
        ctx.fillStyle = f.accent
          ? dark ? `rgba(235, 230, 255, ${a.toFixed(3)})` : `rgba(98, 70, 234, ${a.toFixed(3)})`
          : dark ? `rgba(255, 255, 255, ${(a * 0.85).toFixed(3)})` : `rgba(20, 20, 19, ${(a * 0.6).toFixed(3)})`;
        ctx.fill();
      }
    };

    /* ══════════════════════════════════════════════════════════
     * TANDA 1 (restaurada)
     * ══════════════════════════════════════════════════════════ */

    const drawTopografia = (dark: boolean, mx: number, my: number) => {
      const rings = isCompactViewport() ? 11 : 16;
      const step = width > 960 ? 18 : 16;
      const crestGlow = ctx.createRadialGradient(width * 0.72 + (mouse.cx - 0.5) * 60, height * 0.44 + (mouse.cy - 0.5) * 40, 0, width * 0.72, height * 0.44, Math.max(width, height) * 0.56);
      crestGlow.addColorStop(0, dark ? 'rgba(140, 124, 255, 0.16)' : 'rgba(98, 70, 234, 0.11)');
      crestGlow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = crestGlow;
      ctx.fillRect(0, 0, width, height);

      const drawContourFamily = (ox: number, oy: number, baseRx: number, baseRy: number, count: number, tilt: number, phaseSeed: number) => {
        for (let i = 1; i <= count; i++) {
          const t = i / count;
          const isIndex = i % 3 === 0;
          const rx = baseRx * (0.18 + t * 1.15);
          const ry = baseRy * (0.18 + t * 1.05);
          ctx.beginPath();
          const segments = 96;
          for (let s = 0; s <= segments; s++) {
            const a = (s / segments) * Math.PI * 2;
            const noise = Math.sin(a * 3 + time * 0.28 + i * 0.32 + phaseSeed) * (0.11 + t * 0.06) + Math.cos(a * 5 - time * 0.21 + i * 0.18) * 0.05 + Math.sin(a * 2 + phaseSeed * 1.7) * 0.09;
            const lx = Math.cos(a) * rx * (1 + noise);
            const ly = Math.sin(a) * ry * (1 + noise);
            let px = ox + lx * Math.cos(tilt) - ly * Math.sin(tilt);
            let py = oy + lx * Math.sin(tilt) + ly * Math.cos(tilt);
            const dx = px - mx; const dy = py - my; const d = Math.hypot(dx, dy);
            if (d < 260 && mouse.active > 0.02) {
              const push = Math.pow(1 - d / 260, 2) * 18 * mouse.active;
              px += (dx / (d || 1)) * push;
              py += (dy / (d || 1)) * push;
            }
            if (s === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
          }
          ctx.closePath();
          ctx.strokeStyle = isIndex
            ? dark ? `rgba(169, 157, 255, ${(0.34 - t * 0.16).toFixed(3)})` : `rgba(98, 70, 234, ${(0.32 - t * 0.16).toFixed(3)})`
            : dark ? `rgba(244, 243, 240, ${(0.14 - t * 0.065).toFixed(3)})` : `rgba(20, 20, 19, ${(0.13 - t * 0.06).toFixed(3)})`;
          ctx.lineWidth = isIndex ? 1.3 : 0.75;
          ctx.stroke();
        }
      };

      drawContourFamily(width * 0.74 + Math.sin(time * 0.22) * 26, height * 0.45 + Math.cos(time * 0.19) * 18, width * 0.44, height * 0.56, rings, -0.32, 0.4);
      drawContourFamily(width * 0.24 + Math.cos(time * 0.16) * 22, height * 0.72 + Math.sin(time * 0.14) * 14, width * 0.34, height * 0.42, Math.max(7, Math.floor(rings * 0.65)), 0.45, 2.2);

      for (let v = 0; v < 6; v++) {
        const yBase = height * (0.18 + v * 0.14);
        ctx.beginPath();
        for (let x = 0; x <= width + step; x += step) {
          const y = yBase + Math.sin((x / width) * Math.PI * 2.2 + time * 0.25 + v * 0.9) * 18;
          if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.045)' : 'rgba(20, 20, 19, 0.05)';
        ctx.lineWidth = 0.7;
        ctx.stroke();
      }
      drawRipples(dark);
    };

    const drawAurora = (dark: boolean, mx: number, my: number) => {
      const orbs = [
        { x: width * (0.68 + Math.sin(time * 0.26) * 0.08) + (mx - width * 0.5) * 0.08, y: height * (0.28 + Math.cos(time * 0.21) * 0.07) + (my - height * 0.5) * 0.06, r: Math.max(width, height) * 0.44, c1: dark ? 'rgba(140, 124, 255, 0.30)' : 'rgba(98, 70, 234, 0.20)' },
        { x: width * (0.22 + Math.cos(time * 0.19) * 0.07), y: height * (0.24 + Math.sin(time * 0.24) * 0.08), r: Math.max(width, height) * 0.36, c1: dark ? 'rgba(84, 130, 255, 0.18)' : 'rgba(96, 125, 245, 0.13)' },
        { x: width * (0.52 + Math.sin(time * 0.16 + 1.8) * 0.12), y: height * (0.78 + Math.cos(time * 0.18 + 1.1) * 0.06), r: Math.max(width, height) * 0.38, c1: dark ? 'rgba(196, 148, 255, 0.16)' : 'rgba(169, 130, 245, 0.14)' },
        { x: width * (0.86 + Math.cos(time * 0.22 + 3.0) * 0.05), y: height * (0.68 + Math.sin(time * 0.17 + 2.4) * 0.06), r: Math.max(width, height) * 0.28, c1: dark ? 'rgba(72, 200, 198, 0.12)' : 'rgba(64, 175, 175, 0.09)' },
      ];
      for (const orb of orbs) {
        const g = ctx.createRadialGradient(orb.x, orb.y, 0, orb.x, orb.y, orb.r);
        g.addColorStop(0, orb.c1);
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }
      for (let i = 0; i < 2; i++) {
        ctx.beginPath();
        const yOff = height * (0.34 + i * 0.24);
        ctx.moveTo(0, yOff + Math.sin(time * 0.25 + i) * 32);
        ctx.bezierCurveTo(width * 0.32, yOff - 85 + Math.cos(time * 0.2 + i) * 28, width * 0.68, yOff + 95 + Math.sin(time * 0.22 + i) * 28, width, yOff - 16 + Math.cos(time * 0.24 + i) * 26);
        const lg = ctx.createLinearGradient(0, 0, width, 0);
        lg.addColorStop(0, 'rgba(169, 157, 255, 0)');
        lg.addColorStop(0.5, dark ? 'rgba(220, 212, 255, 0.22)' : 'rgba(98, 70, 234, 0.18)');
        lg.addColorStop(1, 'rgba(169, 157, 255, 0)');
        ctx.strokeStyle = lg;
        ctx.lineWidth = i === 0 ? 1.1 : 0.75;
        ctx.stroke();
      }
      drawRipples(dark);
    };

    const drawPrisma = (dark: boolean) => {
      const pxShift = (mouse.cx - 0.5) * 40;
      const pyShift = (mouse.cy - 0.5) * 24;
      [
        { x: 0.24, w: 0.16, a: dark ? 0.085 : 0.055, speed: 0.18 },
        { x: 0.52, w: 0.24, a: dark ? 0.12 : 0.08, speed: 0.13 },
        { x: 0.78, w: 0.14, a: dark ? 0.095 : 0.06, speed: 0.21 },
      ].forEach((b, idx) => {
        const topX = width * b.x + Math.sin(time * b.speed + idx * 1.6) * width * 0.035 + pxShift * 0.5;
        const bw = width * b.w;
        const slant = height * 0.55;
        const g = ctx.createLinearGradient(topX, 0, topX - slant * 0.6, height);
        g.addColorStop(0, dark ? `rgba(181, 167, 255, ${b.a * 1.25})` : `rgba(98, 70, 234, ${b.a})`);
        g.addColorStop(0.55, dark ? `rgba(140, 124, 255, ${b.a * 0.45})` : `rgba(120, 95, 247, ${b.a * 0.35})`);
        g.addColorStop(1, 'rgba(140, 124, 255, 0)');
        ctx.beginPath();
        ctx.moveTo(topX, -20); ctx.lineTo(topX + bw, -20); ctx.lineTo(topX + bw - slant, height + 20); ctx.lineTo(topX - slant * 0.88, height + 20);
        ctx.closePath();
        ctx.fillStyle = g;
        ctx.fill();
      });

      [
        { cx: 0.72, cy: 0.42, w: 290, h: 190, rot: -0.22, depth: 0.8 },
        { cx: 0.65, cy: 0.50, w: 220, h: 145, rot: 0.14, depth: 1.3 },
        { cx: 0.22, cy: 0.68, w: 180, h: 120, rot: -0.18, depth: 0.6 },
      ].forEach((p, idx) => {
        ctx.save();
        ctx.translate(width * p.cx + pxShift * p.depth + Math.sin(time * 0.22 + idx) * 8, height * p.cy + pyShift * p.depth + Math.cos(time * 0.2 + idx) * 8);
        ctx.rotate(p.rot + Math.sin(time * 0.12 + idx) * 0.025);
        ctx.fillStyle = dark ? 'rgba(140, 124, 255, 0.045)' : 'rgba(98, 70, 234, 0.045)';
        ctx.fillRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.strokeStyle = dark ? 'rgba(220, 212, 255, 0.22)' : 'rgba(98, 70, 234, 0.22)';
        ctx.lineWidth = 0.9;
        ctx.strokeRect(-p.w / 2, -p.h / 2, p.w, p.h);
        ctx.restore();
      });
      drawRipples(dark);
    };

    const drawHorizonGrid = (dark: boolean) => {
      const horizonY = height * 0.56 + (mouse.cy - 0.5) * 18;
      const vanishX = width * 0.5 + (mouse.cx - 0.5) * 90;
      const glow = ctx.createRadialGradient(vanishX, horizonY, 0, vanishX, horizonY, width * 0.52);
      glow.addColorStop(0, dark ? 'rgba(169, 157, 255, 0.28)' : 'rgba(98, 70, 234, 0.18)');
      glow.addColorStop(1, 'rgba(0, 0, 0, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, width, height);

      const hg = ctx.createLinearGradient(0, horizonY, width, horizonY);
      hg.addColorStop(0, 'rgba(140, 124, 255, 0)');
      hg.addColorStop(0.5, dark ? 'rgba(196, 184, 255, 0.55)' : 'rgba(98, 70, 234, 0.42)');
      hg.addColorStop(1, 'rgba(140, 124, 255, 0)');
      ctx.beginPath(); ctx.moveTo(0, horizonY); ctx.lineTo(width, horizonY);
      ctx.strokeStyle = hg; ctx.lineWidth = 1.25; ctx.stroke();

      for (let i = -18; i <= 18; i++) {
        const bottomX = vanishX + i * (width / 11);
        const alpha = Math.max(0.03, (1 - Math.abs(i) / 19) * (dark ? 0.22 : 0.18));
        ctx.beginPath(); ctx.moveTo(vanishX, horizonY); ctx.lineTo(bottomX, height + 20);
        ctx.strokeStyle = dark ? `rgba(181, 167, 255, ${alpha.toFixed(3)})` : `rgba(98, 70, 234, ${alpha.toFixed(3)})`;
        ctx.lineWidth = i === 0 ? 1.1 : 0.75; ctx.stroke();
      }
      const offset = (time * 0.26) % 1;
      for (let r = 0; r < 14; r++) {
        const depth = Math.pow((r + offset) / 14, 2.35);
        const y = horizonY + depth * (height - horizonY + 12);
        const alpha = Math.min(dark ? 0.34 : 0.26, depth * 0.42);
        ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(width, y);
        ctx.strokeStyle = dark ? `rgba(220, 212, 255, ${alpha.toFixed(3)})` : `rgba(98, 70, 234, ${alpha.toFixed(3)})`;
        ctx.lineWidth = 0.65 + depth * 0.6; ctx.stroke();
      }
      drawRipples(dark);
    };

    const drawConstelacion = (dark: boolean, mx: number, my: number) => {
      const linkDist = isCompactViewport() ? 115 : 155;
      const positions = nodes.map((n) => {
        let px = ((((n.bx + n.vx * time) % 1) + 1) % 1) * width;
        let py = ((((n.by + n.vy * time) % 1) + 1) % 1) * height;
        const dx = mx - px; const dy = my - py; const d = Math.hypot(dx, dy);
        if (d < 220 && mouse.active > 0.05) {
          const pull = (1 - d / 220) * 18 * mouse.active;
          px += (dx / (d || 1)) * pull;
          py += (dy / (d || 1)) * pull;
        }
        return { px, py, r: n.r, phase: n.phase, dCursor: d };
      });
      for (let i = 0; i < positions.length; i++) {
        const a = positions[i];
        for (let j = i + 1; j < positions.length; j++) {
          const b = positions[j];
          const d = Math.hypot(a.px - b.px, a.py - b.py);
          if (d < linkDist) {
            const nearCursor = Math.min(a.dCursor, b.dCursor) < 210 && mouse.active > 0.04;
            const alpha = (1 - d / linkDist) * (nearCursor ? 0.42 : dark ? 0.16 : 0.14);
            ctx.beginPath(); ctx.moveTo(a.px, a.py); ctx.lineTo(b.px, b.py);
            ctx.strokeStyle = dark ? `rgba(181, 167, 255, ${alpha.toFixed(3)})` : `rgba(98, 70, 234, ${alpha.toFixed(3)})`;
            ctx.lineWidth = nearCursor ? 0.95 : 0.65; ctx.stroke();
          }
        }
      }
      for (const p of positions) {
        const pulse = 0.72 + Math.sin(time * 1.4 + p.phase) * 0.28;
        const boost = p.dCursor < 200 && mouse.active > 0.04 ? (1 - p.dCursor / 200) * 0.55 * mouse.active : 0;
        ctx.beginPath(); ctx.arc(p.px, p.py, p.r + boost * 1.4, 0, Math.PI * 2);
        ctx.fillStyle = dark ? `rgba(228, 222, 255, ${(0.36 * pulse + boost).toFixed(3)})` : `rgba(98, 70, 234, ${(0.34 * pulse + boost).toFixed(3)})`;
        ctx.fill();
      }
      drawRipples(dark);
    };

    /* BASE: Cintas de Seda original */
    const strandCount = isCompactViewport() ? 12 : 18;
    const drawSeda = (dark: boolean, mx: number, my: number, speedBoost: number) => {
      const arcCenterX = width * 0.56;
      const arcCenterY = height * 1.38;
      const arcRadius = Math.max(width, height) * 0.92;
      ctx.beginPath();
      ctx.arc(arcCenterX, arcCenterY, arcRadius, Math.PI * 1.14, Math.PI * 1.86);
      const horizonGrad = ctx.createLinearGradient(width * 0.08, 0, width * 0.96, 0);
      horizonGrad.addColorStop(0, 'rgba(140, 124, 255, 0)');
      horizonGrad.addColorStop(0.5, dark ? 'rgba(169, 157, 255, 0.28)' : 'rgba(98, 70, 234, 0.22)');
      horizonGrad.addColorStop(1, 'rgba(140, 124, 255, 0)');
      ctx.strokeStyle = horizonGrad;
      ctx.lineWidth = 1.25;
      ctx.stroke();

      const step = width > 960 ? 24 : 18;
      const computeY = (x: number, i: number) => {
        const ratio = i / (strandCount - 1);
        const baseY = height * (0.21 + ratio * 0.6) + (x / width - 0.5) * -height * 0.15;
        const wave1 = Math.sin((x / width) * 3.7 + time * (0.48 + ratio * 0.18) + i * 0.4) * (19 + ratio * 23);
        const wave2 = Math.cos((x / width) * 1.9 - time * 0.34 + i * 0.25) * 16;
        const dx = x - mx; const dy = baseY - my; const dist = Math.hypot(dx, dy);
        let warp = 0;
        if (dist < 340) warp = (dy >= 0 ? 1 : -1) * Math.pow(1 - dist / 340, 2.1) * (36 + 38 * mouse.active + 22 * speedBoost);
        return baseY + wave1 + wave2 + warp;
      };

      for (let i = 0; i < strandCount; i++) {
        const isHeroViolet = i === 5 || i === 8 || i === 12;
        const isSoftLavender = i % 3 === 1;
        const points: Array<{ x: number; y: number }> = [];
        for (let x = -step; x <= width + step; x += step) points.push({ x, y: computeY(x, i) });
        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let p = 1; p < points.length - 1; p++) {
          ctx.quadraticCurveTo(points[p].x, points[p].y, (points[p].x + points[p + 1].x) * 0.5, (points[p].y + points[p + 1].y) * 0.5);
        }
        ctx.lineTo(points[points.length - 1].x, points[points.length - 1].y);
        const alphaBase = dark ? (isHeroViolet ? 0.45 : isSoftLavender ? 0.2 : 0.09) : (isHeroViolet ? 0.4 : isSoftLavender ? 0.18 : 0.085);
        ctx.strokeStyle = isHeroViolet
          ? dark ? `rgba(140, 124, 255, ${alphaBase})` : `rgba(98, 70, 234, ${alphaBase})`
          : isSoftLavender
            ? dark ? `rgba(181, 167, 255, ${alphaBase})` : `rgba(120, 95, 247, ${alphaBase})`
            : dark ? `rgba(244, 245, 247, ${alphaBase})` : `rgba(17, 19, 24, ${alphaBase})`;
        ctx.lineWidth = isHeroViolet ? 1.85 : isSoftLavender ? 1.05 : 0.75;
        ctx.stroke();
      }
      drawRipples(dark);
    };

    const drawFrame = () => {
      const dark = isDarkRef.current;
      const activeMode = modeRef.current;
      ctx.clearRect(0, 0, width, height);

      mouse.cx += (mouse.tx - mouse.cx) * 0.065;
      mouse.cy += (mouse.ty - mouse.cy) * 0.065;
      mouse.vx *= 0.91;
      mouse.vy *= 0.91;
      mouse.active += (mouse.targetActive - mouse.active) * 0.06;

      for (let r = ripples.length - 1; r >= 0; r--) {
        if (time - ripples[r].startTime > 2.4) ripples.splice(r, 1);
      }

      const mx = mouse.cx * width;
      const my = mouse.cy * height;
      const speedBoost = Math.min(1, Math.hypot(mouse.vx, mouse.vy) * 20);

      switch (activeMode) {
        case 'sig-edicion-maestra': drawSigMaster(dark, mx, my); break;
        case 'sig-cielo-paralaje': drawSigSkyDual(dark, mx, my); break;
        case 'sig-triple-paralaje': drawSigTripleParallax(dark, mx, my); break;
        case 'sig-cielo-profundo': drawSigDeepSky(dark, mx, my); break;
        case 'sig-paralaje-aurora-seda': drawSigEdgeSparks(dark, mx, my); break;
        case 'sig-marco-constelacion': drawSigMistFrame(dark, mx, my); break;
        case 'sig-cielo-circuito': drawSigAstralPulse(dark, mx, my); break;
        case 'sig-dual-cristal': drawSigDualCrystal(dark, mx, my); break;
        case 'hex-aurora-pulso': drawHexAuroraPulse(dark, mx, my); break;
        case 'hex-macro-circuito': drawHexMacroCircuit(dark, mx, my); break;
        case 'hex-bio-malla': drawHexBioMesh(dark, mx, my); break;
        case 'hex-espectral-cristal': drawHexSpectralCrystal(dark, mx, my); break;
        case 'hex-baldosas-luz': drawHexZenithTiles(dark, mx, my); break;
        case 'hex-resonancia-viva': drawHexInterferenceLive(dark, mx, my); break;
        case 'hex-gravitacional-nano': drawHexGravitationalDual(dark, mx, my); break;
        case 'hex-constelacion-oro': drawHexSkyFrame(dark, mx, my); break;
        case 'hex-pulso-ondas': drawHexPulseWaves(dark, mx, my); break;
        case 'hex-circuito': drawHexCircuit(dark, mx, my); break;
        case 'hex-niebla': drawHexMist(dark, mx, my); break;
        case 'hex-profundidad': drawHexRelief(dark, mx, my); break;
        case 'hex-macro': drawHexMacro(dark, mx, my); break;
        case 'hex-nano': drawHexNano(dark, mx, my); break;
        case 'hex-escala-dinamica': drawHexScaleWave(dark, mx, my); break;
        case 'hex-isometrico': drawHexFaceted(dark, mx, my); break;
        case 'hex-dual-capas': drawHexDualParallax(dark, mx, my); break;
        case 'hex-lente-constelacion': drawHexLens(dark, mx, my); break;
        case 'lente-gravitacional': drawGravitationalLens(dark, mx, my); break;
        case 'interferencia-acustica': drawWaveInterference(dark, mx, my); break;
        case 'trazo-caligrafico': drawBioFlow(dark, mx, my); break;
        case 'reloj-pendulo': drawLissajous(dark, mx, my); break;
        case 'vidrio-espectral': drawFresnelLens(dark, mx, my); break;
        case 'espejo-liquido': drawLiquidInk(dark, mx, my); break;
        case 'borde-halo': drawEdgeGlow(dark, mx, my); break;
        case 'cruces-suizas': drawSwissCrosses(dark, mx, my); break;
        case 'estela-flujo': drawWindTunnel(dark, mx, my); break;
        case 'ventanas-paralaje': drawWindowBlinds(dark, mx); break;
        case 'caustica-luz': drawCaustics(dark, mx, my); break;
        case 'estratos-roca': drawSlateStrata(dark, mx, my); break;
        case 'anillos-madera': drawOrganicGrain(dark, mx, my); break;
        case 'cielo-altura': drawHighAltitudeSky(dark, mx, my); break;
        case 'halftone-onda': drawHalftoneWave(dark, mx, my); break;
        case 'luz-cenital': drawSpotlightZenith(dark, mx, my); break;
        case 'malla-cromatica': drawChromaticMesh(dark, mx, my); break;
        case 'ondas-agua': drawStillWater(dark, mx, my); break;
        case 'cortina-vertical': drawVerticalCurtain(dark, mx); break;
        case 'trama-isometrica': drawIsometricLattice(dark, mx, my); break;
        case 'espectro-horizontal': drawHorizontalSpectrum(dark, mx, my); break;
        case 'trazos-limpios': drawMinimalSilk(dark, mx, my); break;
        case 'niebla-andina': drawNieblaAndina(dark, mx, my); break;
        case 'papel-arquitectonico': drawBlueprint(dark, mx, my); break;
        case 'marmol-grano': drawMineralConcrete(dark, mx, my); break;
        case 'interferencia-moire': drawMoire(dark); break;
        case 'bokeh-polvo': drawBokehDust(dark, mx, my); break;
        case 'malla-hex': drawMicroHex(dark, mx, my); break;
        case 'monolito-eclipse': drawEclipse(dark, mx, my); break;
        case 'campo-magnetico': drawMagneticField(dark, mx, my); break;
        case 'dunas-glass': drawFlutedGlass(dark, mx, my); break;
        case 'radar-sonar': drawOrbitalDial(dark, mx, my); break;
        case 'malla-onda': drawDotWave(dark, mx, my); break;
        case 'shader-liquido': drawMercurySilk(dark, mx, my); break;
        case 'pulso-fibra': drawOpticalFibers(dark, mx); break;
        case 'topografia': drawTopografia(dark, mx, my); break;
        case 'aurora': drawAurora(dark, mx, my); break;
        case 'prisma': drawPrisma(dark); break;
        case 'grid-perspectiva': drawHorizonGrid(dark); break;
        case 'constelacion': drawConstelacion(dark, mx, my); break;
        case 'seda': drawSeda(dark, mx, my, speedBoost); break;
        case 'limpio': break;
      }
    };

    drawFrameRef.current = drawFrame;

    let onScreen = true;
    const startLoop = () => {
      if (prefersReduced || rafId) return;
      const loop = () => {
        time += 0.015;
        drawFrame();
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    };
    const stopLoop = () => {
      if (!rafId) return;
      cancelAnimationFrame(rafId);
      rafId = 0;
    };
    const syncLoop = () => {
      if (onScreen && !document.hidden) startLoop();
      else stopLoop();
    };
    const onVisibilityChange = () => syncLoop();
    document.addEventListener('visibilitychange', onVisibilityChange);

    let io: IntersectionObserver | null = null;
    if ('IntersectionObserver' in window) {
      io = new IntersectionObserver(
        (entries) => {
          onScreen = entries[0]?.isIntersecting ?? true;
          syncLoop();
        },
        { threshold: 0.01 }
      );
      io.observe(canvas);
    }

    if (prefersReduced) drawFrame();
    else startLoop();

    return () => {
      drawFrameRef.current = null;
      stopLoop();
      io?.disconnect();
      document.removeEventListener('visibilitychange', onVisibilityChange);
      ro.disconnect();
      target?.removeEventListener('pointermove', onPointerMove);
      target?.removeEventListener('pointerdown', onPointerDown);
      target?.removeEventListener('pointerleave', onPointerLeave);
    };
  }, [prefersReduced, containerRef]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
      style={{
        maskImage: 'linear-gradient(to bottom, black 78%, rgba(0, 0, 0, 0.5) 94%, transparent 100%)',
        WebkitMaskImage: 'linear-gradient(to bottom, black 78%, rgba(0, 0, 0, 0.5) 94%, transparent 100%)',
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
