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
    coverImage: '/src/assets/images/journal_cochabamba_cover_1795730338228.jpg',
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
            'En Cochabamba convivimos con redes comunitarias cercanas, comercios locales que sostienen barrios enteros y una relación directa con nuestro entorno natural. Esa escala humana moldea la manera en que pensamos cada proyecto en byral.',
          ],
          en: [
            'Much of modern software is designed inside bubbles detached from everyday life across most of the world. When technology starts outside traditional hubs, the first question stops being how to copy trends and becomes which real problem deserves care.',
            'In Cochabamba, we live alongside tight-knit communities, neighborhood businesses, and a direct relationship with our natural surroundings. That human scale shapes every decision inside byral.',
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
            'Nuestro compromiso es evitar promesas vacías. Preferimos trabajar en silencio sobre cimientos sólidos y compartir cada avance con su estado real.',
          ],
          en: [
            'Building from Latin America never means lowering expectations for architecture, typography, or engineering precision. On the contrary, it proves that clarity and craft can emerge anywhere.',
            'Our commitment is to avoid empty hype. We prefer working steadily on solid foundations and sharing each initiative with its honest status.',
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
      es: 'Definir los límites actuales de una plataforma en construcción es tan importante como imaginar su alcance futuro.',
      en: 'Defining the current boundaries of a platform in progress matters just as much as imagining its future reach.',
    },
    coverImage: '/src/assets/images/journal_nexo_cover_1795730338109.jpg',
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
          es: 'Construir antes de exhibir',
          en: 'Building before showcasing',
        },
        paragraphs: {
          es: [
            'NEXO nace con la intención de servir a la vida cotidiana de las personas con calma y claridad, sin convertir la atención humana en inventario publicitario ni depender de dinámicas artificiales.',
            'En lugar de publicar maquetas prematuras o adelantar módulos antes de tiempo, preferimos trabajar con rigor sobre su arquitectura y presentarlo completo cuando esté listo.',
          ],
          en: [
            'NEXO is being shaped to serve everyday human life with calm clarity, without turning human attention into ad inventory or relying on artificial retention loops.',
            'Rather than publishing premature mockups or detailing modules ahead of time, we prefer working carefully on its architecture and presenting it in full when ready.',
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
            'NEXO se encuentra actualmente en etapa de desarrollo activo. No tiene lanzamiento público ni métricas de adopción que mostrar todavía, y reservamos sus vistas y alcance definitivo para el momento en que alcance su madurez.',
            'Comunicar con honestidad evita crear expectativas falsas y nos permite sostener un estándar real de ingeniería y diseño.',
          ],
          en: [
            'NEXO is currently in active development. There is no public launch or adoption metrics yet, and we hold back its views and final scope until it reaches maturity.',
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
      es: 'byle: por qué pensar un lenguaje de bajo nivel',
      en: 'byle: why think about a low-level language',
    },
    excerpt: {
      es: 'Cuidar los recursos computacionales también es cuidar el planeta. Explorar un lenguaje propio empieza por entender la memoria y la simplicidad.',
      en: 'Respecting compute resources is also caring for the planet. Exploring a language begins with memory clarity and simplicity.',
    },
    coverImage: '/src/assets/images/journal_byle_cover_1795730338262.jpg',
    coverAlt: {
      es: 'Estudio isométrico de bloques metálicos anodizados y retículas estructurales sobre superficie oscura',
      en: 'Isometric architectural study of anodized metal blocks and precision lattice structures on dark matte surface',
    },
    coverCaption: {
      es: 'Fig. 03 — Analogía estructural de regiones contiguas de memoria sin complejidad accidental.',
      en: 'Fig. 03 — Structural analogy of contiguous memory regions without accidental complexity.',
    },
    sections: [
      {
        id: 'eficiencia-como-etica',
        heading: {
          es: 'Eficiencia como responsabilidad',
          en: 'Efficiency as responsibility',
        },
        paragraphs: {
          es: [
            'Cada capa innecesaria de abstracción consume ciclos de procesador, memoria y energía eléctrica. Cuando pensamos en software centrado en los seres vivos y el planeta, la eficiencia deja de ser un detalle técnico y se vuelve un criterio ético.',
            'byle nace como una línea de investigación para estudiar cómo expresar control de memoria y concurrencia de forma legible, sin sacrificar cercanía con el hardware.',
          ],
          en: [
            'Every unnecessary abstraction layer consumes CPU cycles, memory, and electricity. When software centers living beings and the planet, efficiency becomes an ethical criterion rather than a mere technical detail.',
            'byle is a research track studying how to express memory control and concurrency cleanly without losing proximity to hardware.',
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
            'Todo ejemplo mostrado en byral sobre byle es ilustrativo. Aún no existe un compilador público ni una especificación definitiva; estamos explorando modelos semánticos antes de fijar decisiones irreversibles.',
          ],
          en: [
            'Every example of byle shown on this site is illustrative. There is no public compiler or final specification yet; we are studying semantic models before locking in irreversible decisions.',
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
      es: 'BYOS: imaginar un sistema operativo sin apps separadas',
      en: 'BYOS: imagining an operating system without siloed apps',
    },
    excerpt: {
      es: '¿Qué pasaría si el entorno digital se organizara alrededor de objetos espaciales con propósito en lugar de íconos aislados?',
      en: 'What if digital environments organized around purposeful spatial objects instead of isolated app icons?',
    },
    coverImage: '/src/assets/images/journal_byos_cover_1795730338815.jpg',
    coverAlt: {
      es: 'Planos de vidrio esmerilado translúcido y monolitos oscuros en equilibrio espacial bajo luz cenital',
      en: 'Frosted translucent glass planes and dark matte monoliths balanced in calm gallery skylight',
    },
    coverCaption: {
      es: 'Fig. 04 — Estudio espacial de planos translúcidos y objetos funcionales independientes de ventanas clásicas.',
      en: 'Fig. 04 — Spatial study of translucent planes and purposeful objects beyond classic window stacks.',
    },
    sections: [
      {
        id: 'limites-metaf-escritorio',
        heading: {
          es: 'Más allá del escritorio de 1984',
          en: 'Beyond the 1984 desktop metaphor',
        },
        paragraphs: {
          es: [
            'Durante décadas apilamos ventanas rectangulares sobre un escritorio plano. Cada tarea nos obliga a saltar entre aplicaciones que no comparten contexto.',
            'BYOS pregunta cómo se sentiría un sistema donde un objeto tridimensional funcional representa directamente una intención: conservar memoria compartida, conversar o situarse en un mapa.',
          ],
          en: [
            'For decades we have stacked rectangular windows on a flat desktop. Every task forces context-switching between isolated applications.',
            'BYOS asks what a system feels like when a functional 3D object directly embodies an intent: holding shared files, sustaining a conversation, or orienting on a map.',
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
            'BYOS es una visión futura. Funciona como horizonte conceptual que inspira cómo diseñamos hoy las interfaces de NEXO y cómo pensamos la arquitectura de byle.',
          ],
          en: [
            'BYOS is a future vision. It serves as a conceptual compass guiding how we design NEXO interfaces today and how we think about byle architecture.',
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
    coverImage: '/src/assets/images/journal_people_cover_1795730339430.jpg',
    coverAlt: {
      es: 'Luz natural de la mañana sobre una mesa de nogal oscuro con un cuaderno abierto junto a una ventana',
      en: 'Morning daylight falling across a dark walnut desk with an open linen notebook beside a tall window',
    },
    coverCaption: {
      es: 'Fig. 05 — Claridad material y ritmo pausado como base del diseño centrado en la atención humana.',
      en: 'Fig. 05 — Material clarity and calm cadence as the baseline of human-centered design.',
    },
    sections: [
      {
        id: 'calma-y-claridad',
        heading: {
          es: 'Calma frente al ruido',
          en: 'Calm against digital noise',
        },
        paragraphs: {
          es: [
            'El software moderno suele competir por atención con notificaciones urgentes, colores estridentes y patrones diseñados para retener. En byral apostamos por interfaces serenas, contrastes legibles y jerarquías tipográficas claras.',
            'Cuando una herramienta se siente predecible y respetuosa con el teclado, el usuario recupera el control de su ritmo.',
          ],
          en: [
            'Modern software often competes for attention with urgent notifications, loud gradients, and retention traps. At byral we favor calm interfaces, legible contrast, and clear typographic hierarchy.',
            'When a tool feels predictable and keyboard-friendly, people regain control of their pace.',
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
