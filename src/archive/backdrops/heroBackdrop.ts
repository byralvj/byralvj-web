import { useEffect, useState } from 'react';

export type HeroBackdropMode =
  // Byral Signature — evoluciones de Cielo+Marco × Doble Paralaje
  | 'sig-edicion-maestra'
  | 'sig-cielo-paralaje'
  | 'sig-triple-paralaje'
  | 'sig-cielo-profundo'
  | 'sig-paralaje-aurora-seda'
  | 'sig-marco-constelacion'
  | 'sig-cielo-circuito'
  | 'sig-dual-cristal'
  // Hex Ultimate — fusiones de nivel flagship
  | 'hex-aurora-pulso'
  | 'hex-macro-circuito'
  | 'hex-espectral-cristal'
  | 'hex-resonancia-viva'
  | 'hex-bio-malla'
  | 'hex-baldosas-luz'
  | 'hex-gravitacional-nano'
  | 'hex-constelacion-oro'
  // Hex Lab — 10 evoluciones del panal Micro-Hex
  | 'hex-pulso-ondas'
  | 'hex-circuito'
  | 'hex-niebla'
  | 'hex-profundidad'
  | 'hex-macro'
  | 'hex-nano'
  | 'hex-escala-dinamica'
  | 'hex-isometrico'
  | 'hex-dual-capas'
  | 'hex-lente-constelacion'
  // Innovación — sistemas físicos y generativos interactivos
  | 'lente-gravitacional'
  | 'interferencia-acustica'
  | 'trazo-caligrafico'
  | 'reloj-pendulo'
  | 'vidrio-espectral'
  | 'espejo-liquido'
  // Tanda 4 — conservados
  | 'borde-halo'
  | 'cruces-suizas'
  | 'estela-flujo'
  | 'ventanas-paralaje'
  | 'caustica-luz'
  | 'estratos-roca'
  | 'anillos-madera'
  | 'cielo-altura'
  // Tanda 3 — conservados
  | 'halftone-onda'
  | 'luz-cenital'
  | 'malla-cromatica'
  | 'ondas-agua'
  | 'cortina-vertical'
  | 'trama-isometrica'
  | 'espectro-horizontal'
  | 'trazos-limpios'
  // Tanda sutiles — conservados
  | 'papel-arquitectonico'
  | 'niebla-andina'
  | 'interferencia-moire'
  | 'bokeh-polvo'
  | 'marmol-grano'
  | 'malla-hex'
  // Tanda 2 — conservados
  | 'monolito-eclipse'
  | 'campo-magnetico'
  | 'dunas-glass'
  | 'radar-sonar'
  | 'malla-onda'
  | 'shader-liquido'
  | 'pulso-fibra'
  // Tanda 1 — restaurados
  | 'topografia'
  | 'aurora'
  | 'prisma'
  | 'grid-perspectiva'
  | 'constelacion'
  // Base
  | 'seda'
  | 'limpio';

export interface HeroBackdropOption {
  id: HeroBackdropMode;
  label: string;
  description: string;
  group:
    | 'Byral Signature'
    | 'Hex Ultimate'
    | 'Hex Lab'
    | 'Innovación'
    | 'Tanda 4'
    | 'Tanda 3'
    | 'Fondos sutiles'
    | 'Tanda 2'
    | 'Tanda 1'
    | 'Base';
  badge?: string;
}

export const HERO_BACKDROP_OPTIONS: HeroBackdropOption[] = [
  // Byral Signature: fusiones de Cielo + Marco y Doble Paralaje
  {
    id: 'sig-edicion-maestra',
    label: 'Signature · Edición Maestra',
    description: 'Doble paralaje + cielo + marco + destellos + clic eco',
    group: 'Byral Signature',
    badge: 'Top',
  },
  {
    id: 'sig-cielo-paralaje',
    label: 'Signature · Cielo + Dual',
    description: 'Fusión directa de tus dos favoritos, limpia y precisa',
    group: 'Byral Signature',
    badge: 'Fav',
  },
  {
    id: 'sig-triple-paralaje',
    label: 'Signature · Triple Plano',
    description: '3 profundidades reales con eco luminoso al hacer clic',
    group: 'Byral Signature',
    badge: '3D',
  },
  {
    id: 'sig-cielo-profundo',
    label: 'Signature · Cielo Profundo',
    description: 'Estrellas en cruz, triángulos efímeros y trazo fugaz',
    group: 'Byral Signature',
    badge: 'Cielo',
  },
  {
    id: 'sig-paralaje-aurora-seda',
    label: 'Signature · Filos de Luz',
    description: 'Doble paralaje + destellos en aristas + filo superior',
    group: 'Byral Signature',
    badge: 'Dual',
  },
  {
    id: 'sig-marco-constelacion',
    label: 'Signature · Bruma + Marco',
    description: 'Cielo + Marco atravesado por velos de niebla andina',
    group: 'Byral Signature',
    badge: 'Clima',
  },
  {
    id: 'sig-cielo-circuito',
    label: 'Signature · Pulso Astral',
    description: 'Doble panal + señales saltando entre estrellas',
    group: 'Byral Signature',
    badge: 'Vivo',
  },
  {
    id: 'sig-dual-cristal',
    label: 'Signature · Dual Cristal',
    description: 'Doble paralaje con refracción cromática en cruces',
    group: 'Byral Signature',
    badge: 'Óptico',
  },

  // Hex Ultimate: fusiones insignia
  {
    id: 'hex-aurora-pulso',
    label: 'Hex · Aurora + Pulso',
    description: 'Aurora fluida debajo + panal reactivo + ondas al clic',
    group: 'Hex Ultimate',
    badge: 'Pro',
  },
  {
    id: 'hex-macro-circuito',
    label: 'Hex · Macro + Circuito',
    description: 'Panal grande + niebla suave + pulsos de fibra óptica',
    group: 'Hex Ultimate',
    badge: 'Pro',
  },
  {
    id: 'hex-bio-malla',
    label: 'Hex · Bio-Malla Viva',
    description: 'Hilos curl que encienden cada hexágono a su paso',
    group: 'Hex Ultimate',
    badge: 'Pro',
  },
  {
    id: 'hex-espectral-cristal',
    label: 'Hex · Cristal Espectral',
    description: 'Facetas prismáticas con dispersión cromática al cursor',
    group: 'Hex Ultimate',
    badge: 'Pro',
  },
  {
    id: 'hex-baldosas-luz',
    label: 'Hex · Relieve Cenital',
    description: 'Baldosas mate anodizadas bañadas por foco móvil',
    group: 'Hex Ultimate',
    badge: 'Pro',
  },
  {
    id: 'hex-resonancia-viva',
    label: 'Hex · Interferencia Viva',
    description: 'Física de ondas 2D modulando tamaño y giro celular',
    group: 'Hex Ultimate',
    badge: 'Pro',
  },
  {
    id: 'hex-gravitacional-nano',
    label: 'Hex · Lente Dual',
    description: 'Doble panal en paralaje curvado por lente gravitacional',
    group: 'Hex Ultimate',
    badge: 'Pro',
  },
  {
    id: 'hex-constelacion-oro',
    label: 'Hex · Cielo + Marco',
    description: 'Vértices estelares + enlaces al cursor + halo en bordes',
    group: 'Hex Ultimate',
    badge: 'Pro',
  },

  // Hex Lab: 10 evoluciones del panal Micro-Hex
  {
    id: 'hex-pulso-ondas',
    label: 'Hex · Pulso en Ondas',
    description: 'Panal con ondas expansivas automáticas y al clic',
    group: 'Hex Lab',
    badge: 'Hex',
  },
  {
    id: 'hex-circuito',
    label: 'Hex · Circuito Vivo',
    description: 'Señales luminosas viajando por las aristas del panal',
    group: 'Hex Lab',
    badge: 'Hex',
  },
  {
    id: 'hex-niebla',
    label: 'Hex · Niebla Revelada',
    description: 'Panal + bruma suave que revela las celdas a su paso',
    group: 'Hex Lab',
    badge: 'Hex',
  },
  {
    id: 'hex-profundidad',
    label: 'Hex · Baldosas Mate',
    description: 'Relieve sutil con brillo y hundimiento al cursor',
    group: 'Hex Lab',
    badge: 'Hex',
  },
  {
    id: 'hex-macro',
    label: 'Hex · Macro Arquitectónico',
    description: 'Hexágonos grandes, aireados y con vértices de luz',
    group: 'Hex Lab',
    badge: 'Grande',
  },
  {
    id: 'hex-nano',
    label: 'Hex · Nano Grafeno',
    description: 'Micro-panal denso y fino con ola táctil cromática',
    group: 'Hex Lab',
    badge: 'Fino',
  },
  {
    id: 'hex-escala-dinamica',
    label: 'Hex · Escala Viva',
    description: 'Cada celda respira cambiando de tamaño en ola',
    group: 'Hex Lab',
    badge: 'Hex',
  },
  {
    id: 'hex-isometrico',
    label: 'Hex · Facetas Talladas',
    description: 'Tri-caras interiores sutiles iluminadas por el cursor',
    group: 'Hex Lab',
    badge: 'Hex',
  },
  {
    id: 'hex-dual-capas',
    label: 'Hex · Doble Paralaje',
    description: 'Panal grande atrás + fino delante con efecto óptico',
    group: 'Hex Lab',
    badge: 'Dual',
  },
  {
    id: 'hex-lente-constelacion',
    label: 'Hex · Lente + Nodos',
    description: 'Panal que curva el espacio al pasar el puntero',
    group: 'Hex Lab',
    badge: 'Fusión',
  },

  // Innovación: nuevos sistemas físicos y generativos
  {
    id: 'lente-gravitacional',
    label: 'Lente Gravitacional',
    description: 'Retícula que curva el espacio al pasar el cursor',
    group: 'Innovación',
    badge: 'Lab',
  },
  {
    id: 'interferencia-acustica',
    label: 'Interferencia Física',
    description: 'Ondas que se suman y se encienden al cruzarse',
    group: 'Innovación',
    badge: 'Lab',
  },
  {
    id: 'trazo-caligrafico',
    label: 'Flujo Bioluminiscente',
    description: 'Hilos suaves guiados por campo vectorial curl',
    group: 'Innovación',
    badge: 'Lab',
  },
  {
    id: 'reloj-pendulo',
    label: 'Armónico Lissajous',
    description: 'Osciloscopio sedoso en evolución de fase',
    group: 'Innovación',
    badge: 'Lab',
  },
  {
    id: 'vidrio-espectral',
    label: 'Lente Fresnel',
    description: 'Dispersión cromática sutil al mover el cursor',
    group: 'Innovación',
    badge: 'Lab',
  },
  {
    id: 'espejo-liquido',
    label: 'Tinta Magnética',
    description: 'Gotas suaves que se fusionan cerca del puntero',
    group: 'Innovación',
    badge: 'Lab',
  },

  // Tanda 4: conservados
  {
    id: 'borde-halo',
    label: 'Marco Luminoso',
    description: 'Centro limpio y luz suave recorriendo los bordes',
    group: 'Tanda 4',
    badge: 'Nuevo',
  },
  {
    id: 'cruces-suizas',
    label: 'Retícula Suiza +',
    description: 'Cruces editoriales que giran y brillan con el cursor',
    group: 'Tanda 4',
    badge: 'Nuevo',
  },
  {
    id: 'estela-flujo',
    label: 'Túnel de Viento',
    description: 'Corrientes finas que rodean el cursor con suavidad',
    group: 'Tanda 4',
    badge: 'Nuevo',
  },
  {
    id: 'ventanas-paralaje',
    label: 'Sombras de Ventanal',
    description: 'Franjas anchas de sol de tarde en movimiento lento',
    group: 'Tanda 4',
    badge: 'Nuevo',
  },
  {
    id: 'caustica-luz',
    label: 'Cáusticas de Luz',
    description: 'Reflejos fluidos entrelazados estilo vidrio/agua',
    group: 'Tanda 4',
    badge: 'Nuevo',
  },
  {
    id: 'estratos-roca',
    label: 'Estratos de Pizarra',
    description: 'Capas geológicas anchas y silenciosas',
    group: 'Tanda 4',
    badge: 'Nuevo',
  },
  {
    id: 'anillos-madera',
    label: 'Vetas Orgánicas',
    description: 'Curvas fluidas elongadas de muy baja opacidad',
    group: 'Tanda 4',
    badge: 'Nuevo',
  },
  {
    id: 'cielo-altura',
    label: 'Cielo de Altura',
    description: 'Micro-destellos serenos y trazos fugaces sutiles',
    group: 'Tanda 4',
    badge: 'Nuevo',
  },

  // Tanda 3: conservados
  {
    id: 'halftone-onda',
    label: 'Trama Halftone',
    description: 'Matriz de puntos que crecen como olas suaves',
    group: 'Tanda 3',
    badge: 'Nuevo',
  },
  {
    id: 'luz-cenital',
    label: 'Luz Cenital',
    description: 'Cono de luz de museo siguiendo el cursor',
    group: 'Tanda 3',
    badge: 'Nuevo',
  },
  {
    id: 'malla-cromatica',
    label: 'Malla Sedosa',
    description: 'Degradados fluidos sobrios sin líneas ni bordes',
    group: 'Tanda 3',
    badge: 'Nuevo',
  },
  {
    id: 'ondas-agua',
    label: 'Agua en Calma',
    description: 'Ondas concéntricas amplias y silenciosas',
    group: 'Tanda 3',
    badge: 'Nuevo',
  },
  {
    id: 'cortina-vertical',
    label: 'Cortina de Luz',
    description: 'Líneas verticales finísimas con pulsos suaves',
    group: 'Tanda 3',
    badge: 'Nuevo',
  },
  {
    id: 'trama-isometrica',
    label: 'Trama Isométrica',
    description: 'Diagonales a 30° estilo cuaderno técnico',
    group: 'Tanda 3',
    badge: 'Nuevo',
  },
  {
    id: 'espectro-horizontal',
    label: 'Relieve Sonoro',
    description: 'Líneas horizontales con respiración tenue',
    group: 'Tanda 3',
    badge: 'Nuevo',
  },
  {
    id: 'trazos-limpios',
    label: 'Seda Minimal',
    description: 'Solo 6 curvas amplias, versión más limpia',
    group: 'Tanda 3',
    badge: 'Nuevo',
  },

  // Fondos sutiles conservados
  {
    id: 'niebla-andina',
    label: 'Niebla Andina',
    description: 'Bruma suave en capas lentas a la deriva',
    group: 'Fondos sutiles',
    badge: 'Nuevo',
  },
  {
    id: 'papel-arquitectonico',
    label: 'Plano Técnico',
    description: 'Retícula milimétrica revelada por el cursor',
    group: 'Fondos sutiles',
    badge: 'Nuevo',
  },
  {
    id: 'marmol-grano',
    label: 'Hormigón Mineral',
    description: 'Textura suave con luz rasante diagonal',
    group: 'Fondos sutiles',
    badge: 'Nuevo',
  },
  {
    id: 'interferencia-moire',
    label: 'Seda Moiré',
    description: 'Líneas paralelas ultrafinas en interferencia',
    group: 'Fondos sutiles',
    badge: 'Nuevo',
  },
  {
    id: 'bokeh-polvo',
    label: 'Polvo de Luz',
    description: 'Micro-motas desenfocadas en penumbra',
    group: 'Fondos sutiles',
    badge: 'Nuevo',
  },
  {
    id: 'malla-hex',
    label: 'Micro-Hex',
    description: 'Panal sutil que se ilumina al pasar el mouse',
    group: 'Fondos sutiles',
    badge: 'Nuevo',
  },

  // Tanda 2 conservada
  {
    id: 'campo-magnetico',
    label: 'Campo Magnético',
    description: 'Cientos de micro-agujas orientadas al cursor',
    group: 'Tanda 2',
  },
  {
    id: 'dunas-glass',
    label: 'Cristal Acanalado',
    description: 'Vidrio ribeteado que refracta la luz detrás',
    group: 'Tanda 2',
  },
  {
    id: 'shader-liquido',
    label: 'Seda de Mercurio',
    description: 'Pliegues metálicos suaves con brillo iridiscente',
    group: 'Tanda 2',
  },
  {
    id: 'pulso-fibra',
    label: 'Fibras Ópticas',
    description: 'Trazos luminosos silenciosos en paralaje',
    group: 'Tanda 2',
  },
  {
    id: 'malla-onda',
    label: 'Ola de Puntos',
    description: 'Superficie escultural flotante con profundidad',
    group: 'Tanda 2',
  },
  {
    id: 'monolito-eclipse',
    label: 'Eclipse Óptico',
    description: 'Disco oscuro con corona violeta y luz giratoria',
    group: 'Tanda 2',
  },
  {
    id: 'radar-sonar',
    label: 'Relojería Orbital',
    description: 'Arcos calibrados y barrido óptico de precisión',
    group: 'Tanda 2',
  },

  // Tanda 1 restaurada
  {
    id: 'topografia',
    label: 'Topografía Andina',
    description: 'Curvas de relieve y elevación en movimiento',
    group: 'Tanda 1',
  },
  {
    id: 'aurora',
    label: 'Aurora Volumétrica',
    description: 'Luces difusas y fluidas de galería',
    group: 'Tanda 1',
  },
  {
    id: 'prisma',
    label: 'Prisma Arquitectónico',
    description: 'Haces diagonales de luz y planos de cristal',
    group: 'Tanda 1',
  },
  {
    id: 'grid-perspectiva',
    label: 'Horizonte 3D',
    description: 'Retícula en perspectiva con profundidad',
    group: 'Tanda 1',
  },
  {
    id: 'constelacion',
    label: 'Constelación Viva',
    description: 'Red de nodos y filamentos reactivos',
    group: 'Tanda 1',
  },

  // Base
  {
    id: 'seda',
    label: 'Cintas de Seda',
    description: 'El fondo original actual',
    group: 'Base',
    badge: 'Original',
  },
  {
    id: 'limpio',
    label: 'Sin fondo animado',
    description: 'Solo lienzo puro',
    group: 'Base',
  },
];

const STORAGE_KEY = 'byral_hero_backdrop_v9';
const CHANGE_EVENT = 'byral:hero-backdrop-change';
const DEFAULT_MODE: HeroBackdropMode = 'sig-edicion-maestra';

export function getHeroBackdropMode(): HeroBackdropMode {
  if (typeof window === 'undefined') return DEFAULT_MODE;
  const saved = window.localStorage.getItem(STORAGE_KEY) as HeroBackdropMode | null;
  if (saved && HERO_BACKDROP_OPTIONS.some((o) => o.id === saved)) {
    return saved;
  }
  return DEFAULT_MODE;
}

export function setHeroBackdropMode(mode: HeroBackdropMode) {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(STORAGE_KEY, mode);
  window.dispatchEvent(new CustomEvent<HeroBackdropMode>(CHANGE_EVENT, { detail: mode }));
}

export function useHeroBackdropMode(): [HeroBackdropMode, (mode: HeroBackdropMode) => void] {
  const [mode, setMode] = useState<HeroBackdropMode>(() => getHeroBackdropMode());

  useEffect(() => {
    const handler = (e: Event) => {
      const detail = (e as CustomEvent<HeroBackdropMode>).detail;
      if (detail) setMode(detail);
    };
    window.addEventListener(CHANGE_EVENT, handler);
    return () => window.removeEventListener(CHANGE_EVENT, handler);
  }, []);

  return [mode, setHeroBackdropMode];
}
