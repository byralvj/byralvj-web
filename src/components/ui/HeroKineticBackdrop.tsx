import { useReducedMotion } from 'motion/react';
import React, { useEffect, useRef } from 'react';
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

/**
 * Escenario lumínico arquitectónico del Hero (60fps):
 * - Cintas volumétricas de seda paramétrica, doble onda resonante violeta y haz diagonal lento.
 * - Brújula orbital alrededor del cursor orientada dinámicamente al vector de movimiento.
 * - Filamentos efímeros de resonancia entre partículas cercanas y doble onda expansiva al hacer clic.
 */
export function HeroKineticBackdrop({ containerRef }: HeroKineticBackdropProps) {
  const prefersReduced = useReducedMotion();
  const { isDark } = useTheme();
  const isDarkRef = useRef(isDark);
  const drawFrameRef = useRef<(() => void) | null>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    isDarkRef.current = isDark;
    if (prefersReduced) {
      drawFrameRef.current?.();
    }
  }, [isDark, prefersReduced]);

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
      ty: 0.42,
      cx: 0.68,
      cy: 0.42,
      vx: 0,
      vy: 0,
      angle: 0,
      active: 0,
      targetActive: 0,
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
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
      mouse.ty = 0.42;
    };

    target?.addEventListener('pointermove', onPointerMove, { passive: true });
    target?.addEventListener('pointerdown', onPointerDown, { passive: true });
    target?.addEventListener('pointerleave', onPointerLeave, { passive: true });

    const strandCount = 18;

    const drawFrame = () => {
      const dark = isDarkRef.current;
      ctx.clearRect(0, 0, width, height);

      mouse.cx += (mouse.tx - mouse.cx) * 0.065;
      mouse.cy += (mouse.ty - mouse.cy) * 0.065;
      mouse.vx *= 0.91;
      mouse.vy *= 0.91;
      mouse.active += (mouse.targetActive - mouse.active) * 0.06;

      for (let r = ripples.length - 1; r >= 0; r--) {
        if (time - ripples[r].startTime > 2.4) {
          ripples.splice(r, 1);
        }
      }

      const mx = mouse.cx * width;
      const my = mouse.cy * height;
      const speedBoost = Math.min(1, Math.hypot(mouse.vx, mouse.vy) * 20);

      // Barrido luminoso diagonal muy sutil recorriendo todo el fondo
      const sweepPos = ((time * 0.045) % 1.6) - 0.3;
      const sweepGrad = ctx.createLinearGradient(
        width * (sweepPos - 0.18),
        0,
        width * (sweepPos + 0.18),
        height
      );
      sweepGrad.addColorStop(0, 'rgba(140, 124, 255, 0)');
      sweepGrad.addColorStop(0.5, dark ? 'rgba(169, 157, 255, 0.035)' : 'rgba(98, 70, 234, 0.025)');
      sweepGrad.addColorStop(1, 'rgba(140, 124, 255, 0)');
      ctx.fillStyle = sweepGrad;
      ctx.fillRect(0, 0, width, height);

      // Arco arquitectónico del horizonte + marcas radiales lentas
      ctx.save();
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

      const phaseShift = (time * 0.014) % 0.085;
      for (let a = Math.PI * 1.24 + phaseShift; a <= Math.PI * 1.76; a += 0.085) {
        const cos = Math.cos(a);
        const sin = Math.sin(a);
        ctx.beginPath();
        ctx.moveTo(arcCenterX + cos * (arcRadius - 5), arcCenterY + sin * (arcRadius - 5));
        ctx.lineTo(arcCenterX + cos * (arcRadius + 5), arcCenterY + sin * (arcRadius + 5));
        ctx.strokeStyle = dark ? 'rgba(244, 245, 247, 0.14)' : 'rgba(17, 19, 24, 0.11)';
        ctx.lineWidth = 0.85;
        ctx.stroke();
      }
      ctx.restore();

      const step = width > 960 ? 24 : 18;

      const computeY = (x: number, i: number) => {
        const ratio = i / (strandCount - 1);
        const diagonalLift = (x / width - 0.5) * -height * 0.15;
        const baseY = height * (0.21 + ratio * 0.6) + diagonalLift;
        const wave1 = Math.sin((x / width) * 3.7 + time * (0.48 + ratio * 0.18) + i * 0.4) * (19 + ratio * 23);
        const wave2 = Math.cos((x / width) * 1.9 - time * 0.34 + i * 0.25) * 16;

        const dx = x - mx;
        const dy = baseY - my;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const radius = 340;
        let warp = 0;
        if (dist < radius) {
          const falloff = Math.pow(1 - dist / radius, 2.1);
          warp = (dy >= 0 ? 1 : -1) * falloff * (36 + 38 * mouse.active + 22 * speedBoost);
        }

        let rippleOffset = 0;
        for (let r = 0; r < ripples.length; r++) {
          const rip = ripples[r];
          const age = time - rip.startTime;
          const waveFront = age * 470;
          const d = Math.hypot(x - rip.x, baseY - rip.y);
          const band = Math.abs(d - waveFront);
          if (band < 110) {
            const env = (1 - band / 110) * Math.max(0, 1 - age / 2.4);
            rippleOffset += Math.sin((d - waveFront) * 0.085) * env * 26;
          }
        }

        return baseY + wave1 + wave2 + warp + rippleOffset;
      };

      // Velo de seda translúcido entre las hebras 4 y 11
      ctx.save();
      ctx.beginPath();
      for (let x = -step; x <= width + step; x += step) {
        const y = computeY(x, 4);
        if (x === -step) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      for (let x = width + step; x >= -step; x -= step) {
        const y = computeY(x, 11);
        ctx.lineTo(x, y);
      }
      ctx.closePath();
      const veilGrad = ctx.createLinearGradient(0, height * 0.22, width, height * 0.8);
      if (dark) {
        veilGrad.addColorStop(0, 'rgba(91, 70, 232, 0.015)');
        veilGrad.addColorStop(0.5, 'rgba(140, 124, 255, 0.072)');
        veilGrad.addColorStop(1, 'rgba(169, 157, 255, 0.015)');
      } else {
        veilGrad.addColorStop(0, 'rgba(98, 70, 234, 0.012)');
        veilGrad.addColorStop(0.5, 'rgba(98, 70, 234, 0.054)');
        veilGrad.addColorStop(1, 'rgba(120, 95, 247, 0.012)');
      }
      ctx.fillStyle = veilGrad;
      ctx.fill();
      ctx.restore();

      const crestNodes: Array<{ x: number; y: number; dist: number }> = [];

      for (let i = 0; i < strandCount; i++) {
        const isHeroViolet = i === 5 || i === 8 || i === 12;
        const isSoftLavender = i % 3 === 1;

        const points: Array<{ x: number; y: number }> = [];
        for (let x = -step; x <= width + step; x += step) {
          const py = computeY(x, i);
          points.push({ x, y: py });
          if (isHeroViolet && x > width * 0.06 && x < width * 0.95 && Math.abs((x / step) % 5) < 0.5) {
            const dist = Math.hypot(x - mx, py - my);
            crestNodes.push({ x, y: py, dist });
          }
        }

        ctx.beginPath();
        ctx.moveTo(points[0].x, points[0].y);
        for (let p = 1; p < points.length - 1; p++) {
          const xc = (points[p].x + points[p + 1].x) * 0.5;
          const yc = (points[p].y + points[p + 1].y) * 0.5;
          ctx.quadraticCurveTo(points[p].x, points[p].y, xc, yc);
        }
        const last = points[points.length - 1];
        ctx.lineTo(last.x, last.y);

        const alphaBase = dark
          ? isHeroViolet
            ? 0.45
            : isSoftLavender
              ? 0.2
              : 0.09
          : isHeroViolet
            ? 0.4
            : isSoftLavender
              ? 0.18
              : 0.085;

        const strokeGrad = ctx.createLinearGradient(0, 0, width, 0);
        const focusStop = Math.max(0.12, Math.min(0.88, mouse.cx));

        if (isHeroViolet) {
          strokeGrad.addColorStop(0, dark ? 'rgba(140, 124, 255, 0)' : 'rgba(98, 70, 234, 0)');
          strokeGrad.addColorStop(0.2, dark ? `rgba(140, 124, 255, ${alphaBase})` : `rgba(98, 70, 234, ${alphaBase})`);
          strokeGrad.addColorStop(
            focusStop,
            dark
              ? `rgba(232, 226, 255, ${alphaBase + 0.34 * mouse.active})`
              : `rgba(120, 95, 247, ${alphaBase + 0.28 * mouse.active})`
          );
          strokeGrad.addColorStop(0.84, dark ? `rgba(91, 70, 232, ${alphaBase * 0.85})` : `rgba(71, 47, 196, ${alphaBase * 0.85})`);
          strokeGrad.addColorStop(1, dark ? 'rgba(140, 124, 255, 0)' : 'rgba(98, 70, 234, 0)');
        } else if (isSoftLavender) {
          strokeGrad.addColorStop(0, 'rgba(169, 157, 255, 0)');
          strokeGrad.addColorStop(
            focusStop,
            dark
              ? `rgba(181, 167, 255, ${alphaBase + 0.11 * mouse.active})`
              : `rgba(120, 95, 247, ${alphaBase + 0.08 * mouse.active})`
          );
          strokeGrad.addColorStop(1, 'rgba(169, 157, 255, 0)');
        } else {
          strokeGrad.addColorStop(0, dark ? 'rgba(244, 245, 247, 0)' : 'rgba(17, 19, 24, 0)');
          strokeGrad.addColorStop(0.5, dark ? `rgba(244, 245, 247, ${alphaBase})` : `rgba(17, 19, 24, ${alphaBase})`);
          strokeGrad.addColorStop(1, dark ? 'rgba(244, 245, 247, 0)' : 'rgba(17, 19, 24, 0)');
        }

        ctx.strokeStyle = strokeGrad;
        ctx.lineWidth = isHeroViolet ? 1.85 : isSoftLavender ? 1.05 : 0.75;
        ctx.stroke();

        if (i === 8) {
          ctx.strokeStyle = dark ? 'rgba(169, 157, 255, 0.14)' : 'rgba(98, 70, 234, 0.1)';
          ctx.lineWidth = 5.5;
          ctx.stroke();
        }
      }

      // Brújula orbital direccional que acompaña al cursor sobre el fondo del Hero
      if (mouse.active > 0.03) {
        ctx.save();
        ctx.translate(mx, my);
        ctx.rotate(time * 0.24 + mouse.angle * 0.35);
        const ringR = 48 + speedBoost * 18;
        ctx.beginPath();
        ctx.arc(0, 0, ringR, 0, Math.PI * 2);
        ctx.setLineDash([4, 7]);
        ctx.strokeStyle = dark
          ? `rgba(181, 167, 255, ${(mouse.active * 0.28).toFixed(3)})`
          : `rgba(98, 70, 234, ${(mouse.active * 0.24).toFixed(3)})`;
        ctx.lineWidth = 0.9;
        ctx.stroke();

        // Dos muescas cardinales de enfoque
        ctx.setLineDash([]);
        for (let k = 0; k < 2; k++) {
          const a = k * Math.PI;
          ctx.beginPath();
          ctx.moveTo(Math.cos(a) * (ringR - 4), Math.sin(a) * (ringR - 4));
          ctx.lineTo(Math.cos(a) * (ringR + 6), Math.sin(a) * (ringR + 6));
          ctx.strokeStyle = dark
            ? `rgba(218, 210, 255, ${(mouse.active * 0.5).toFixed(3)})`
            : `rgba(98, 70, 234, ${(mouse.active * 0.42).toFixed(3)})`;
          ctx.lineWidth = 1.1;
          ctx.stroke();
        }
        ctx.restore();
      }

      // Nodos calibrados, filamentos magnéticos y resonancia entre crestas próximas al puntero
      for (let n = 0; n < crestNodes.length; n++) {
        const node = crestNodes[n];
        const prox = node.dist < 225 && mouse.active > 0.04 ? (1 - node.dist / 225) * mouse.active : 0;

        if (prox > 0.05) {
          ctx.beginPath();
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(mx, my);
          ctx.strokeStyle = dark
            ? `rgba(181, 167, 255, ${(prox * 0.28).toFixed(3)})`
            : `rgba(98, 70, 234, ${(prox * 0.22).toFixed(3)})`;
          ctx.lineWidth = 0.75;
          ctx.stroke();

          if (n + 1 < crestNodes.length) {
            const next = crestNodes[n + 1];
            if (Math.hypot(next.x - node.x, next.y - node.y) < 165) {
              ctx.beginPath();
              ctx.moveTo(node.x, node.y);
              ctx.lineTo(next.x, next.y);
              ctx.strokeStyle = dark
                ? `rgba(220, 212, 255, ${(prox * 0.22).toFixed(3)})`
                : `rgba(98, 70, 234, ${(prox * 0.18).toFixed(3)})`;
              ctx.lineWidth = 0.6;
              ctx.stroke();
            }
          }
        }

        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.35 + prox * 1.65, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(228, 222, 255, ${(0.24 + prox * 0.72).toFixed(3)})`
          : `rgba(98, 70, 234, ${(0.24 + prox * 0.64).toFixed(3)})`;
        ctx.fill();
      }

      // Partículas luminosas flotando a lo largo de la escena (sin cuadrícula)
      for (let s = 0; s < 24; s++) {
        const px = ((s * 0.161 + time * (0.008 + (s % 4) * 0.0035)) % 1.08 - 0.04) * width;
        const py = height * (0.14 + ((s * 0.31) % 0.72)) + Math.sin(time * 0.68 + s) * 16;
        const dist = Math.hypot(px - mx, py - my);
        const boost = dist < 230 && mouse.active > 0.05 ? (1 - dist / 230) * 0.52 * mouse.active : 0;
        const dotAlpha = (dark ? 0.18 : 0.15) + boost;
        ctx.beginPath();
        ctx.arc(px, py, (s % 2 === 0 ? 1.2 : 0.85) + boost * 1.25, 0, Math.PI * 2);
        ctx.fillStyle = dark
          ? `rgba(220, 212, 255, ${dotAlpha.toFixed(3)})`
          : `rgba(98, 70, 234, ${dotAlpha.toFixed(3)})`;
        ctx.fill();
      }

      // Doble onda de choque al hacer clic
      for (let r = 0; r < ripples.length; r++) {
        const rip = ripples[r];
        const age = time - rip.startTime;
        const radius = age * 470;
        const alpha = Math.max(0, 1 - age / 2.4) * 0.48;
        if (alpha > 0.01) {
          ctx.beginPath();
          ctx.arc(rip.x, rip.y, radius, 0, Math.PI * 2);
          ctx.strokeStyle = dark
            ? `rgba(181, 167, 255, ${alpha.toFixed(3)})`
            : `rgba(98, 70, 234, ${alpha.toFixed(3)})`;
          ctx.lineWidth = 1.25;
          ctx.stroke();

          if (radius > 34) {
            ctx.beginPath();
            ctx.arc(rip.x, rip.y, radius - 26, 0, Math.PI * 2);
            ctx.strokeStyle = dark
              ? `rgba(244, 245, 247, ${(alpha * 0.42).toFixed(3)})`
              : `rgba(71, 47, 196, ${(alpha * 0.35).toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }
      }
    };

    drawFrameRef.current = drawFrame;

    if (prefersReduced) {
      drawFrame();
    } else {
      const loop = () => {
        time += 0.015;
        drawFrame();
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);
    }

    return () => {
      drawFrameRef.current = null;
      cancelAnimationFrame(rafId);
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
