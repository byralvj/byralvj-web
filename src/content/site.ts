import { Locale } from '../lib/i18n';

export type ProjectStatus = 'development' | 'research' | 'future' | 'concept';

export type ProjectSocialPlatform = 'x' | 'instagram' | 'tiktok' | 'facebook' | 'youtube' | 'discord';

export interface ProjectSocialLink {
  platform: ProjectSocialPlatform;
  label: string;
  handle: string;
  url: string;
}

export interface ProjectGalleryFrame {
  src: string;
  captionEs: string;
  captionEn: string;
  altEs: string;
  altEn: string;
}

export interface EcosystemTechSpec {
  label: string;
  value: string;
}

export interface EcosystemItem {
  id: 'nexo' | 'byle' | 'byos';
  name: string;
  route: string;
  websiteLabel: string;
  status: ProjectStatus;
  githubRepo: string;
  githubUrl: string;
  socials: ProjectSocialLink[];
  gallery: ProjectGalleryFrame[];
  layer: Record<Locale, string>;
  tagline: Record<Locale, string>;
  summary: Record<Locale, string>;
  detail: Record<Locale, string>;
  techSpecs: Record<Locale, EcosystemTechSpec[]>;
}

export interface HeroDispatchItem {
  id: string;
  badge: Record<Locale, string>;
  headline: Record<Locale, string>;
  cta: Record<Locale, string>;
  route: string;
  dateLabel: Record<Locale, string>;
}

export interface EngineeringFocusItem {
  projectId: 'nexo' | 'byle' | 'byos';
  name: string;
  focus: Record<Locale, string>;
  stage: Record<Locale, string>;
}

export interface RoadmapMilestone {
  id: string;
  projectId: 'nexo' | 'byle' | 'byos';
  projectName: string;
  phase: 'actual' | 'proximo' | 'horizonte';
  phaseLabel: Record<Locale, string>;
  title: Record<Locale, string>;
  detail: Record<Locale, string>;
  gate: Record<Locale, string>;
}

export const STATUS_LABELS: Record<ProjectStatus, { es: string; en: string; meaningEs: string; meaningEn: string }> = {
  development: {
    es: 'En desarrollo',
    en: 'In development',
    meaningEs: 'Se está construyendo activamente; aún no está disponible públicamente.',
    meaningEn: 'Actively being built; not publicly available yet.',
  },
  research: {
    es: 'En investigación',
    en: 'In research',
    meaningEs: 'Exploración técnica, diseño de fundamentos y arquitectura.',
    meaningEn: 'Technical exploration, foundations design, and architecture.',
  },
  future: {
    es: 'Visión futura',
    en: 'Future vision',
    meaningEs: 'Concepto de largo plazo; aún no está en construcción formal.',
    meaningEn: 'Long-term concept; not yet in formal construction.',
  },
  concept: {
    es: 'Concepto',
    en: 'Concept',
    meaningEs: 'Diseño ilustrativo para comunicar una dirección, no es una función terminada.',
    meaningEn: 'Illustrative design to communicate direction, not a finished feature.',
  },
};

export const ECOSYSTEM_PROJECTS: EcosystemItem[] = [
  {
    id: 'nexo',
    name: 'NEXO',
    route: '/products/nexo',
    websiteLabel: 'nexo.byralvj.com',
    status: 'development',
    githubRepo: 'byralvj/nexo',
    githubUrl: 'https://github.com/byralvj/nexo',
    socials: [
      { platform: 'x', label: 'X / Twitter', handle: '@byralvj', url: 'https://x.com/byralvj' },
      { platform: 'instagram', label: 'Instagram', handle: '@byralvj', url: 'https://instagram.com/byralvj' },
      { platform: 'tiktok', label: 'TikTok', handle: '@byralvj', url: 'https://tiktok.com/@byralvj' },
      { platform: 'youtube', label: 'YouTube', handle: '@byralvj', url: 'https://youtube.com/@byralvj' },
    ],
    gallery: [
      {
        src: '/src/assets/images/eco_nexo_showcase_1796575103395.avif',
        captionEs: 'Conexión con escala humana',
        captionEn: 'Connection at human scale',
        altEs: 'Equipo colaborando en un patio arquitectónico luminoso frente a la cordillera',
        altEn: 'Team collaborating inside a sunlit courtyard studio facing Andean peaks',
      },
      {
        src: '/src/assets/images/journal_nexo_cover_1795730338109.avif',
        captionEs: 'Oficios reales y cercanía cotidiana',
        captionEn: 'Real craft and everyday closeness',
        altEs: 'Taller de cerámica artesanal representando el enfoque cotidiano de NEXO',
        altEn: 'Artisan ceramic workshop representing everyday human warmth behind NEXO',
      },
      {
        src: '/src/assets/images/about_mobile_ecology_1796571566657.avif',
        captionEs: 'Fluidez en dispositivos cotidianos',
        captionEn: 'Smooth flow on everyday devices',
        altEs: 'Manos sosteniendo dispositivo móvil oscuro frente a paisaje natural',
        altEn: 'Hands holding a dark mobile device overlooking a misty valley',
      },
    ],
    layer: {
      es: 'Capa 01 · En desarrollo',
      en: 'Layer 01 · In development',
    },
    tagline: {
      es: 'Plataforma digital que conecta personas, empresas, actividades, oportunidades, productos, servicios y lugares.',
      en: 'Digital platform connecting people, businesses, activities, opportunities, products, services, and places.',
    },
    summary: {
      es: 'Proyecto principal de ByralVJ, actualmente en desarrollo. Dos entornos diferenciados —Consumer y Business— comparten identidad, relaciones, búsqueda, mensajería, mapas y notificaciones.',
      en: 'ByralVJ’s flagship project, currently in development. Two distinct environments —Consumer and Business— share identity, relationships, search, messaging, maps, and notifications.',
    },
    detail: {
      es: 'El Mapa Vivo busca relacionar tiempo real, geografía e intención. Comenzará por una vertical y una geografía concretas antes de ampliar cobertura; aún no hay lanzamiento público ni funciones disponibles.',
      en: 'The Mapa Vivo (Living Map) aims to connect real time, geography, and intent. It will start with one focused vertical and geography before expanding; there is no public release or available feature set yet.',
    },
    techSpecs: {
      es: [
        { label: 'Etapa', value: 'En desarrollo' },
        { label: 'Enfoque', value: 'Consumer + Business' },
        { label: 'Base', value: 'Mapa Vivo (concepto)' },
      ],
      en: [
        { label: 'Stage', value: 'In development' },
        { label: 'Focus', value: 'Consumer + Business' },
        { label: 'Core', value: 'Living Map (concept)' },
      ],
    },
  },
  {
    id: 'byle',
    name: 'BYLE',
    route: '/projects/byle',
    websiteLabel: 'byle-lang.org',
    status: 'research',
    githubRepo: 'byralvj/byle',
    githubUrl: 'https://github.com/byralvj/byle',
    socials: [
      { platform: 'x', label: 'X / Twitter', handle: '@byralvj', url: 'https://x.com/byralvj' },
      { platform: 'instagram', label: 'Instagram', handle: '@byralvj', url: 'https://instagram.com/byralvj' },
      { platform: 'youtube', label: 'YouTube', handle: '@byralvj', url: 'https://youtube.com/@byralvj' },
    ],
    gallery: [
      {
        src: '/src/assets/images/eco_byle_showcase_1796575103566.avif',
        captionEs: 'Estructura y análisis de sistemas',
        captionEn: 'Structure & systems analysis',
        altEs: 'Oblea metálica fresada en aluminio negro con trazos iridiscentes violetas',
        altEn: 'Precision milled obsidian aluminum wafer architecture with subtle violet silicon pathways',
      },
      {
        src: '/src/assets/images/journal_byle_cover_1795730338262.avif',
        captionEs: 'Exploración de sintaxis y semántica',
        captionEn: 'Syntax & semantics exploration',
        altEs: 'Bloques estructurales anodizados y retícula geométrica para BYLE',
        altEn: 'Anodized structural metallic blocks representing BYLE language research',
      },
      {
        src: '/src/assets/images/about_craft_workspace_1796571563897.avif',
        captionEs: 'Banco de instrumentación y compilación',
        captionEn: 'Instrumentation & compiler bench',
        altEs: 'Mesa técnica oscura con calibrador y prototipos electrónicos',
        altEn: 'Dark slate engineering bench with calipers and hardware prototypes',
      },
    ],
    layer: {
      es: 'Capa 02 · Ingeniería de lenguaje',
      en: 'Layer 02 · Language engineering',
    },
    tagline: {
      es: 'Iniciativa de ingeniería de software para explorar un lenguaje de programación propio.',
      en: 'Software engineering initiative exploring a programming language of our own.',
    },
    summary: {
      es: 'Investigación sobre sintaxis, semántica y modelo de ejecución, junto con herramientas de análisis, compilación o ejecución según la arquitectura que se elija.',
      en: 'Research into syntax, semantics, and execution model, plus analysis, compilation, or execution tooling depending on the chosen architecture.',
    },
    detail: {
      es: 'No se anuncian ventajas de rendimiento, seguridad o eficiencia sin pruebas comparables y reproducibles. Los ejemplos mostrados son ilustrativos y no existe aún un compilador público.',
      en: 'No performance, safety, or efficiency advantages are claimed without comparable, reproducible benchmarks. Shown examples are illustrative and no public compiler exists yet.',
    },
    techSpecs: {
      es: [
        { label: 'Etapa', value: 'En investigación' },
        { label: 'Línea', value: 'Lenguaje propio' },
        { label: 'Estado', value: 'Sin compilador público' },
      ],
      en: [
        { label: 'Stage', value: 'In research' },
        { label: 'Track', value: 'Own language' },
        { label: 'Status', value: 'No public compiler' },
      ],
    },
  },
  {
    id: 'byos',
    name: 'BYOS',
    route: '/vision/byos',
    websiteLabel: 'byos.byralvj.com',
    status: 'future',
    githubRepo: 'byralvj/byos',
    githubUrl: 'https://github.com/byralvj/byos',
    socials: [
      { platform: 'x', label: 'X / Twitter', handle: '@byralvj', url: 'https://x.com/byralvj' },
      { platform: 'instagram', label: 'Instagram', handle: '@byralvj', url: 'https://instagram.com/byralvj' },
      { platform: 'tiktok', label: 'TikTok', handle: '@byralvj', url: 'https://tiktok.com/@byralvj' },
      { platform: 'youtube', label: 'YouTube', handle: '@byralvj', url: 'https://youtube.com/@byralvj' },
    ],
    gallery: [
      {
        src: '/src/assets/images/eco_byos_showcase_1796575104507.avif',
        captionEs: 'Contextos y espacios conectados',
        captionEn: 'Connected contexts & spaces',
        altEs: 'Capas de vidrio ahumado y planos geométricos en suspensión con refracción violeta',
        altEn: 'Translucent smoked glass layers and hovering obsidian geometric planes with soft violet refractions',
      },
      {
        src: '/src/assets/images/journal_byos_cover_1795730338815.avif',
        captionEs: 'Objetos digitales con identidad y contexto',
        captionEn: 'Digital objects with identity & context',
        altEs: 'Monolitos de vidrio translúcido equilibrados en profundidad espacial',
        altEn: 'Translucent glass monoliths balanced inside a quiet spatial gallery',
      },
      {
        src: '/src/assets/images/about_studio_architecture_1796571563495.avif',
        captionEs: 'Horizonte arquitectónico y proyección global',
        captionEn: 'Architectural horizon and global projection',
        altEs: 'Estudio minimalista de vidrio y piedra al ocaso frente a las montañas',
        altEn: 'Minimalist glass and stone studio overlooking the mountain range at twilight',
      },
    ],
    layer: {
      es: 'Capa 03 · Horizonte de interacción',
      en: 'Layer 03 · Interaction horizon',
    },
    tagline: {
      es: 'Visión de largo plazo de un sistema operativo o entorno computacional propio, organizado alrededor de las personas y su contexto.',
      en: 'Long-term vision for an operating system or computational environment organized around people and their context.',
    },
    summary: {
      es: 'Explora espacios de trabajo, componentes combinables, objetos digitales con identidad, propiedades, permisos y acciones, y representaciones 2D, 2.5D y 3D cuando aporten utilidad.',
      en: 'Explores workspaces, combinable components, digital objects with identity, properties, permissions, and actions, and 2D, 2.5D, or 3D representations when they add utility.',
    },
    detail: {
      es: 'BYOS no es un sistema operativo terminado ni un producto disponible. Avanzará mediante investigación y prototipos verificables, no como una promesa de lanzamiento.',
      en: 'BYOS is not a finished operating system or an available product. It will advance through research and verifiable prototypes, not launch promises.',
    },
    techSpecs: {
      es: [
        { label: 'Etapa', value: 'Visión futura' },
        { label: 'Enfoque', value: 'Entorno digital' },
        { label: 'Horizonte', value: 'Largo plazo' },
      ],
      en: [
        { label: 'Stage', value: 'Future vision' },
        { label: 'Focus', value: 'Digital environment' },
        { label: 'Horizon', value: 'Long term' },
      ],
    },
  },
];

export const HERO_STAGE_DISPATCH: HeroDispatchItem[] = [
  {
    id: 'nexo-stage',
    badge: { es: 'Aviso de etapa', en: 'Stage notice' },
    headline: {
      es: 'NEXO avanza en arquitectura y validación — su apertura pública se anunciará cuando exista una base demostrable.',
      en: 'NEXO advances through architecture and validation — public opening will be announced once there is a demonstrable base.',
    },
    cta: { es: 'Seguir estado de NEXO', en: 'Follow NEXO stage' },
    route: '/products/nexo',
    dateLabel: { es: 'Foco principal · 2026', en: 'Primary focus · 2026' },
  },
  {
    id: 'byle-research',
    badge: { es: 'Nota de investigación', en: 'Research note' },
    headline: {
      es: 'BYLE explora sintaxis, semántica y modelo de ejecución para un lenguaje de programación propio.',
      en: 'BYLE explores syntax, semantics, and execution model for a programming language of its own.',
    },
    cta: { es: 'Explorar BYLE', en: 'Explore BYLE' },
    route: '/projects/byle',
    dateLabel: { es: 'Investigación · Lenguaje', en: 'Research · Language' },
  },
];

export const ENGINEERING_STATUS_ITEMS: EngineeringFocusItem[] = [
  {
    projectId: 'nexo',
    name: 'NEXO',
    focus: { es: 'Plataforma de conexión · Consumer + Business', en: 'Connection platform · Consumer + Business' },
    stage: { es: 'En desarrollo', en: 'In development' },
  },
  {
    projectId: 'byle',
    name: 'BYLE',
    focus: { es: 'Sintaxis, semántica y ejecución', en: 'Syntax, semantics & execution' },
    stage: { es: 'Investigación', en: 'Research' },
  },
  {
    projectId: 'byos',
    name: 'BYOS',
    focus: { es: 'Objetos digitales y contexto', en: 'Digital objects & context' },
    stage: { es: 'Visión futura', en: 'Future vision' },
  },
];

export const ROADMAP_MILESTONES: RoadmapMilestone[] = [
  {
    id: 'rm-nexo-1',
    projectId: 'nexo',
    projectName: 'NEXO',
    phase: 'actual',
    phaseLabel: { es: 'Etapa actual', en: 'Current stage' },
    title: {
      es: 'Fundamentos de NEXO Consumer y Business',
      en: 'NEXO Consumer & Business foundations',
    },
    detail: {
      es: 'Definición de arquitectura, modelo de datos y núcleo compartido de identidad, relaciones, búsqueda, mensajería, mapas y notificaciones.',
      en: 'Defining architecture, data model, and a shared core for identity, relationships, search, messaging, maps, and notifications.',
    },
    gate: { es: 'En desarrollo', en: 'In development' },
  },
  {
    id: 'rm-nexo-2',
    projectId: 'nexo',
    projectName: 'NEXO',
    phase: 'proximo',
    phaseLabel: { es: 'Próximo hito', en: 'Next milestone' },
    title: {
      es: 'Validación de una vertical inicial y el Mapa Vivo',
      en: 'Initial vertical & Mapa Vivo validation',
    },
    detail: {
      es: 'Entrevistas, pruebas y densidad real de contenido en una geografía acotada antes de ampliar cobertura.',
      en: 'Interviews, testing, and real content density in one bounded geography before expanding coverage.',
    },
    gate: { es: 'Según validación', en: 'Subject to validation' },
  },
  {
    id: 'rm-byle-1',
    projectId: 'byle',
    projectName: 'BYLE',
    phase: 'actual',
    phaseLabel: { es: 'Etapa actual', en: 'Current stage' },
    title: {
      es: 'Definición de sintaxis, semántica y modelo de ejecución',
      en: 'Syntax, semantics & execution model definition',
    },
    detail: {
      es: 'Documentación de objetivos, paradigma, sistema de tipos y límites del lenguaje; sin afirmaciones de rendimiento no demostradas.',
      en: 'Documenting goals, paradigm, type system, and language limits; no performance claims without evidence.',
    },
    gate: { es: 'En investigación', en: 'In research' },
  },
  {
    id: 'rm-byle-2',
    projectId: 'byle',
    projectName: 'BYLE',
    phase: 'proximo',
    phaseLabel: { es: 'Próximo hito', en: 'Next milestone' },
    title: {
      es: 'Prototipos de herramientas y pruebas reproducibles',
      en: 'Tooling prototypes & reproducible tests',
    },
    detail: {
      es: 'Exploración de analizadores, compilador o intérprete según la arquitectura elegida, acompañada de documentación abierta.',
      en: 'Exploring analyzers, compiler, or interpreter depending on the chosen architecture, alongside open documentation.',
    },
    gate: { es: 'Según cierre de semántica', en: 'After semantics definition' },
  },
  {
    id: 'rm-byos-1',
    projectId: 'byos',
    projectName: 'BYOS',
    phase: 'horizonte',
    phaseLabel: { es: 'Horizonte largo plazo', en: 'Long-term horizon' },
    title: {
      es: 'Investigación sobre objetos digitales y contextos',
      en: 'Research on digital objects & contexts',
    },
    detail: {
      es: 'Exploración de espacios de trabajo, componentes combinables y representaciones 2D, 2.5D y 3D con utilidad verificable.',
      en: 'Exploring workspaces, combinable components, and 2D, 2.5D, and 3D representations with verifiable utility.',
    },
    gate: { es: 'Investigación conceptual', en: 'Conceptual research' },
  },
];

export const PHILOSOPHY_STATEMENTS = {
  es: [
    {
      index: '01',
      statement: 'La tecnología es un medio; la vida es el propósito.',
      note: 'La filosofía BYRAL —Build Your Reality. Advance Life.— orienta cada decisión hacia las personas, los seres vivos y los ecosistemas.',
    },
    {
      index: '02',
      statement: 'Construir tu realidad es ampliar capacidades y preservar la autonomía.',
      note: 'Las personas son protagonistas: diseñamos para ayudarles a actuar, decidir, aprender y colaborar, respetando su autonomía y privacidad.',
    },
    {
      index: '03',
      statement: 'Nacida en Bolivia. Construida para el mundo.',
      note: 'Desde Cochabamba investigamos y construimos con honestidad de etapa y ambición internacional.',
    },
  ],
  en: [
    {
      index: '01',
      statement: 'Technology is the means; life is the purpose.',
      note: 'The BYRAL philosophy —Build Your Reality. Advance Life.— guides every decision toward people, living beings, and ecosystems.',
    },
    {
      index: '02',
      statement: 'Building your reality means expanding capability and preserving autonomy.',
      note: 'People are protagonists: we design to help them act, decide, learn, and collaborate, respecting their autonomy and privacy.',
    },
    {
      index: '03',
      statement: 'Born in Bolivia. Built for the World.',
      note: 'From Cochabamba we research and build with stage honesty and international ambition.',
    },
  ],
};

export const CAPABILITIES_LIST = {
  es: [
    {
      index: '01',
      title: 'Desarrollo de software y plataformas',
      detail: 'Aplicaciones web, sistemas internos, plataformas SaaS, portales, integración de bases de datos y APIs, y paneles de administración.',
    },
    {
      index: '02',
      title: 'Automatización y sistemas empresariales',
      detail: 'Análisis de procesos, integración de sistemas, inventario, ventas, catálogo, cajas, almacenes y automatización de flujos de trabajo.',
    },
    {
      index: '03',
      title: 'IA aplicada e infraestructura',
      detail: 'Inteligencia artificial con objetivo y controles definidos, arquitectura, despliegue, seguridad, mantenimiento y soporte de sistemas.',
    },
    {
      index: '04',
      title: 'Investigación aplicada y prototipos',
      detail: 'Exploración en lenguajes, hardware, IoT, sensores y sistemas conectados, mantenida como laboratorio hasta su validación.',
    },
  ],
  en: [
    {
      index: '01',
      title: 'Software & platform development',
      detail: 'Web applications, internal systems, SaaS platforms, portals, database and API integration, and administration dashboards.',
    },
    {
      index: '02',
      title: 'Automation & business systems',
      detail: 'Process analysis, systems integration, inventory, sales, catalog, POS, warehouses, and workflow automation.',
    },
    {
      index: '03',
      title: 'Applied AI & infrastructure',
      detail: 'AI with defined goals and controls, architecture, deployment, security, maintenance, and systems support.',
    },
    {
      index: '04',
      title: 'Applied research & prototypes',
      detail: 'Exploration in languages, hardware, IoT, sensors, and connected systems, kept as a lab until validated.',
    },
  ],
};

export const CONTACT_EMAIL = 'byralvj@gmail.com';
