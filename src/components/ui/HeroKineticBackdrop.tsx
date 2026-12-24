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
 * Fondo del Hero — Signature · Edición Maestra (armonía 3:1, 60fps):
 * - Proporción cristalográfica exacta 3:1 entre el panal macro (estructura) y el fino (textura),
 *   de modo que sus centros y ejes coinciden con precisión geométrica.
 * - Respuesta diferenciada al cursor: el panal fino recibe un halo suave; la celda macro exacta
 *   se define con aristas nítidas, anillo interior y sus 6 vértices iluminados.
 * - Ola de clic en dos tiempos claramente separables: onda rápida y sutil en el panal fino,
 *   seguida por una onda estructural más lenta (retardo 0.18s) sobre las aristas y vértices macro.
 * - Pulso autónomo sereno en la red macro + brillos asimétricos lejos del menú superior.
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
      ty: 0.48,
      cx: 0.68,
      cy: 0.48,
      active: 0,
      targetActive: 0,
    };

    const isCompactViewport = () => window.matchMedia('(max-width: 767px)').matches;

    const traceHexPath = (cx: number, cy: number, rad: number) => {
      for (let k = 0; k < 6; k++) {
        const a = (Math.PI / 3) * k;
        const vx = cx + Math.cos(a) * rad;
        const vy = cy + Math.sin(a) * rad;
        if (k === 0) ctx.moveTo(vx, vy);
        else ctx.lineTo(vx, vy);
      }
      ctx.closePath();
    };

    const forEachHex = (
      r: number,
      ox: number,
      oy: number,
      cb: (cx: number, cy: number, c: number, row: number) => void
    ) => {
      const dxStep = r * 1.5;
      const dyStep = r * Math.sqrt(3);
      const cStart = Math.floor((-r - ox) / dxStep) - 1;
      const cEnd = Math.ceil((width + r - ox) / dxStep) + 1;
      const rStart = Math.floor((-r - oy) / dyStep) - 1;
      const rEnd = Math.ceil((height + r - oy) / dyStep) + 1;
      for (let c = cStart; c <= cEnd; c++) {
        const cx = ox + c * dxStep;
        const yShift = Math.abs(c) % 2 === 1 ? dyStep * 0.5 : 0;
        for (let row = rStart; row <= rEnd; row++) {
          cb(cx, oy + row * dyStep + yShift, c, row);
        }
      }
    };

    const drawOpticalCross = (x: number, y: number, arm: number, color: string) => {
      ctx.strokeStyle = color;
      ctx.lineWidth = 0.75;
      ctx.beginPath();
      ctx.moveTo(x - arm, y);
      ctx.lineTo(x + arm, y);
      ctx.moveTo(x, y - arm);
      ctx.lineTo(x, y + arm);
      ctx.stroke();
    };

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
      if (rect.width > 0 && rect.height > 0) {
        mouse.tx = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        mouse.ty = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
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
      if (ripples.length > 4) ripples.shift();
    };

    const onPointerLeave = () => {
      mouse.targetActive = 0;
      mouse.tx = 0.68;
      mouse.ty = 0.48;
    };

    target?.addEventListener('pointermove', onPointerMove, { passive: true });
    target?.addEventListener('pointerdown', onPointerDown, { passive: true });
    target?.addEventListener('pointerleave', onPointerLeave, { passive: true });

    /* Brillo ambiental suave y asimétrico (alejado del menú superior) */
    const drawAmbientFrame = (dark: boolean) => {
      const drift = time * 0.14;
      const pools = [
        {
          x: width * (0.94 + Math.sin(drift) * 0.03),
          y: height * (0.58 + Math.cos(drift * 0.8) * 0.05),
          r: Math.max(width, height) * 0.42,
          a: dark ? 0.13 : 0.085,
        },
        {
          x: width * (0.10 + Math.cos(drift * 0.7) * 0.03),
          y: height * (0.86 + Math.sin(drift * 0.6) * 0.04),
          r: Math.max(width, height) * 0.34,
          a: dark ? 0.09 : 0.055,
        },
      ];

      for (const p of pools) {
        const g = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.r);
        g.addColorStop(
          0,
          dark ? `rgba(140, 124, 255, ${p.a.toFixed(3)})` : `rgba(98, 70, 234, ${p.a.toFixed(3)})`
        );
        g.addColorStop(1, 'rgba(0, 0, 0, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
      }
    };

    const drawFrame = () => {
      const dark = isDarkRef.current;
      ctx.clearRect(0, 0, width, height);

      mouse.cx += (mouse.tx - mouse.cx) * 0.085;
      mouse.cy += (mouse.ty - mouse.cy) * 0.085;
      mouse.active += (mouse.targetActive - mouse.active) * 0.07;

      for (let r = ripples.length - 1; r >= 0; r--) {
        if (time - ripples[r].startTime > 3.1) ripples.splice(r, 1);
      }

      const mx = mouse.cx * width;
      const my = mouse.cy * height;

      drawAmbientFrame(dark);

      const compact = isCompactViewport();
      // Proporción exacta 3:1 para que ambos panales se aniden de forma simétrica
      const rFront = compact ? 18 : 22;
      const rBack = rFront * 3; // 54 en móvil, 66 en desktop

      const ox = width * 0.5;
      const oy = height * 0.52;

      // Pulso autónomo sereno en la red macro (mantiene viva la escala grande sin distraer)
      const ambientPeriod = 8.5;
      const ambAge = time % ambientPeriod;
      const ambOriginX = width * 0.72;
      const ambOriginY = height * 0.48;
      const ambFront = ambAge * 210;
      const ambFade =
        ambAge < 4.8 ? Math.sin((ambAge / 4.8) * Math.PI) * 0.42 : 0;

      /* ──────────────────────────────────────────────────────────
       * 1. CAPA DELANTERA FINA (base) — textura sutil y estable
       * ────────────────────────────────────────────────────────── */
      ctx.beginPath();
      forEachHex(rFront, ox, oy, (cx, cy) => traceHexPath(cx, cy, rFront - 1.1));
      ctx.strokeStyle = dark ? 'rgba(244, 243, 240, 0.044)' : 'rgba(20, 20, 19, 0.048)';
      ctx.lineWidth = 0.62;
      ctx.stroke();

      /* 2. Iluminación táctil bajo el cursor sobre el panal fino (más sutil para no tapar el macro) */
      if (mouse.active > 0.02) {
        const hoverMicroRad = compact ? 135 : 175;
        forEachHex(rFront, ox, oy, (cx, cy) => {
          const dc = Math.hypot(cx - mx, cy - my);
          if (dc < hoverMicroRad) {
            const v = Math.pow(1 - dc / hoverMicroRad, 2.0) * mouse.active;
            ctx.beginPath();
            traceHexPath(cx, cy, rFront - 1.4);
            ctx.fillStyle = dark
              ? `rgba(148, 132, 255, ${(v * 0.085).toFixed(3)})`
              : `rgba(98, 70, 234, ${(v * 0.065).toFixed(3)})`;
            ctx.fill();
            ctx.strokeStyle = dark
              ? `rgba(210, 198, 255, ${(v * 0.22).toFixed(3)})`
              : `rgba(98, 70, 234, ${(v * 0.19).toFixed(3)})`;
            ctx.lineWidth = 0.68;
            ctx.stroke();
          }
        });
      }

      /* 3. Ola RÁPIDA (1.er tiempo) al hacer clic sobre el panal fino */
      if (ripples.length > 0) {
        for (const rip of ripples) {
          const age = time - rip.startTime;
          if (age > 1.9) continue;
          const fade = Math.max(0, 1 - age / 1.9);
          const front = age * 490; // Rápida y ágil

          forEachHex(rFront, ox, oy, (cx, cy) => {
            const band = Math.abs(Math.hypot(cx - rip.x, cy - rip.y) - front);
            if (band < 48) {
              const e = (1 - band / 48) * fade;
              ctx.beginPath();
              traceHexPath(cx, cy, rFront - 1.3);
              ctx.fillStyle = dark
                ? `rgba(169, 157, 255, ${(e * 0.14).toFixed(3)})`
                : `rgba(98, 70, 234, ${(e * 0.1).toFixed(3)})`;
              ctx.fill();
              ctx.strokeStyle = dark
                ? `rgba(220, 212, 255, ${(e * 0.36).toFixed(3)})`
                : `rgba(98, 70, 234, ${(e * 0.28).toFixed(3)})`;
              ctx.lineWidth = 0.8;
              ctx.stroke();
            }
          });
        }
      }

      /* ──────────────────────────────────────────────────────────
       * 4. CAPA MACRO (se dibuja ENCIMA del relleno fino para que nunca desaparezca)
       * ────────────────────────────────────────────────────────── */
      ctx.beginPath();
      forEachHex(rBack, ox, oy, (cx, cy) => traceHexPath(cx, cy, rBack - 2));
      ctx.strokeStyle = dark ? 'rgba(155, 138, 255, 0.145)' : 'rgba(98, 70, 234, 0.12)';
      ctx.lineWidth = 1.05;
      ctx.stroke();

      // Localizamos la celda macro exacta bajo el cursor para darle protagonismo de lente arquitectónica
      let focusedMacro: { cx: number; cy: number; dist: number } | null = null;

      forEachHex(rBack, ox, oy, (cx, cy, c, row) => {
        const dc = Math.hypot(cx - mx, cy - my);
        if (mouse.active > 0.05 && (!focusedMacro || dc < focusedMacro.dist)) {
          focusedMacro = { cx, cy, dist: dc };
        }

        // Respuesta diferenciada en el radio del cursor: aristas macro se realzan con nitidez
        const hoverMacroRad = compact ? 185 : 240;
        const hoverE =
          mouse.active > 0.02 && dc < hoverMacroRad
            ? Math.pow(1 - dc / hoverMacroRad, 1.6) * mouse.active
            : 0;

        // Pulso autónomo sereno
        let ambE = 0;
        if (ambFade > 0.01) {
          const band = Math.abs(Math.hypot(cx - ambOriginX, cy - ambOriginY) - ambFront);
          if (band < 72) {
            ambE = (1 - band / 72) * ambFade;
          }
        }

        // Ola LENTA Y ESTRUCTURAL (2.º tiempo, retardo real de 0.18s)
        let clickE = 0;
        for (const rip of ripples) {
          const macroAge = time - rip.startTime - 0.18;
          if (macroAge < 0 || macroAge > 2.8) continue;
          const macroFade = Math.max(0, 1 - macroAge / 2.8);
          const macroFront = macroAge * 320; // Claramente más lenta y profunda que la fina (490 px/s)
          const band = Math.abs(Math.hypot(cx - rip.x, cy - rip.y) - macroFront);
          if (band < 74) {
            clickE = Math.max(clickE, (1 - band / 74) * macroFade);
          }
        }

        const edgeEnergy = Math.min(1, Math.max(hoverE * 0.72, ambE, clickE));

        if (edgeEnergy > 0.06) {
          ctx.beginPath();
          traceHexPath(cx, cy, rBack - 2);
          ctx.strokeStyle = dark
            ? `rgba(218, 210, 255, ${(0.14 + edgeEnergy * 0.54).toFixed(3)})`
            : `rgba(98, 70, 234, ${(0.12 + edgeEnergy * 0.46).toFixed(3)})`;
          ctx.lineWidth = 1.05 + edgeEnergy * 0.9;
          ctx.stroke();

          // Contorno interior sutil únicamente durante la ola de clic (distingue aún más el macro)
          if (clickE > 0.18) {
            ctx.beginPath();
            traceHexPath(cx, cy, (rBack - 2) * 0.82);
            ctx.strokeStyle = dark
              ? `rgba(181, 167, 255, ${(clickE * 0.32).toFixed(3)})`
              : `rgba(98, 70, 234, ${(clickE * 0.25).toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();
          }
        }

        // Vértice estructural simétrico sobre la red macro
        const vx = cx + (rBack - 2);
        const vy = cy;
        const isPrimaryVertex = Math.abs(c + row) % 2 === 0;
        const tw = 0.58 + 0.42 * Math.sin(time * 0.75 + c * 1.1 + row * 0.9);
        const vertexBoost = Math.max(hoverE * 0.65, ambE * 0.8, clickE);

        if (isPrimaryVertex || vertexBoost > 0.12) {
          const alpha = Math.min(0.95, (isPrimaryVertex ? 0.26 * tw : 0) + vertexBoost * 0.72);
          const rad = (isPrimaryVertex ? 1.15 + tw * 0.45 : 0.95) + vertexBoost * 1.35;
          ctx.fillStyle = dark
            ? `rgba(232, 226, 255, ${alpha.toFixed(3)})`
            : `rgba(98, 70, 234, ${(alpha * 0.88).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(vx, vy, rad, 0, Math.PI * 2);
          ctx.fill();

          if (clickE > 0.24) {
            drawOpticalCross(
              vx,
              vy,
              rad * 2.8,
              dark
                ? `rgba(228, 222, 255, ${(clickE * 0.58).toFixed(3)})`
                : `rgba(98, 70, 234, ${(clickE * 0.48).toFixed(3)})`
            );
          }
        }
      });

      /* 5. Enfoque de precisión sobre la celda macro exacta bajo el cursor (anillo interior + 6 vértices) */
      if (focusedMacro !== null) {
        const fm: { cx: number; cy: number; dist: number } = focusedMacro;
        if (fm.dist < rBack * 1.15) {
          const focusStrength = Math.max(0, 1 - fm.dist / (rBack * 1.15)) * mouse.active;
          if (focusStrength > 0.08) {
            const rad = rBack - 2;

            // Arista exterior clara
            ctx.beginPath();
            traceHexPath(fm.cx, fm.cy, rad);
            ctx.strokeStyle = dark
              ? `rgba(232, 226, 255, ${(focusStrength * 0.55).toFixed(3)})`
              : `rgba(98, 70, 234, ${(focusStrength * 0.48).toFixed(3)})`;
            ctx.lineWidth = 1.45;
            ctx.stroke();

            // Anillo interior arquitectónico (74%)
            ctx.beginPath();
            traceHexPath(fm.cx, fm.cy, rad * 0.74);
            ctx.strokeStyle = dark
              ? `rgba(181, 167, 255, ${(focusStrength * 0.28).toFixed(3)})`
              : `rgba(98, 70, 234, ${(focusStrength * 0.24).toFixed(3)})`;
            ctx.lineWidth = 0.75;
            ctx.stroke();

            // Sus 6 vértices reales encendidos (3 con mini-cruz óptica)
            for (let k = 0; k < 6; k++) {
              const a = (Math.PI / 3) * k;
              const kx = fm.cx + Math.cos(a) * rad;
              const ky = fm.cy + Math.sin(a) * rad;
              ctx.beginPath();
              ctx.arc(kx, ky, 1.5 + focusStrength * 0.9, 0, Math.PI * 2);
              ctx.fillStyle = dark
                ? `rgba(244, 240, 255, ${(focusStrength * 0.85).toFixed(3)})`
                : `rgba(98, 70, 234, ${(focusStrength * 0.75).toFixed(3)})`;
              ctx.fill();

              if (k % 2 === 0) {
                drawOpticalCross(
                  kx,
                  ky,
                  4.5,
                  dark
                    ? `rgba(220, 212, 255, ${(focusStrength * 0.42).toFixed(3)})`
                    : `rgba(98, 70, 234, ${(focusStrength * 0.36).toFixed(3)})`
                );
              }
            }
          }
        }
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
        maskImage:
          'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.22) 11%, black 22%, black 78%, rgba(0, 0, 0, 0.45) 94%, transparent 100%)',
        WebkitMaskImage:
          'linear-gradient(to bottom, transparent 0%, rgba(0, 0, 0, 0.22) 11%, black 22%, black 78%, rgba(0, 0, 0, 0.45) 94%, transparent 100%)',
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
}
