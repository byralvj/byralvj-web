import { Locale } from '../lib/i18n';

export interface JournalSection {
  id: string;
  heading: Record<Locale, string>;
  paragraphs: Record<Locale, string[]>;
}

export interface JournalArticle {
  slug: string;
  category: {
    id: 'philosophy' | 'product' | 'engineering' | 'design';
    es: string;
    en: string;
  };
  readTime: Record<Locale, string>;
  stageLabel: Record<Locale, string>;
  title: Record<Locale, string>;
  excerpt: Record<Locale, string>;
  coverImage: string;
  coverAlt: Record<Locale, string>;
  coverCaption: Record<Locale, string>;
  sections: JournalSection[];
}

export const JOURNAL_ARTICLES: JournalArticle[] = [
  {
    slug: 'por-que-construimos-desde-cochabamba',
    category: { id: 'philosophy', es: 'Filosofía', en: 'Philosophy' },
    readTime: { es: '4 min de lectura', en: '4 min read' },
    stageLabel: { es: 'Ensayo fundacional', en: 'Foundational essay' },
    title: {
      es: 'Por qué construimos tecnología desde Cochabamba',
      en: 'Why we build technology from Cochabamba',
    },
    excerpt: {
      es: 'La geografía no limita el criterio técnico ni la ambición ética. Construir desde Bolivia nos obliga a mirar el software desde necesidades reales.',
      en: 'Geography does not limit technical rigor or ethical ambition. Building from Bolivia keeps software grounded in real human needs.',
    },
    coverImage: '/src/assets/images/journal_cochabamba_cover_1795730338228.avif',
    coverAlt: {
      es: 'Estudio de arquitectura y madera frente a las montañas del Tunari entre niebla al amanecer en Cochabamba',
      en: 'Concrete and timber studio overlooking the misty Tunari mountains at dawn in Cochabamba',
    },
    coverCaption: {
      es: 'Fig. 01 — Perspectiva de trabajo al amanecer frente a la cordillera del Tunari, Cochabamba.',
      en: 'Fig. 01 — Dawn studio perspective facing the Tunari mountain range in Cochabamba.',
    },
    sections: [
      {
        id: 'origen-consciente',
        heading: {
          es: 'Un punto de partida distinto',
          en: 'A different starting point',
        },
        paragraphs: {
          es: [
            'Gran parte de la industria tecnológica contemporánea se diseña en burbujas desconectadas de la vida cotidiana de la mayoría del planeta. Cuando un producto nace lejos de esos centros habituales, la primera pregunta deja de ser cómo replicar tendencias y pasa a ser qué problema real merece atención.',
            'En Cochabamba convivimos con redes comunitarias cercanas, comercios locales que sostienen barrios enteros y una relación directa con nuestro entorno natural. Esa escala humana moldea la manera en que pensamos cada proyecto en ByralVJ. Nacida en Bolivia, construida para el mundo: nuestra ambición es global sin perder las raíces.',
          ],
          en: [
            'Much of modern software is designed inside bubbles detached from everyday life across most of the world. When technology starts outside traditional hubs, the first question stops being how to copy trends and becomes which real problem deserves care.',
            'In Cochabamba, we live alongside tight-knit communities, neighborhood businesses, and a direct relationship with our natural surroundings. That human scale shapes every decision inside ByralVJ. Born in Bolivia, built for the world: our ambition is global without losing our roots.',
          ],
        },
      },
      {
        id: 'criterio-internacional',
        heading: {
          es: 'Raíces locales, estándar internacional',
          en: 'Local roots, international standard',
        },
        paragraphs: {
          es: [
            'Construir desde Latinoamérica no implica bajar la exigencia de arquitectura, diseño tipográfico o precisión de ingeniería. Al contrario: exige demostrar que la claridad y el rigor pueden nacer en cualquier lugar.',
            'Nuestro compromiso es evitar promesas vacías y comunicar con honestidad de etapa: distinguimos lo que está en desarrollo, lo que investigamos y lo que imaginamos a largo plazo.',
          ],
          en: [
            'Building from Latin America never means lowering expectations for architecture, typography, or engineering precision. On the contrary, it proves that clarity and craft can emerge anywhere.',
            'Our commitment is to avoid empty hype and communicate stage honestly: we distinguish what is in development, what we research, and what we envision long term.',
          ],
        },
      },
    ],
  },
  {
    slug: 'que-es-nexo-y-que-todavia-no-es',
    category: { id: 'product', es: 'Producto', en: 'Product' },
    readTime: { es: '5 min de lectura', en: '5 min read' },
    stageLabel: { es: 'En desarrollo', en: 'In development' },
    title: {
      es: 'Qué es NEXO y qué todavía no es',
      en: 'What NEXO is, and what it is not yet',
    },
    excerpt: {
      es: 'NEXO busca conectar personas, empresas, actividades, oportunidades, productos, servicios y lugares. Definir sus límites actuales es tan importante como imaginar su alcance.',
      en: 'NEXO aims to connect people, businesses, activities, opportunities, products, services, and places. Defining its current limits matters as much as imagining its reach.',
    },
    coverImage: '/src/assets/images/journal_nexo_cover_1795730338109.avif',
    coverAlt: {
      es: 'Mesa de taller de cerámica artesanal con vasijas de gres y lino natural bajo luz de ventana',
      en: 'Artisan ceramic studio table with stoneware vessels and natural linen under soft window light',
    },
    coverCaption: {
      es: 'Fig. 02 — Oficios cotidianos y comercio local que inspiran la conexión directa dentro de NEXO.',
      en: 'Fig. 02 — Everyday workshops and local craft inspiring direct connection inside NEXO.',
    },
    sections: [
      {
        id: 'criterio-en-construccion',
        heading: {
          es: 'Una capa para conectar',
          en: 'A layer to connect',
        },
        paragraphs: {
          es: [
            'NEXO nace con la intención de conectar personas, empresas, actividades, oportunidades, productos, servicios y lugares. Su propósito es ser una capa para que los humanos conecten, no desconecten.',
            'La plataforma se organiza en dos entornos —Consumer y Business— que comparten identidad, relaciones, búsqueda, mensajería, mapas y notificaciones. El Mapa Vivo, que relaciona tiempo real, geografía e intención, es su concepto central.',
          ],
          en: [
            'NEXO aims to connect people, businesses, activities, opportunities, products, services, and places. Its purpose is to be a layer for humans to connect, not disconnect.',
            'The platform is organized into two environments —Consumer and Business— sharing identity, relationships, search, messaging, maps, and notifications. The Living Map, connecting real time, geography, and intent, is its core concept.',
          ],
        },
      },
      {
        id: 'honestidad-estado',
        heading: {
          es: 'Lo que todavía no es',
          en: 'What it is not yet',
        },
        paragraphs: {
          es: [
            'NEXO se encuentra actualmente en desarrollo. No tiene lanzamiento público ni funciones disponibles, y comenzará por una vertical y una geografía acotadas antes de ampliar cobertura.',
            'Comunicar con honestidad evita crear expectativas falsas y nos permite sostener un estándar real de ingeniería y diseño.',
          ],
          en: [
            'NEXO is currently in development. There is no public release or available feature set, and it will start with one focused vertical and geography before expanding coverage.',
            'Speaking honestly avoids false expectations and keeps us accountable to real engineering and design standards.',
          ],
        },
      },
    ],
  },
  {
    slug: 'byle-lenguaje-de-bajo-nivel',
    category: { id: 'engineering', es: 'Ingeniería', en: 'Engineering' },
    readTime: { es: '5 min de lectura', en: '5 min read' },
    stageLabel: { es: 'En investigación', en: 'In research' },
    title: {
      es: 'BYLE: explorar un lenguaje de programación propio',
      en: 'BYLE: exploring a programming language of our own',
    },
    excerpt: {
      es: 'BYLE es una iniciativa de investigación y construcción sobre sintaxis, semántica, modelo de ejecución, compiladores y herramientas. Sin afirmaciones de rendimiento sin evidencia.',
      en: 'BYLE is a research and build initiative on syntax, semantics, execution model, compilers, and tooling. No performance claims without evidence.',
    },
    coverImage: '/src/assets/images/journal_byle_cover_1795730338262.avif',
    coverAlt: {
      es: 'Estudio isométrico de bloques metálicos anodizados y retículas estructurales sobre superficie oscura',
      en: 'Isometric architectural study of anodized metal blocks and precision lattice structures on dark matte surface',
    },
    coverCaption: {
      es: 'Fig. 03 — Analogía estructural de la investigación de sintaxis, semántica y herramientas de BYLE.',
      en: 'Fig. 03 — Structural analogy of BYLE research into syntax, semantics, and tooling.',
    },
    sections: [
      {
        id: 'eficiencia-como-etica',
        heading: {
          es: 'Investigar antes de afirmar',
          en: 'Research before claiming',
        },
        paragraphs: {
          es: [
            'BYLE nace como una iniciativa de ingeniería de software para explorar un lenguaje de programación propio. Su trabajo parte de preguntas abiertas: cómo expresar instrucciones con claridad, cómo definir la semántica y qué modelo de ejecución conviene.',
            'No anunciamos ventajas de rendimiento, seguridad o eficiencia sin benchmarks comparables y reproducibles. Explorar un lenguaje exige rigor, documentación y disposición a revisar las propias hipótesis.',
          ],
          en: [
            'BYLE begins as a software engineering initiative to explore an original programming language. Its work starts from open questions: how to express instructions clearly, how to define semantics, and which execution model makes sense.',
            'We do not claim performance, safety, or efficiency advantages without comparable, reproducible benchmarks. Exploring a language requires rigor, documentation, and willingness to revise our own hypotheses.',
          ],
        },
      },
      {
        id: 'etapa-investigacion',
        heading: {
          es: 'Investigación abierta, sin sintaxis cerrada',
          en: 'Open research, without frozen syntax',
        },
        paragraphs: {
          es: [
            'Todo ejemplo mostrado en ByralVJ sobre BYLE es ilustrativo. Aún no existe un compilador público ni una especificación definitiva; exploramos sintaxis, semántica, ejecución y herramientas antes de fijar decisiones irreversibles.',
          ],
          en: [
            'Every example of BYLE shown on this site is illustrative. There is no public compiler or final specification yet; we explore syntax, semantics, execution, and tooling before locking in irreversible decisions.',
          ],
        },
      },
    ],
  },
  {
    slug: 'byos-sistema-operativo-sin-apps',
    category: { id: 'design', es: 'Diseño', en: 'Design' },
    readTime: { es: '4 min de lectura', en: '4 min read' },
    stageLabel: { es: 'Visión futura', en: 'Future vision' },
    title: {
      es: 'BYOS: imaginar un entorno computacional centrado en las personas',
      en: 'BYOS: imagining a computational environment centered on people',
    },
    excerpt: {
      es: 'BYOS es la visión futura de un sistema operativo o entorno computacional propio, con espacios de trabajo, componentes combinables y objetos digitales.',
      en: 'BYOS is the future vision for an operating system or computational environment of our own, with workspaces, combinable components, and digital objects.',
    },
    coverImage: '/src/assets/images/journal_byos_cover_1795730338815.avif',
    coverAlt: {
      es: 'Planos de vidrio esmerilado translúcido y monolitos oscuros en equilibrio espacial bajo luz cenital',
      en: 'Frosted translucent glass planes and dark matte monoliths balanced in soft gallery skylight',
    },
    coverCaption: {
      es: 'Fig. 04 — Estudio visual de objetos digitales y espacios de trabajo con representación 2D, 2.5D y 3D.',
      en: 'Fig. 04 — Visual study of digital objects and workspaces with 2D, 2.5D, and 3D representation.',
    },
    sections: [
      {
        id: 'limites-metaf-escritorio',
        heading: {
          es: 'Personas y contexto antes que ventanas',
          en: 'People and context before windows',
        },
        paragraphs: {
          es: [
            'Durante décadas organizamos el trabajo en ventanas rectangulares y aplicaciones que no comparten contexto. BYOS parte de otra pregunta: cómo se vería un entorno computacional organizado alrededor de las personas y su contexto.',
            'Explora espacios de trabajo, componentes combinables y objetos digitales con identidad, propiedades, permisos y acciones. Las representaciones 2D, 2.5D y 3D aparecen cuando aportan utilidad, y también considera la conexión entre lo físico y lo digital.',
          ],
          en: [
            'For decades we have organized work into rectangular windows and applications that do not share context. BYOS starts from another question: what would a computational environment organized around people and their context look like?',
            'It explores workspaces, combinable components, and digital objects with identity, properties, permissions, and actions. 2D, 2.5D, and 3D representations appear when they add utility, and it also considers connections between physical and digital.',
          ],
        },
      },
      {
        id: 'horizonte-largo-plazo',
        heading: {
          es: 'Una brújula, no un producto inmediato',
          en: 'A compass, not an immediate product',
        },
        paragraphs: {
          es: [
            'BYOS es una visión futura: no es un sistema operativo terminado ni un producto disponible. Avanzará mediante investigación y prototipos verificables, y funciona como horizonte de largo plazo para el resto del ecosistema.',
          ],
          en: [
            'BYOS is a future vision: it is not a finished operating system or an available product. It will advance through research and verifiable prototypes, serving as a long-term horizon for the rest of the ecosystem.',
          ],
        },
      },
    ],
  },
  {
    slug: 'disenar-con-las-personas-en-el-centro',
    category: { id: 'design', es: 'Diseño', en: 'Design' },
    readTime: { es: '4 min de lectura', en: '4 min read' },
    stageLabel: { es: 'Principios de diseño', en: 'Design principles' },
    title: {
      es: 'Diseñar con las personas en el centro',
      en: 'Designing with people at the center',
    },
    excerpt: {
      es: 'La precisión visual no es adorno: es respeto por el tiempo, la vista y la comprensión de quien está frente a la pantalla.',
      en: 'Visual precision is not ornament: it is respect for the time, attention, and comprehension of the person at the screen.',
    },
    coverImage: '/src/assets/images/journal_people_cover_1795730339430.avif',
    coverAlt: {
      es: 'Luz natural de la mañana sobre una mesa de nogal oscuro con un cuaderno abierto junto a una ventana',
      en: 'Morning daylight falling across a dark walnut desk with an open linen notebook beside a tall window',
    },
    coverCaption: {
      es: 'Fig. 05 — Claridad y jerarquía como base del diseño centrado en las personas.',
      en: 'Fig. 05 — Clarity and hierarchy as the baseline of human-centered design.',
    },
    sections: [
      {
        id: 'calma-y-claridad',
        heading: {
          es: 'Personas como protagonistas',
          en: 'People as protagonists',
        },
        paragraphs: {
          es: [
            'Las personas deben ser protagonistas de la tecnología, no recursos que compiten por atención. En ByralVJ procuramos que los productos ayuden a actuar, decidir, aprender y colaborar, con autonomía, privacidad y control.',
            'Una jerarquía clara, el respeto al teclado y la reducción de ruido visual son formas concretas de cuidar el tiempo y la comprensión de quien usa una herramienta.',
          ],
          en: [
            'People should be protagonists of technology, not resources competing for attention. At ByralVJ we aim for products that help people act, decide, learn, and collaborate, with autonomy, privacy, and control.',
            'Clear hierarchy, keyboard respect, and reduced visual noise are concrete ways to care for people’s time and understanding.',
          ],
        },
      },
      {
        id: 'accesibilidad-real',
        heading: {
          es: 'Accesibilidad como línea base',
          en: 'Accessibility as baseline',
        },
        paragraphs: {
          es: [
            'Respetar la reducción de movimiento, cuidar el foco de teclado y estructurar contenido comprensible no son mejoras posteriores: definen desde el primer trazo si un producto sirve a la humanidad o solo a unos pocos.',
          ],
          en: [
            'Respecting reduced motion, maintaining visible keyboard focus, and writing clear structure are not afterthoughts: they determine from day one whether software serves humanity or only a narrow few.',
          ],
        },
      },
    ],
  },
];
