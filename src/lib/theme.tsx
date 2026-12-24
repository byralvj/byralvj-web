import { AnimatePresence, motion } from 'motion/react';
import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from 'react';

export type ThemeMode = 'dark' | 'light';

export type ThemeTransitionOrigin =
  | { x?: number; y?: number }
  | React.MouseEvent<HTMLElement>
  | HTMLElement
  | null
  | undefined;

interface ThemeContextValue {
  theme: ThemeMode;
  isDark: boolean;
  setTheme: (theme: ThemeMode, origin?: ThemeTransitionOrigin) => void;
  toggleTheme: (origin?: ThemeTransitionOrigin) => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

const STORAGE_KEY = 'byral_theme';

function applyThemeToDocument(theme: ThemeMode) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  const isDark = theme === 'dark';

  root.classList.toggle('dark', isDark);
  root.dataset.theme = isDark ? 'nocturno' : 'alabastro';
  root.style.colorScheme = theme;

  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  if (themeColorMeta) {
    themeColorMeta.setAttribute('content', isDark ? '#0B0C0E' : '#F4F3EF');
  }

  const colorSchemeMeta = document.querySelector('meta[name="color-scheme"]');
  if (colorSchemeMeta) {
    colorSchemeMeta.setAttribute('content', theme);
  }

  const favicon = document.querySelector<HTMLLinkElement>('#app-favicon');
  if (favicon) {
    favicon.href = isDark ? '/favicon-64.png' : '/favicon-light-64.png';
  }
}

function resolveOriginCoordinates(origin?: ThemeTransitionOrigin): { x: number; y: number } {
  if (typeof window === 'undefined') return { x: 0, y: 0 };

  const defaultX = Math.max(24, window.innerWidth - 110);
  const defaultY = 32;

  if (!origin) return { x: defaultX, y: defaultY };

  if (typeof HTMLElement !== 'undefined' && origin instanceof HTMLElement) {
    const rect = origin.getBoundingClientRect();
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    };
  }

  if ('clientX' in origin && 'clientY' in origin) {
    if (origin.clientX === 0 && origin.clientY === 0 && origin.currentTarget) {
      const rect = origin.currentTarget.getBoundingClientRect();
      return {
        x: rect.left + rect.width / 2,
        y: rect.top + rect.height / 2,
      };
    }
    return { x: origin.clientX, y: origin.clientY };
  }

  if ('x' in origin || 'y' in origin) {
    return {
      x: typeof origin.x === 'number' ? origin.x : defaultX,
      y: typeof origin.y === 'number' ? origin.y : defaultY,
    };
  }

  return { x: defaultX, y: defaultY };
}

interface ThemeWaveState {
  id: number;
  x: number;
  y: number;
  radius: number;
  toDark: boolean;
}

export function ThemeProvider({ children }: { children: React.ReactNode }) {
  const [theme, setThemeState] = useState<ThemeMode>(() => {
    if (typeof window === 'undefined') return 'dark';
    const saved = window.localStorage.getItem(STORAGE_KEY);
    return saved === 'light' ? 'light' : 'dark';
  });
  const [wave, setWave] = useState<ThemeWaveState | null>(null);

  const themeRef = useRef<ThemeMode>(theme);
  const fadeTimerRef = useRef<number | null>(null);
  const waveTimerRef = useRef<number | null>(null);

  useEffect(() => {
    themeRef.current = theme;
    applyThemeToDocument(theme);
    if (typeof window !== 'undefined') {
      window.localStorage.setItem(STORAGE_KEY, theme);
    }
  }, [theme]);

  useEffect(() => {
    return () => {
      if (fadeTimerRef.current) window.clearTimeout(fadeTimerRef.current);
      if (waveTimerRef.current) window.clearTimeout(waveTimerRef.current);
    };
  }, []);

  const transitionToTheme = useCallback((next: ThemeMode, origin?: ThemeTransitionOrigin) => {
    if (next === themeRef.current) return;
    themeRef.current = next;

    if (typeof document === 'undefined' || typeof window === 'undefined') {
      setThemeState(next);
      return;
    }

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (!prefersReduced) {
      const root = document.documentElement;
      root.classList.add('byral-theme-fade');
      if (fadeTimerRef.current) window.clearTimeout(fadeTimerRef.current);
      fadeTimerRef.current = window.setTimeout(() => {
        root.classList.remove('byral-theme-fade');
      }, 360);

      const { x, y } = resolveOriginCoordinates(origin);
      const radius = Math.ceil(
        Math.hypot(
          Math.max(x, window.innerWidth - x),
          Math.max(y, window.innerHeight - y)
        )
      );

      const waveId = Date.now();
      setWave({
        id: waveId,
        x,
        y,
        radius,
        toDark: next === 'dark',
      });

      if (waveTimerRef.current) window.clearTimeout(waveTimerRef.current);
      waveTimerRef.current = window.setTimeout(() => {
        setWave((curr) => (curr?.id === waveId ? null : curr));
      }, 580);
    }

    // Actualización inmediata sin bloquear ni congelar el compositor
    applyThemeToDocument(next);
    setThemeState(next);
  }, []);

  const setTheme = useCallback(
    (next: ThemeMode, origin?: ThemeTransitionOrigin) => {
      transitionToTheme(next, origin);
    },
    [transitionToTheme]
  );

  const toggleTheme = useCallback(
    (origin?: ThemeTransitionOrigin) => {
      const next: ThemeMode = themeRef.current === 'dark' ? 'light' : 'dark';
      transitionToTheme(next, origin);
    },
    [transitionToTheme]
  );

  return (
    <ThemeContext.Provider value={{ theme, isDark: theme === 'dark', setTheme, toggleTheme }}>
      {children}

      {/* Onda radial 100% GPU (solo transform + opacity) que barre la pantalla sin trabar nada */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-[9999] overflow-hidden"
      >
        <AnimatePresence>
          {wave && (
            <motion.div
              key={wave.id}
              initial={{ scale: 0.02, opacity: 0.92 }}
              animate={{ scale: 1.04, opacity: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.54, ease: [0.22, 1, 0.36, 1] }}
              style={{
                position: 'fixed',
                left: wave.x - wave.radius,
                top: wave.y - wave.radius,
                width: wave.radius * 2,
                height: wave.radius * 2,
                borderRadius: '9999px',
                willChange: 'transform, opacity',
                background: wave.toDark
                  ? 'radial-gradient(circle, rgba(6,7,10,0.04) 0%, rgba(140,124,255,0.18) 68%, rgba(140,124,255,0.42) 96%, transparent 100%)'
                  : 'radial-gradient(circle, rgba(250,250,252,0.06) 0%, rgba(98,70,234,0.14) 68%, rgba(169,157,255,0.42) 96%, transparent 100%)',
                boxShadow: wave.toDark
                  ? 'inset 0 0 0 1.5px rgba(169, 157, 255, 0.55)'
                  : 'inset 0 0 0 1.5px rgba(98, 70, 234, 0.45)',
              }}
            />
          )}
        </AnimatePresence>
      </div>
    </ThemeContext.Provider>
  );
}

export function useTheme() {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error('useTheme must be used inside ThemeProvider');
  return ctx;
}
