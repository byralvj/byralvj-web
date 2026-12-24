import * as d3 from 'd3';
import { ArrowRight, Maximize2, Minimize2, RotateCcw } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Locale, useI18n } from '../../lib/i18n';
import { Link } from '../../lib/router';
import { useSound } from '../../lib/sound';
import { useTheme } from '../../lib/theme';
import { SegmentedTabs } from './Primitives';

export type NetworkFocus = 'all' | 'nexo' | 'byle' | 'byos';

interface NetworkNodeDatum extends d3.SimulationNodeDatum {
  id: string;
  label: Record<Locale, string>;
  kind: 'core' | 'initiative' | 'capability';
  tracks: ('nexo' | 'byle' | 'byos')[];
  radius: number;
  accent: 'violet' | 'mint' | 'ink';
  stage: { es: string; en: string };
  description: { es: string; en: string };
  route?: string;
  sectionAnchor?: string;
  initialX: number;
  initialY: number;
}

interface NetworkLinkDatum extends d3.SimulationLinkDatum<NetworkNodeDatum> {
  id: string;
  source: string | NetworkNodeDatum;
  target: string | NetworkNodeDatum;
  relation: { es: string; en: string };
  tracks: ('nexo' | 'byle' | 'byos')[];
}

const RAW_NODES: Omit<NetworkNodeDatum, 'x' | 'y' | 'vx' | 'vy'>[] = [
  {
    id: 'BYRALVJ',
    label: { es: 'BYRALVJ', en: 'BYRALVJ' },
    kind: 'core',
    tracks: ['nexo', 'byle', 'byos'],
    radius: 26,
    accent: 'ink',
    stage: { es: 'Núcleo · Propósito', en: 'Core · Purpose' },
    description: {
      es: 'Tecnología con propósito: construir nuevas posibilidades y hacer avanzar la vida.',
      en: 'Purpose-driven technology: creating new possibilities and advancing life.',
    },
    route: '/about',
    initialX: 340,
    initialY: 210,
  },
  {
    id: 'nexo',
    label: { es: 'NEXO', en: 'NEXO' },
    kind: 'initiative',
    tracks: ['nexo'],
    radius: 22,
    accent: 'mint',
    stage: { es: 'En desarrollo', en: 'In development' },
    description: {
      es: 'Plataforma de conexión entre personas, empresas, actividades, oportunidades, productos, servicios y lugares. En desarrollo.',
      en: 'Connection platform for people, businesses, activities, opportunities, products, services, and places. In development.',
    },
    route: '/products/nexo',
    initialX: 195,
    initialY: 135,
  },
  {
    id: 'byle',
    label: { es: 'BYLE', en: 'BYLE' },
    kind: 'initiative',
    tracks: ['byle'],
    radius: 21,
    accent: 'violet',
    stage: { es: 'En investigación', en: 'In research' },
    description: {
      es: 'Iniciativa para explorar sintaxis, semántica, modelo de ejecución, compiladores y herramientas de un lenguaje propio.',
      en: 'Initiative exploring syntax, semantics, execution model, compilers, and tooling for an original language.',
    },
    route: '/projects/byle',
    initialX: 350,
    initialY: 325,
  },
  {
    id: 'byos',
    label: { es: 'BYOS', en: 'BYOS' },
    kind: 'initiative',
    tracks: ['byos'],
    radius: 21,
    accent: 'ink',
    stage: { es: 'Visión futura', en: 'Future vision' },
    description: {
      es: 'Visión futura de un sistema operativo o entorno computacional centrado en las personas y su contexto.',
      en: 'Future vision for an operating system or computational environment centered on people and their context.',
    },
    route: '/vision/byos',
    initialX: 505,
    initialY: 145,
  },
  {
    id: 'interfaces',
    label: { es: 'Sistemas UI', en: 'UI Systems' },
    kind: 'capability',
    tracks: ['nexo', 'byos'],
    radius: 14,
    accent: 'violet',
    stage: { es: '01 · Capacidad', en: '01 · Capability' },
    description: {
      es: 'Jerarquía visual clara, accesibilidad y foco completo por teclado para uso cotidiano.',
      en: 'Clear visual hierarchy, accessibility, and complete keyboard focus for daily use.',
    },
    sectionAnchor: 'nexo-layer',
    initialX: 115,
    initialY: 235,
  },
  {
    id: 'live-map',
    label: { es: 'Escala humana', en: 'Human scale' },
    kind: 'capability',
    tracks: ['nexo'],
    radius: 14,
    accent: 'mint',
    stage: { es: 'Criterio NEXO', en: 'NEXO principle' },
    description: {
      es: 'El Mapa Vivo busca relacionar tiempo real, geografía e intención para conectar lo digital con el territorio.',
      en: 'The Living Map aims to connect real time, geography, and intent, linking digital life with territory.',
    },
    sectionAnchor: 'nexo-layer',
    initialX: 95,
    initialY: 95,
  },
  {
    id: 'low-level',
    label: { es: 'Lenguaje & Herramientas', en: 'Language & Tooling' },
    kind: 'capability',
    tracks: ['byle', 'byos'],
    radius: 14,
    accent: 'violet',
    stage: { es: '02 · Investigación', en: '02 · Research' },
    description: {
      es: 'Exploración de sintaxis, semántica, compiladores y herramientas; sin ventajas anunciadas sin evidencia.',
      en: 'Exploring syntax, semantics, compilers, and tooling; no advantages claimed without evidence.',
    },
    sectionAnchor: 'byle-layer',
    initialX: 255,
    initialY: 385,
  },
  {
    id: 'spatial',
    label: { es: 'Objetos 3D', en: '3D Objects' },
    kind: 'capability',
    tracks: ['byos'],
    radius: 14,
    accent: 'mint',
    stage: { es: '03 · Espacial', en: '03 · Spatial' },
    description: {
      es: 'Objetos digitales con identidad, propiedades, permisos y acciones, en representaciones 2D, 2.5D o 3D cuando aportan utilidad.',
      en: 'Digital objects with identity, properties, permissions, and actions, in 2D, 2.5D, or 3D representations when useful.',
    },
    sectionAnchor: 'byos-layer',
    initialX: 575,
    initialY: 265,
  },
  {
    id: 'ai',
    label: { es: 'IA con criterio', en: 'Thoughtful AI' },
    kind: 'capability',
    tracks: ['nexo', 'byos'],
    radius: 13,
    accent: 'violet',
    stage: { es: '04 · Agencia', en: '04 · Agency' },
    description: {
      es: 'IA aplicada con objetivos y controles definidos, que amplifica la decisión humana sin sustituirla.',
      en: 'Applied AI with defined goals and controls, amplifying human judgment rather than replacing it.',
    },
    sectionAnchor: 'craft-layer',
    initialX: 335,
    initialY: 85,
  },
  {
    id: 'performance',
    label: { es: 'A11y & Eficiencia', en: 'A11y & Efficiency' },
    kind: 'capability',
    tracks: ['nexo', 'byle', 'byos'],
    radius: 14,
    accent: 'mint',
    stage: { es: '05 · Presupuesto', en: '05 · Budget' },
    description: {
      es: 'Accesibilidad, movimiento reducido y uso responsable de recursos como criterios transversales.',
      en: 'Accessibility, reduced motion, and responsible use of resources as cross-cutting criteria.',
    },
    sectionAnchor: 'craft-layer',
    initialX: 475,
    initialY: 350,
  },
];

const ECOSYSTEM_LINKS: Array<{
  id: string;
  source: string;
  target: string;
  relation: { es: string; en: string };
  tracks: ('nexo' | 'byle' | 'byos')[];
}> = [
  {
    id: 'byral-nexo',
    source: 'BYRALVJ',
    target: 'nexo',
    relation: { es: 'Conexión entre personas y empresas', en: 'Connection between people and businesses' },
    tracks: ['nexo'],
  },
  {
    id: 'byral-byle',
    source: 'BYRALVJ',
    target: 'byle',
    relation: { es: 'Investigación en lenguajes y herramientas', en: 'Research in languages & tooling' },
    tracks: ['byle'],
  },
  {
    id: 'byral-byos',
    source: 'BYRALVJ',
    target: 'byos',
    relation: { es: 'Horizonte de entorno computacional', en: 'Computational environment horizon' },
    tracks: ['byos'],
  },
  {
    id: 'byle-nexo',
    source: 'byle',
    target: 'nexo',
    relation: { es: 'Criterios de claridad y evidencia', en: 'Clarity & evidence principles' },
    tracks: ['nexo', 'byle'],
  },
  {
    id: 'byle-byos',
    source: 'byle',
    target: 'byos',
    relation: { es: 'Exploración de herramientas y sistemas', en: 'Exploring tools & systems' },
    tracks: ['byle', 'byos'],
  },
  {
    id: 'nexo-byos',
    source: 'nexo',
    target: 'byos',
    relation: { es: 'Conexión digital con contexto físico', en: 'Digital connection with physical context' },
    tracks: ['nexo', 'byos'],
  },
  {
    id: 'nexo-interfaces',
    source: 'nexo',
    target: 'interfaces',
    relation: { es: 'Sistema visual claro y accesible', en: 'Clear & accessible visual system' },
    tracks: ['nexo'],
  },
  {
    id: 'nexo-livemap',
    source: 'nexo',
    target: 'live-map',
    relation: { es: 'Mapa Vivo y contexto geográfico', en: 'Living Map & geographic context' },
    tracks: ['nexo'],
  },
  {
    id: 'nexo-ai',
    source: 'nexo',
    target: 'ai',
    relation: { es: 'IA aplicada con controles definidos', en: 'Applied AI with defined controls' },
    tracks: ['nexo'],
  },
  {
    id: 'byle-lowlevel',
    source: 'byle',
    target: 'low-level',
    relation: { es: 'Sintaxis, semántica y ejecución', en: 'Syntax, semantics & execution' },
    tracks: ['byle'],
  },
  {
    id: 'byle-perf',
    source: 'byle',
    target: 'performance',
    relation: { es: 'Evidencia reproducible antes que afirmaciones', en: 'Reproducible evidence before claims' },
    tracks: ['byle'],
  },
  {
    id: 'byos-spatial',
    source: 'byos',
    target: 'spatial',
    relation: { es: 'Objetos digitales y espacios de trabajo', en: 'Digital objects & workspaces' },
    tracks: ['byos'],
  },
  {
    id: 'byos-ai',
    source: 'byos',
    target: 'ai',
    relation: { es: 'Conexión físico-digital', en: 'Physical-digital connection' },
    tracks: ['byos'],
  },
  {
    id: 'interfaces-perf',
    source: 'interfaces',
    target: 'performance',
    relation: { es: 'WCAG AA y foco por teclado', en: 'WCAG AA & keyboard focus' },
    tracks: ['nexo', 'byle', 'byos'],
  },
  {
    id: 'spatial-lowlevel',
    source: 'spatial',
    target: 'low-level',
    relation: { es: 'Representación 2D, 2.5D o 3D útil', en: 'Useful 2D, 2.5D, or 3D representation' },
    tracks: ['byle', 'byos'],
  },
];

export function EcosystemNetworkD3() {
  const { locale, t } = useI18n();
  const { isDark } = useTheme();
  const { playCue } = useSound();
  const prefersReduced = useReducedMotion();

  const containerRef = useRef<HTMLDivElement>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const zoomBehaviorRef = useRef<d3.ZoomBehavior<SVGSVGElement, unknown> | null>(null);
  const resetLayoutFnRef = useRef<(() => void) | null>(null);

  const [focusTrack, setFocusTrack] = useState<NetworkFocus>('all');
  const [selectedId, setSelectedId] = useState<string>('BYRALVJ');
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const activeNodeId = hoveredId ?? selectedId;

  const activeNode = useMemo(
    () => RAW_NODES.find((n) => n.id === activeNodeId) ?? RAW_NODES[0],
    [activeNodeId]
  );

  const connectedItems = useMemo(() => {
    const out: Array<{ node: (typeof RAW_NODES)[number]; relation: { es: string; en: string } }> = [];
    for (const link of ECOSYSTEM_LINKS) {
      if (link.source === activeNode.id) {
        const target = RAW_NODES.find((n) => n.id === link.target);
        if (target) out.push({ node: target, relation: link.relation });
      } else if (link.target === activeNode.id) {
        const source = RAW_NODES.find((n) => n.id === link.source);
        if (source) out.push({ node: source, relation: link.relation });
      }
    }
    return out;
  }, [activeNode.id]);

  // Build and run D3 Force Simulation once per mount / theme palette update
  useEffect(() => {
    const svgEl = svgRef.current;
    const containerEl = containerRef.current;
    if (!svgEl || !containerEl) return;

    const width = 680;
    const height = 430;

    const palette = isDark
      ? {
          violet: '#8C7CFF',
          mint: '#B5A7FF',
          ink: '#F4F5F7',
          muted: '#979EAA',
          border: '#282D37',
          nodeFill: '#11141B',
          coreFill: '#181C26',
          linkBase: 'rgba(151, 158, 170, 0.24)',
        }
      : {
          violet: '#6246EA',
          mint: '#785FF7',
          ink: '#111318',
          muted: '#525866',
          border: '#C5CAD3',
          nodeFill: '#FFFFFF',
          coreFill: '#F2F3EE',
          linkBase: 'rgba(82, 88, 102, 0.28)',
        };

    const nodes: NetworkNodeDatum[] = RAW_NODES.map((n) => ({
      ...n,
      x: n.initialX,
      y: n.initialY,
    }));

    const links: NetworkLinkDatum[] = ECOSYSTEM_LINKS.map((l) => ({
      ...l,
    }));

    const svg = d3.select(svgEl);
    svg.selectAll('*').remove();

    const defs = svg.append('defs');
    const glowFilter = defs
      .append('filter')
      .attr('id', 'byral-d3-glow')
      .attr('x', '-40%')
      .attr('y', '-40%')
      .attr('width', '180%')
      .attr('height', '180%');
    glowFilter.append('feGaussianBlur').attr('stdDeviation', '3.5').attr('result', 'blur');
    const merge = glowFilter.append('feMerge');
    merge.append('feMergeNode').attr('in', 'blur');
    merge.append('feMergeNode').attr('in', 'SourceGraphic');

    const rootG = svg.append('g').attr('class', 'd3-viewport');

    // Subtle concentric orbital guide rings behind graph
    const guidesG = rootG.append('g').attr('class', 'd3-guides').attr('pointer-events', 'none');
    [95, 175, 248].forEach((r) => {
      guidesG
        .append('circle')
        .attr('cx', width / 2)
        .attr('cy', height / 2)
        .attr('r', r)
        .attr('fill', 'none')
        .attr('stroke', palette.border)
        .attr('stroke-opacity', isDark ? 0.55 : 0.65)
        .attr('stroke-width', 1)
        .attr('stroke-dasharray', '3 5');
    });

    const linkGroup = rootG.append('g').attr('class', 'd3-links');
    const signalGroup = rootG.append('g').attr('class', 'd3-signal-links').attr('pointer-events', 'none');
    const nodeGroup = rootG.append('g').attr('class', 'd3-nodes');

    const getAccentColor = (accent: NetworkNodeDatum['accent']) =>
      accent === 'violet' ? palette.violet : accent === 'mint' ? palette.mint : palette.ink;

    const linkSel = linkGroup
      .selectAll<SVGLineElement, NetworkLinkDatum>('line')
      .data(links, (d) => d.id)
      .join('line')
      .attr('stroke', palette.linkBase)
      .attr('stroke-width', 1.35)
      .attr('stroke-linecap', 'round');

    const signalSel = signalGroup
      .selectAll<SVGLineElement, NetworkLinkDatum>('line')
      .data(links, (d) => d.id)
      .join('line')
      .attr('class', prefersReduced ? '' : 'byral-d3-flow-line')
      .attr('stroke', palette.violet)
      .attr('stroke-width', 2)
      .attr('stroke-linecap', 'round')
      .attr('opacity', 0);

    const nodeSel = nodeGroup
      .selectAll<SVGGElement, NetworkNodeDatum>('g')
      .data(nodes, (d) => d.id)
      .join('g')
      .attr('class', 'd3-node')
      .attr('cursor', prefersReduced ? 'pointer' : 'grab')
      .attr('tabindex', 0)
      .attr('role', 'button')
      .attr('aria-label', (d) => `${d.label[locale]} — ${d.stage[locale]}`);

    // Outer orbital selection halo
    nodeSel
      .append('circle')
      .attr('class', 'node-halo')
      .attr('r', (d) => d.radius + 7)
      .attr('fill', 'none')
      .attr('stroke', (d) => getAccentColor(d.accent))
      .attr('stroke-width', 1.2)
      .attr('stroke-dasharray', '3 3')
      .attr('opacity', 0);

    // Main node circle
    nodeSel
      .append('circle')
      .attr('class', 'node-body')
      .attr('r', (d) => d.radius)
      .attr('fill', (d) => (d.kind === 'core' ? palette.coreFill : palette.nodeFill))
      .attr('stroke', (d) => getAccentColor(d.accent))
      .attr('stroke-width', (d) => (d.kind === 'capability' ? 1.4 : 1.9));

    // Inner dot / accent marker
    nodeSel
      .append('circle')
      .attr('class', 'node-core-dot')
      .attr('r', (d) => (d.kind === 'core' ? 4.5 : d.kind === 'initiative' ? 3.5 : 2.5))
      .attr('fill', (d) => getAccentColor(d.accent))
      .attr('opacity', 0.9);

    // Label beneath each node
    nodeSel
      .append('text')
      .attr('class', 'node-label')
      .attr('y', (d) => d.radius + 15)
      .attr('text-anchor', 'middle')
      .attr('fill', palette.ink)
      .style('font-family', 'var(--font-mono)')
      .style('font-size', (d) => (d.kind === 'capability' ? '10.5px' : '11.5px'))
      .style('font-weight', (d) => (d.kind === 'capability' ? '400' : '600'))
      .style('pointer-events', 'none')
      .text((d) => d.label[locale]);

    const simulation = d3
      .forceSimulation<NetworkNodeDatum>(nodes)
      .force(
        'link',
        d3
          .forceLink<NetworkNodeDatum, NetworkLinkDatum>(links)
          .id((d) => d.id)
          .distance((d) => {
            const s = d.source as NetworkNodeDatum;
            return s.kind === 'core' ? 128 : 108;
          })
          .strength(0.55)
      )
      .force('charge', d3.forceManyBody<NetworkNodeDatum>().strength(-310))
      .force('center', d3.forceCenter(width / 2, height / 2))
      .force('collide', d3.forceCollide<NetworkNodeDatum>().radius((d) => d.radius + 24).strength(0.85))
      .force('x', d3.forceX<NetworkNodeDatum>((d) => d.initialX).strength(0.16))
      .force('y', d3.forceY<NetworkNodeDatum>((d) => d.initialY).strength(0.16));

    const updatePositions = () => {
      linkSel
        .attr('x1', (d) => (d.source as NetworkNodeDatum).x ?? 0)
        .attr('y1', (d) => (d.source as NetworkNodeDatum).y ?? 0)
        .attr('x2', (d) => (d.target as NetworkNodeDatum).x ?? 0)
        .attr('y2', (d) => (d.target as NetworkNodeDatum).y ?? 0);

      signalSel
        .attr('x1', (d) => (d.source as NetworkNodeDatum).x ?? 0)
        .attr('y1', (d) => (d.source as NetworkNodeDatum).y ?? 0)
        .attr('x2', (d) => (d.target as NetworkNodeDatum).x ?? 0)
        .attr('y2', (d) => (d.target as NetworkNodeDatum).y ?? 0);

      nodeSel.attr('transform', (d) => {
        const clampedX = Math.max(36, Math.min(width - 36, d.x ?? width / 2));
        const clampedY = Math.max(36, Math.min(height - 38, d.y ?? height / 2));
        d.x = clampedX;
        d.y = clampedY;
        return `translate(${clampedX}, ${clampedY})`;
      });
    };

    if (prefersReduced) {
      simulation.stop();
      for (let i = 0; i < 160; i += 1) {
        simulation.tick();
      }
      updatePositions();
    } else {
      simulation.on('tick', updatePositions);
    }

    // Drag interaction (disabled animation jitter under reduced motion, still allows click)
    const drag = d3
      .drag<SVGGElement, NetworkNodeDatum>()
      .on('start', (event, d) => {
        if (!prefersReduced && !event.active) simulation.alphaTarget(0.28).restart();
        d.fx = d.x;
        d.fy = d.y;
        d3.select(event.sourceEvent?.target?.closest?.('g.d3-node')).attr('cursor', 'grabbing');
      })
      .on('drag', (event, d) => {
        d.fx = Math.max(36, Math.min(width - 36, event.x));
        d.fy = Math.max(36, Math.min(height - 38, event.y));
        if (prefersReduced) {
          d.x = d.fx;
          d.y = d.fy;
          updatePositions();
        }
      })
      .on('end', (event, d) => {
        if (!prefersReduced && !event.active) simulation.alphaTarget(0);
        d.fx = null;
        d.fy = null;
        d3.select(event.sourceEvent?.target?.closest?.('g.d3-node')).attr('cursor', 'grab');
      });

    nodeSel.call(drag);

    nodeSel
      .on('mouseenter', (_event, d) => {
        playCue('hover');
        setHoveredId(d.id);
      })
      .on('mouseleave', () => {
        setHoveredId(null);
      })
      .on('click', (_event, d) => {
        playCue('tap');
        setSelectedId(d.id);
      })
      .on('keydown', (event: KeyboardEvent, d) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          playCue('tap');
          setSelectedId(d.id);
        }
      });

    // Programmatic zoom (button-controlled only so page wheel scroll never gets trapped)
    const zoom = d3
      .zoom<SVGSVGElement, unknown>()
      .scaleExtent([0.75, 1.85])
      .filter((event) => event.type !== 'wheel' && event.type !== 'dblclick')
      .on('zoom', (event) => {
        rootG.attr('transform', event.transform.toString());
      });

    svg.call(zoom);
    zoomBehaviorRef.current = zoom;

    resetLayoutFnRef.current = () => {
      nodes.forEach((n) => {
        n.fx = null;
        n.fy = null;
        n.x = n.initialX;
        n.y = n.initialY;
      });
      svg.transition().duration(prefersReduced ? 0 : 280).call(zoom.transform, d3.zoomIdentity);
      if (prefersReduced) {
        updatePositions();
      } else {
        simulation.alpha(0.65).restart();
      }
    };

    return () => {
      simulation.stop();
      svg.on('.zoom', null);
    };
  }, [isDark, locale, playCue, prefersReduced]);

  // Apply reactive visual highlights (focusTrack + activeNodeId) smoothly via D3 transitions
  useEffect(() => {
    const svgEl = svgRef.current;
    if (!svgEl) return;

    const palette = isDark
      ? {
          violet: '#8C7CFF',
          mint: '#B5A7FF',
          ink: '#F4F5F7',
          linkBase: 'rgba(151, 158, 170, 0.24)',
        }
      : {
          violet: '#6246EA',
          mint: '#785FF7',
          ink: '#111318',
          linkBase: 'rgba(82, 88, 102, 0.28)',
        };

    const neighborIds = new Set<string>([activeNodeId]);
    const connectedLinkIds = new Set<string>();

    ECOSYSTEM_LINKS.forEach((l) => {
      if (l.source === activeNodeId || l.target === activeNodeId) {
        connectedLinkIds.add(l.id);
        neighborIds.add(l.source);
        neighborIds.add(l.target);
      }
    });

    const svg = d3.select(svgEl);
    const dur = prefersReduced ? 0 : 180;

    svg
      .selectAll<SVGLineElement, NetworkLinkDatum>('g.d3-links line')
      .transition()
      .duration(dur)
      .attr('stroke', (d) => {
        const isDirect = connectedLinkIds.has(d.id);
        if (isDirect) {
          if (d.tracks.includes('nexo') && focusTrack === 'nexo') return palette.mint;
          return palette.violet;
        }
        return palette.linkBase;
      })
      .attr('stroke-width', (d) => (connectedLinkIds.has(d.id) ? 2.1 : 1.15))
      .attr('stroke-opacity', (d) => {
        const inTrack = focusTrack === 'all' || d.tracks.includes(focusTrack);
        if (connectedLinkIds.has(d.id)) return 0.9;
        return inTrack ? 0.45 : 0.12;
      });

    svg
      .selectAll<SVGLineElement, NetworkLinkDatum>('g.d3-signal-links line')
      .transition()
      .duration(dur)
      .attr('stroke', (d) => (d.tracks.includes('nexo') && focusTrack === 'nexo' ? palette.mint : palette.violet))
      .attr('opacity', (d) => (connectedLinkIds.has(d.id) ? 0.85 : 0));

    const nodeGroups = svg.selectAll<SVGGElement, NetworkNodeDatum>('g.d3-nodes g.d3-node');

    nodeGroups
      .transition()
      .duration(dur)
      .attr('opacity', (d) => {
        const inTrack = focusTrack === 'all' || d.tracks.includes(focusTrack);
        if (neighborIds.has(d.id)) return 1;
        return inTrack ? 0.78 : 0.22;
      });

    nodeGroups
      .select<SVGCircleElement>('circle.node-halo')
      .transition()
      .duration(dur)
      .attr('opacity', (d) => (d.id === activeNodeId ? 0.9 : 0));

    nodeGroups
      .select<SVGCircleElement>('circle.node-body')
      .attr('filter', (d) => (d.id === activeNodeId ? 'url(#byral-d3-glow)' : null));
  }, [activeNodeId, focusTrack, isDark, prefersReduced]);

  const handleZoom = (factor: number) => {
    const svgEl = svgRef.current;
    const zoom = zoomBehaviorRef.current;
    if (!svgEl || !zoom) return;
    playCue('tap');
    d3.select(svgEl)
      .transition()
      .duration(prefersReduced ? 0 : 220)
      .call(zoom.scaleBy, factor);
  };

  const handleReset = () => {
    playCue('switch');
    setFocusTrack('all');
    setSelectedId('BYRALVJ');
    resetLayoutFnRef.current?.();
  };

  return (
    <div className="byral-surface rounded-[14px] p-5 sm:p-6 space-y-5">
      {/* Header & Track Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-[var(--border)]">
        <div className="space-y-1">
          <p className="font-mono text-xs text-[var(--violet)]">
            {t('Mapa relacional · d3.js', 'Relational graph · d3.js')}
          </p>
          <h2 className="font-display font-semibold text-xl sm:text-2xl text-[var(--text)]">
            {t('Interconexión del ecosistema BYRALVJ', 'Interconnection of the BYRALVJ ecosystem')}
          </h2>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <SegmentedTabs
            ariaLabel={t('Filtrar nodos por iniciativa', 'Filter nodes by initiative')}
            value={focusTrack}
            onChange={(next) => {
              playCue('switch');
              setFocusTrack(next);
              if (next !== 'all') setSelectedId(next);
            }}
            options={[
              { id: 'all', label: t('Todo', 'All') },
              { id: 'nexo', label: 'NEXO' },
              { id: 'byle', label: 'BYLE' },
              { id: 'byos', label: 'BYOS' },
            ]}
          />
        </div>
      </div>

      {/* Main Split: D3 Interactive Force Canvas + Node Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 items-stretch">
        <div
          ref={containerRef}
          data-cursor="3d"
          className="lg:col-span-8 relative rounded-[12px] border border-[var(--border)] bg-[var(--bg-inset)] byral-dot-grid overflow-hidden min-h-[340px] sm:min-h-[420px]"
        >
          {/* Floating canvas controls */}
          <div className="absolute top-3 left-3 right-3 z-10 flex items-center justify-between pointer-events-none">
            <span className="font-mono text-[11px] text-[var(--text-2)] bg-[var(--surface)]/85 byral-glass-nav px-2.5 py-1 rounded-[6px] border border-[var(--border)] pointer-events-auto">
              {t('Arrastra o selecciona un nodo', 'Drag or select any node')}
            </span>

            <div className="inline-flex items-center gap-1 p-1 rounded-[7px] border border-[var(--border)] bg-[var(--surface)]/85 byral-glass-nav pointer-events-auto">
              <button
                type="button"
                onClick={() => handleZoom(1.18)}
                aria-label={t('Acercar gráfico', 'Zoom in')}
                className="p-1.5 rounded-[5px] text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--card)] transition-colors cursor-pointer"
              >
                <Maximize2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => handleZoom(0.85)}
                aria-label={t('Alejar gráfico', 'Zoom out')}
                className="p-1.5 rounded-[5px] text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--card)] transition-colors cursor-pointer"
              >
                <Minimize2 className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                aria-label={t('Restablecer nodos', 'Reset layout')}
                className="p-1.5 rounded-[5px] text-[var(--text-2)] hover:text-[var(--text)] hover:bg-[var(--card)] transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          <svg
            ref={svgRef}
            viewBox="0 0 680 430"
            className="w-full h-full min-h-[340px] sm:min-h-[420px] select-none touch-pan-y"
            role="img"
            aria-label={t(
              'Visualización interactiva de nodos mostrando la interconexión entre BYRALVJ, NEXO, BYLE, BYOS y sus capacidades técnicas.',
              'Interactive node network visualization showing how BYRALVJ, NEXO, BYLE, BYOS, and technical capabilities interconnect.'
            )}
          />
        </div>

        {/* Live Node Inspector */}
        <div className="lg:col-span-4 rounded-[12px] border border-[var(--border)] bg-[var(--surface)] p-5 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex items-center justify-between gap-2">
              <span className="font-mono text-[11px] text-[var(--mint)]">{activeNode.stage[locale]}</span>
              <span className="font-mono text-[11px] text-[var(--text-muted)] tabular-nums">
                {connectedItems.length} {t('vínculos', 'links')}
              </span>
            </div>

            <div>
              <h3 className="font-display font-semibold text-2xl text-[var(--text)]">{activeNode.label[locale]}</h3>
              <p className="text-sm text-[var(--text-2)] mt-2 leading-relaxed">
                {activeNode.description[locale]}
              </p>
            </div>

            <div className="pt-3 border-t border-[var(--border)] space-y-2.5">
              <p className="font-mono text-[11px] text-[var(--text-2)]">
                {t('Conexiones directas', 'Direct connections')}
              </p>
              <div className="space-y-1.5 max-h-[190px] overflow-y-auto pr-1">
                {connectedItems.map(({ node, relation }) => (
                  <button
                    key={node.id}
                    type="button"
                    onClick={() => {
                      playCue('tap');
                      setSelectedId(node.id);
                    }}
                    className="w-full text-left rounded-[8px] border border-[var(--border)] bg-[var(--bg-inset)] hover:border-[var(--violet)]/55 px-3 py-2 transition-colors cursor-pointer"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-xs font-medium text-[var(--text)]">{node.label[locale]}</span>
                      <span className="font-mono text-[10px] text-[var(--violet)]">→</span>
                    </div>
                    <p className="text-[11px] text-[var(--text-2)] mt-0.5 line-clamp-1">{relation[locale]}</p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pt-3 border-t border-[var(--border)] flex items-center justify-between gap-2">
            {activeNode.route ? (
              <Link
                to={activeNode.route}
                onClick={() => playCue('tap')}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--violet)] hover:text-[var(--text)] transition-colors"
              >
                <span>{t('Explorar iniciativa', 'Explore initiative')}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </Link>
            ) : activeNode.sectionAnchor ? (
              <a
                href={`#${activeNode.sectionAnchor}`}
                onClick={(e) => {
                  e.preventDefault();
                  playCue('tap');
                  document.getElementById(activeNode.sectionAnchor!)?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--mint)] hover:text-[var(--text)] transition-colors"
              >
                <span>{t('Ir a sección técnica', 'Jump to technical section')}</span>
                <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            ) : null}

            <span className="font-mono text-[10px] text-[var(--text-muted)]">D3 Force</span>
          </div>
        </div>
      </div>
    </div>
  );
}
