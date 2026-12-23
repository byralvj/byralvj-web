import { Locale } from '../lib/i18n';

export type ProjectStatus = 'development' | 'research' | 'future' | 'concept';

export type ProjectSocialPlatform = 'x' | 'instagram' | 'discord' | 'youtube';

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
    websiteLabel: 'nexo.byral.io',
    status: 'development',
    githubRepo: 'byral-org/nexo',
    githubUrl: 'https://github.com/byral-org/nexo',
    socials: [
      { platform: 'x', label: 'X / Twitter', handle: '@nexobyral', url: 'https://x.com/nexobyral' },
      { platform: 'instagram', label: 'Instagram', handle: '@nexo.byral', url: 'https://instagram.com/nexo.byral' },
      { platform: 'discord', label: 'Comunidad Discord', handle: 'Discord', url: 'https://discord.gg/byral' },
    ],
    gallery: [
      {
        src: '/src/assets/images/eco_nexo_showcase_1796575103395.jpg',
        captionEs: 'Diseño colaborativo en escala humana',
        captionEn: 'Human-scale collaborative design',
        altEs: 'Equipo colaborando en un patio arquitectónico luminoso frente a la cordillera',
        altEn: 'Team collaborating calmly inside a sunlit courtyard studio facing Andean peaks',
      },
      {
        src: '/src/assets/images/journal_nexo_cover_1795730338109.jpg',
        captionEs: 'Oficios reales y cercanía cotidiana',
        captionEn: 'Real craft and everyday closeness',
        altEs: 'Taller de cerámica artesanal representando el enfoque cotidiano de NEXO',
        altEn: 'Artisan ceramic workshop representing everyday human warmth behind NEXO',
      },
      {
        src: '/src/assets/images/about_mobile_ecology_1796571566657.jpg',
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
      es: 'Iniciativa en construcción activa centrada en las personas y la vida cotidiana.',
      en: 'Initiative in active development centered on people and everyday life.',
    },
    summary: {
      es: 'Proyecto principal de byral en desarrollo. Sus capacidades y vistas se presentarán públicamente cuando esté listo.',
      en: 'Core byral initiative currently in progress. Its capabilities and views will be unveiled once ready.',
    },
    detail: {
      es: 'Construimos NEXO con rigor silencioso, sin adelantar pantallas ni funciones inconclusas hasta que alcance el nivel de madurez que exige su propósito.',
      en: 'We build NEXO quietly without previewing unfinished screens or premature feature lists until it reaches the maturity its purpose demands.',
    },
    techSpecs: {
      es: [
        { label: 'Etapa', value: 'Arquitectura interna' },
        { label: 'Enfoque', value: 'Vida cotidiana' },
        { label: 'Apertura', value: 'Lanzamiento reservado' },
      ],
      en: [
        { label: 'Stage', value: 'Internal build' },
        { label: 'Focus', value: 'Everyday life' },
        { label: 'Release', value: 'Quietly staged' },
      ],
    },
  },
  {
    id: 'byle',
    name: 'byle',
    route: '/projects/byle',
    websiteLabel: 'byle-lang.org',
    status: 'research',
    githubRepo: 'byral-org/byle',
    githubUrl: 'https://github.com/byral-org/byle',
    socials: [
      { platform: 'x', label: 'X / Twitter', handle: '@bylelang', url: 'https://x.com/bylelang' },
      { platform: 'discord', label: 'Comunidad Discord', handle: 'Discord', url: 'https://discord.gg/byle' },
    ],
    gallery: [
      {
        src: '/src/assets/images/eco_byle_showcase_1796575103566.jpg',
        captionEs: 'Silicio y trazado determinista',
        captionEn: 'Deterministic silicon layout',
        altEs: 'Oblea metálica fresada en aluminio negro con trazos iridiscentes violetas',
        altEn: 'Precision milled obsidian aluminum wafer architecture with subtle violet silicon pathways',
      },
      {
        src: '/src/assets/images/journal_byle_cover_1795730338262.jpg',
        captionEs: 'Regiones explícitas de memoria',
        captionEn: 'Explicit memory regions',
        altEs: 'Bloques estructurales anodizados y retícula geométrica para byle',
        altEn: 'Anodized structural metallic blocks representing byle compilation research',
      },
      {
        src: '/src/assets/images/about_craft_workspace_1796571563897.jpg',
        captionEs: 'Banco de instrumentación y compilación',
        captionEn: 'Instrumentation & compiler bench',
        altEs: 'Mesa técnica oscura con calibrador y prototipos electrónicos',
        altEn: 'Dark slate engineering bench with calipers and hardware prototypes',
      },
    ],
    layer: {
      es: 'Capa 02 · Fundamentos de sistemas',
      en: 'Layer 02 · Systems foundations',
    },
    tagline: {
      es: 'Investigación hacia un lenguaje de programación de bajo nivel con claridad estructural.',
      en: 'Research toward a low-level programming language built around structural clarity.',
    },
    summary: {
      es: 'Exploración de modelos de memoria explícitos, compilación predecible y ergonomía pensada para sistemas de largo aliento.',
      en: 'Exploring explicit memory models, predictable compilation, and ergonomics built for long-lived software.',
    },
    detail: {
      es: 'Creemos que la calidad de las interfaces comienza abajo: entender cómo se representa la memoria y cómo se expresa el cómputo sin complejidad accidental.',
      en: 'Interface quality starts at the foundation: understanding memory representation and computation without accidental complexity.',
    },
    techSpecs: {
      es: [
        { label: 'Etapa', value: 'Investigación activa' },
        { label: 'Memoria', value: 'Regiones explícitas' },
        { label: 'Compilación', value: 'Base determinista' },
      ],
      en: [
        { label: 'Stage', value: 'Active research' },
        { label: 'Memory', value: 'Explicit regions' },
        { label: 'Compile', value: 'Deterministic base' },
      ],
    },
  },
  {
    id: 'byos',
    name: 'BYOS',
    route: '/vision/byos',
    websiteLabel: 'byos.byral.io',
    status: 'future',
    githubRepo: 'byral-org/byos',
    githubUrl: 'https://github.com/byral-org/byos',
    socials: [
      { platform: 'x', label: 'X / Twitter', handle: '@byos_space', url: 'https://x.com/byos_space' },
      { platform: 'youtube', label: 'YouTube', handle: 'YouTube', url: 'https://youtube.com/@byralstudio' },
    ],
    gallery: [
      {
        src: '/src/assets/images/eco_byos_showcase_1796575104507.jpg',
        captionEs: 'Planos espaciales sin ventanas aisladas',
        captionEn: 'Spatial planes beyond app silos',
        altEs: 'Capas de vidrio ahumado y planos geométricos en suspensión con refracción violeta',
        altEn: 'Translucent smoked glass layers and hovering obsidian geometric planes with soft violet refractions',
      },
      {
        src: '/src/assets/images/journal_byos_cover_1795730338815.jpg',
        captionEs: 'Objetos tridimensionales funcionales',
        captionEn: 'Functional 3D spatial objects',
        altEs: 'Monolitos de vidrio translúcido equilibrados en profundidad espacial',
        altEn: 'Translucent glass monoliths balanced inside a quiet spatial gallery',
      },
      {
        src: '/src/assets/images/about_studio_architecture_1796571563495.jpg',
        captionEs: 'Horizonte arquitectónico sereno',
        captionEn: 'Quiet architectural horizon',
        altEs: 'Estudio minimalista de vidrio y piedra al ocaso frente a las montañas',
        altEn: 'Minimalist glass and stone studio overlooking the mountain range at twilight',
      },
    ],
    layer: {
      es: 'Capa 03 · Horizonte de interacción',
      en: 'Layer 03 · Interaction horizon',
    },
    tagline: {
      es: 'Visión futura de un sistema operativo articulado alrededor de objetos tridimensionales funcionales.',
      en: 'Future vision for an operating system structured around functional 3D spatial objects.',
    },
    summary: {
      es: 'En lugar de fragmentar el pensamiento en decenas de ventanas aisladas, imaginar un espacio coherente donde los objetos portan propósito.',
      en: 'Instead of fragmenting thought across isolated app windows, imagining a coherent space where objects carry intent.',
    },
    detail: {
      es: 'BYOS es una exploración conceptual a largo plazo. No es un sistema disponible ni un producto anunciado.',
      en: 'BYOS is a long-term conceptual exploration. It is not an available system or announced product.',
    },
    techSpecs: {
      es: [
        { label: 'Etapa', value: 'Visión futura' },
        { label: 'Metáfora', value: 'Objetos funcionales 3D' },
        { label: 'Espacio', value: 'Planos sin ventanas' },
      ],
      en: [
        { label: 'Stage', value: 'Future vision' },
        { label: 'Metaphor', value: 'Functional 3D objects' },
        { label: 'Space', value: 'Windowless planes' },
      ],
    },
  },
];

export const HERO_STAGE_DISPATCH: HeroDispatchItem[] = [
  {
    id: 'nexo-stage',
    badge: { es: 'Aviso de etapa', en: 'Stage notice' },
    headline: {
      es: 'NEXO avanza en fase interna de arquitectura — apertura pública únicamente cuando sus cimientos estén listos.',
      en: 'NEXO is advancing in quiet internal architecture — public unveiling only once its foundations are ready.',
    },
    cta: { es: 'Seguir estado de NEXO', en: 'Follow NEXO stage' },
    route: '/products/nexo',
    dateLabel: { es: 'Foco principal · 2026', en: 'Primary focus · 2026' },
  },
  {
    id: 'byle-research',
    badge: { es: 'Nota técnica', en: 'Engineering note' },
    headline: {
      es: 'Publicamos los apuntes iniciales de byle sobre regiones explícitas de memoria y compilación predecible.',
      en: 'Published early byle research notes on explicit memory regions and predictable compilation.',
    },
    cta: { es: 'Explorar byle', en: 'Explore byle' },
    route: '/projects/byle',
    dateLabel: { es: 'Investigación · Sistemas', en: 'Research · Systems' },
  },
];

export const ENGINEERING_STATUS_ITEMS: EngineeringFocusItem[] = [
  {
    projectId: 'nexo',
    name: 'NEXO',
    focus: { es: 'Arquitectura y flujos cotidianos', en: 'Core architecture & daily flows' },
    stage: { es: 'En desarrollo', en: 'In development' },
  },
  {
    projectId: 'byle',
    name: 'byle',
    focus: { es: 'Modelo de regiones sin pausas', en: 'Pause-free region memory model' },
    stage: { es: 'Investigación', en: 'Research' },
  },
  {
    projectId: 'byos',
    name: 'BYOS',
    focus: { es: 'Planos espaciales y objetos 3D', en: 'Spatial planes & 3D objects' },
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
      es: 'Cimientos de experiencia cotidiana y arquitectura reservada',
      en: 'Everyday experience foundations & quiet core architecture',
    },
    detail: {
      es: 'Construcción directa de los módulos base centrados en personas reales, evitando saturación visual y ruido algorítmico.',
      en: 'Direct construction of core modules centered on real people, free from visual clutter and algorithmic noise.',
    },
    gate: { es: 'En construcción activa', en: 'Active development' },
  },
  {
    id: 'rm-nexo-2',
    projectId: 'nexo',
    projectName: 'NEXO',
    phase: 'proximo',
    phaseLabel: { es: 'Próximo hito', en: 'Next milestone' },
    title: {
      es: 'Pruebas cerradas en Cochabamba con casos reales',
      en: 'Closed real-world field trials in Cochabamba',
    },
    detail: {
      es: 'Validación serena junto a comercios, oficios y comunidades locales antes de abrir capturas o acceso general.',
      en: 'Calm validation alongside local workshops and neighborhood communities before opening previews or public access.',
    },
    gate: { es: 'Al cerrar núcleo base', en: 'Upon core completion' },
  },
  {
    id: 'rm-byle-1',
    projectId: 'byle',
    projectName: 'byle',
    phase: 'actual',
    phaseLabel: { es: 'Etapa actual', en: 'Current stage' },
    title: {
      es: 'Especificación de arenas explícitas y trazado determinista',
      en: 'Explicit arena specification & deterministic layout',
    },
    detail: {
      es: 'Diseño de la semántica de memoria sin recolector oculto y verificación temprana de ergonomía sintáctica.',
      en: 'Designing hidden-collector-free memory semantics alongside early syntactic ergonomics verification.',
    },
    gate: { es: 'En investigación', en: 'In research' },
  },
  {
    id: 'rm-byle-2',
    projectId: 'byle',
    projectName: 'byle',
    phase: 'proximo',
    phaseLabel: { es: 'Próximo hito', en: 'Next milestone' },
    title: {
      es: 'Prototipo experimental del compilador y notas públicas',
      en: 'Experimental compiler prototype & open technical notes',
    },
    detail: {
      es: 'Publicación progresiva del repositorio base y pruebas reproducibles en entorno nativo.',
      en: 'Progressive release of the base repository and reproducible native benchmarks.',
    },
    gate: { es: 'Tras cerrar semántica', en: 'After semantics lock' },
  },
  {
    id: 'rm-byos-1',
    projectId: 'byos',
    projectName: 'BYOS',
    phase: 'horizonte',
    phaseLabel: { es: 'Horizonte largo plazo', en: 'Long-term horizon' },
    title: {
      es: 'Entorno operativo articulado en objetos tridimensionales',
      en: 'Operating environment organized around 3D objects',
    },
    detail: {
      es: 'Investigación conceptual sobre continuidad espacial sin decenas de ventanas superpuestas ni fragmentación mental.',
      en: 'Conceptual exploration of spatial continuity without overlapping window fragmentation.',
    },
    gate: { es: 'Exploración conceptual', en: 'Conceptual horizon' },
  },
];

export const PHILOSOPHY_STATEMENTS = {
  es: [
    {
      index: '01',
      statement: 'La tecnología solo tiene sentido cuando amplifica la dignidad y la conexión entre las personas.',
      note: 'Cada decisión de diseño comienza preguntando qué aporta a la vida cotidiana, no cuánto tiempo retiene la atención.',
    },
    {
      index: '02',
      statement: 'Diseñar para la humanidad implica cuidar a los seres vivos y el entorno que compartimos.',
      note: 'Software ligero, eficiente y duradero es una postura ética frente al desperdicio digital y energético.',
    },
    {
      index: '03',
      statement: 'Desde Cochabamba hacia el mundo, construimos con rigor silencioso y honestidad técnica.',
      note: 'Preferimos mostrar en qué etapa está cada idea antes que prometer resultados que aún no existen.',
    },
  ],
  en: [
    {
      index: '01',
      statement: 'Technology only matters when it strengthens dignity and real connection between people.',
      note: 'Every design choice begins by asking how it serves daily life, not how long it captures attention.',
    },
    {
      index: '02',
      statement: 'Designing for humanity means caring for living beings and the planet we share.',
      note: 'Lightweight, efficient, enduring software is an ethical stance against digital and energy waste.',
    },
    {
      index: '03',
      statement: 'From Cochabamba to the world, we build with quiet rigor and technical honesty.',
      note: 'We prefer stating the exact stage of every initiative rather than promising milestones not yet built.',
    },
  ],
};

export const CAPABILITIES_LIST = {
  es: [
    {
      index: '01',
      title: 'Diseño de interfaces y productos digitales',
      detail: 'Arquitectura de información precisa, prototipado real en código y sistemas visuales donde cada elemento cumple una función.',
    },
    {
      index: '02',
      title: 'Ingeniería de plataformas conectadas',
      detail: 'Sistemas en tiempo real, arquitecturas distribuidas y flujos interactivos diseñados con claridad y bajo consumo.',
    },
    {
      index: '03',
      title: 'Investigación en lenguajes y bajo nivel',
      detail: 'Estudio de compilación, modelos de memoria deterministas y herramientas fundamentales para software robusto.',
    },
    {
      index: '04',
      title: 'Computación espacial e interacción 3D',
      detail: 'Exploración de metáforas espaciales y objetos funcionales para imaginar el futuro de los entornos operativos.',
    },
  ],
  en: [
    {
      index: '01',
      title: 'Interface & digital product craft',
      detail: 'Precise information architecture, real code prototyping, and visual systems where every pixel has a job.',
    },
    {
      index: '02',
      title: 'Connected platform engineering',
      detail: 'Real-time systems, distributed architectures, and interactive flows shaped around clarity and low overhead.',
    },
    {
      index: '03',
      title: 'Low-level & language research',
      detail: 'Studying compilation pipelines, deterministic memory models, and foundational tooling for resilient software.',
    },
    {
      index: '04',
      title: 'Spatial computing & 3D interaction',
      detail: 'Exploring spatial metaphors and functional objects to imagine the next generation of operating environments.',
    },
  ],
};

export const CONTACT_EMAIL_PLACEHOLDER = 'hola@byral.io';
