import { Locale } from '../lib/i18n';

export type CareerCategory =
  | 'engineering'
  | 'finance'
  | 'marketing'
  | 'operations'
  | 'legal'
  | 'design'
  | 'media';

export interface CareerRole {
  id: string;
  code: string;
  category: CareerCategory;
  departmentLabel: Record<Locale, string>;
  title: Record<Locale, string>;
  projectFocus: string;
  modality: Record<Locale, string>;
  location: Record<Locale, string>;
  summary: Record<Locale, string>;
  tools: string[];
  responsibilities: Record<Locale, string[]>;
  requirements: Record<Locale, string[]>;
  offering: Record<Locale, string[]>;
  samplePitch: Record<Locale, string>;
}

/**
 * Convocatorias base de BYRALVJ editables según el crecimiento del estudio y empresa.
 * Modifica, añade o actualiza este listado para reflejar los puestos activos en /careers y el carrusel de /contact.
 */
export const CAREER_OPEN_ROLES: CareerRole[] = [
  {
    id: 'fullstack-developer',
    code: '01',
    category: 'engineering',
    departmentLabel: {
      es: 'Ingeniería & Software',
      en: 'Software Engineering',
    },
    title: {
      es: 'Desarrollador/a Full-Stack',
      en: 'Full-Stack Developer',
    },
    projectFocus: 'NEXO · Web & APIs',
    modality: {
      es: 'Tiempo completo',
      en: 'Full-time',
    },
    location: {
      es: 'Cochabamba / Remoto',
      en: 'Cochabamba / Remote',
    },
    summary: {
      es: 'Construcción integral de aplicaciones web, móviles y servicios backend escalables que sostienen los productos principales de BYRALVJ desde la interfaz hasta la base de datos.',
      en: 'End-to-end engineering across responsive interfaces, APIs, and resilient data layers powering BYRALVJ’s flagship digital products.',
    },
    tools: ['TypeScript', 'React / Next', 'Node.js', 'PostgreSQL', 'APIs REST'],
    responsibilities: {
      es: [
        'Desarrollar interfaces rápidas y accesibles conectadas a servicios backend seguros y bien estructurados.',
        'Modelar bases de datos, endpoints, autenticación y flujos de negocio críticos sin deuda técnica innecesaria.',
        'Llevar funcionalidades completas desde diseño técnico hasta despliegue, pruebas y monitoreo continuo.',
      ],
      en: [
        'Build fast, accessible frontend interfaces tightly integrated with secure, reliable backend services.',
        'Architect database schemas, APIs, authentication, and core product flows with clean maintainability.',
        'Own features end-to-end from technical specification to deployment, testing, and observability.',
      ],
    },
    requirements: {
      es: [
        'Dominio práctico de TypeScript, React y entornos backend (Node.js, Go, Python o equivalentes) con SQL.',
        'Criterio de ingeniería para escribir código claro, seguro y orientado a rendimiento real.',
        'Mentalidad resolutiva para iterar rápido junto a producto y asumir propiedad sobre lo que entregas.',
      ],
      en: [
        'Hands-on mastery of TypeScript, React, backend runtimes (Node.js, Go, or Python), and relational SQL.',
        'Strong engineering judgment for clean architecture, security, and real-world latency.',
        'Ownership mindset to collaborate closely with design and ship reliable iterations fast.',
      ],
    },
    offering: {
      es: [
        'Impacto directo en la arquitectura central de productos tecnológicos propios con proyección internacional.',
        'Autonomía técnica, metas claras y cero burocracia innecesaria.',
        'Crecimiento directo hacia roles de liderazgo técnico conforme escala la empresa.',
      ],
      en: [
        'Direct ownership of core architecture in original products with international reach.',
        'High technical autonomy, clear objectives, and zero unnecessary bureaucracy.',
        'Clear trajectory toward technical leadership as the company scales.',
      ],
    },
    samplePitch: {
      es: 'Hola equipo BYRALVJ, postulo a la convocatoria de Desarrollador/a Full-Stack. Tengo experiencia construyendo aplicaciones completas en frontend y backend y quiero aportar mi capacidad técnica en NEXO y sus próximos productos.',
      en: 'Hello BYRALVJ team, I am applying for the Full-Stack Developer opening. I build end-to-end web products across frontend and backend and want to help ship NEXO and upcoming releases.',
    },
  },
  {
    id: 'finance-accounting',
    code: '02',
    category: 'finance',
    departmentLabel: {
      es: 'Finanzas & Contabilidad',
      en: 'Finance & Accounting',
    },
    title: {
      es: 'Especialista en Finanzas & Contabilidad',
      en: 'Finance & Accounting Specialist',
    },
    projectFocus: 'BYRALVJ Corp · Tesorería & Estrategia',
    modality: {
      es: 'Tiempo completo / Híbrido',
      en: 'Full-time / Hybrid',
    },
    location: {
      es: 'Cochabamba, Bolivia',
      en: 'Cochabamba, Bolivia',
    },
    summary: {
      es: 'Orden financiero, control contable, presupuestos y proyecciones económicas para que BYRALVJ crezca con solidez, rentabilidad y transparencia en cada etapa.',
      en: 'Financial discipline, accounting controls, budgeting, and forecasting to ensure sustainable growth and capital clarity across every stage.',
    },
    tools: ['Flujo de caja', 'Balances', 'Presupuestos', 'Normativa tributaria', 'KPIs'],
    responsibilities: {
      es: [
        'Gestionar registros contables, conciliaciones, obligaciones tributarias y control ordenado de ingresos y egresos.',
        'Elaborar presupuestos por proyecto, proyecciones de flujo de caja y reportes financieros claros para dirección.',
        'Evaluar costos operativos, estructura de precios y viabilidad financiera de nuevas líneas de negocio.',
      ],
      en: [
        'Oversee general accounting, reconciliations, tax compliance, and disciplined expense tracking.',
        'Prepare project budgets, cash-flow forecasts, and executive financial reports for leadership.',
        'Analyze unit economics, pricing models, and financial feasibility for new company initiatives.',
      ],
    },
    requirements: {
      es: [
        'Formación en Contaduría Pública, Finanzas, Economía o carreras afines con experiencia real en gestión.',
        'Manejo riguroso de estados financieros, normativa fiscal local y herramientas de análisis numérico.',
        'Ética impecable, mentalidad estratégica y capacidad para traducir números en decisiones concretas.',
      ],
      en: [
        'Degree in Accounting, Finance, or Economics with practical operational finance experience.',
        'Rigorous command of financial statements, local tax regulations, and modeling tools.',
        'High integrity and strategic clarity to turn numbers into actionable leadership decisions.',
      ],
    },
    offering: {
      es: [
        'Posición estratégica clave junto a dirección general para estructurar el crecimiento financiero de la empresa.',
        'Entorno moderno donde las finanzas impulsan decisiones inteligentes en tecnología.',
        'Estabilidad y proyección hacia Gerencia Financiera (CFO track).',
      ],
      en: [
        'Strategic seat alongside leadership shaping the company’s financial architecture.',
        'Modern tech-forward culture where finance drives smart product decisions.',
        'Clear growth path toward Head of Finance as operations expand.',
      ],
    },
    samplePitch: {
      es: 'Hola equipo BYRALVJ, me postulo al área de Finanzas y Contabilidad. Cuento con experiencia en control contable, flujo de caja y planificación financiera, y busco aportar solidez numérica al crecimiento de la empresa.',
      en: 'Hello BYRALVJ team, I am applying for the Finance & Accounting role. I bring experience in accounting control, cash-flow modeling, and financial planning to support the company’s expansion.',
    },
  },
  {
    id: 'marketing-growth',
    code: '03',
    category: 'marketing',
    departmentLabel: {
      es: 'Marketing & Crecimiento',
      en: 'Marketing & Growth',
    },
    title: {
      es: 'Estratega de Marketing Digital & Crecimiento',
      en: 'Digital Marketing & Growth Strategist',
    },
    projectFocus: 'BYRALVJ · NEXO · Posicionamiento',
    modality: {
      es: 'Tiempo completo',
      en: 'Full-time',
    },
    location: {
      es: 'Cochabamba / Remoto',
      en: 'Cochabamba / Remote',
    },
    summary: {
      es: 'Diseño y ejecución de campañas, posicionamiento de marca, embudos de adquisición y narrativa comercial para convertir tecnología sólida en adopción masiva.',
      en: 'Strategic campaigns, brand positioning, acquisition funnels, and go-to-market execution turning great technology into measurable adoption.',
    },
    tools: ['Go-To-Market', 'Meta / Google Ads', 'Analítica', 'Copywriting', 'CRM'],
    responsibilities: {
      es: [
        'Planificar lanzamientos de productos, campañas digitales multicanal y estrategias de posicionamiento orgánico y pagado.',
        'Analizar métricas reales de conversión, retención y costo de adquisición para optimizar cada inversión.',
        'Coordinar con diseño y video para producir mensajes persuasivos con identidad consistente y alto impacto.',
      ],
      en: [
        'Plan product launches, multi-channel digital campaigns, and organic/paid growth programs.',
        'Track conversion, retention, and acquisition metrics to continuously sharpen campaign ROI.',
        'Partner with design and video teams to deliver persuasive messaging with brand consistency.',
      ],
    },
    requirements: {
      es: [
        'Experiencia comprobable liderando campañas digitales, crecimiento de marca o lanzamientos de producto.',
        'Dominio conjunto de creatividad estratégica (copy/propuesta de valor) y lectura analítica de datos.',
        'Iniciativa comercial, ambición de resultados y comprensión del ecosistema digital actual.',
      ],
      en: [
        'Proven experience running digital campaigns, brand growth, or product launches.',
        'Strong blend of strategic storytelling/copywriting and analytical performance tracking.',
        'Commercial drive, outcome focus, and fluency in modern digital acquisition channels.',
      ],
    },
    offering: {
      es: [
        'Liderazgo creativo y estratégico para posicionar marcas tecnológicas desde su lanzamiento.',
        'Presupuesto e insumos audiovisuales propios de estudio para campañas de nivel superior.',
        'Crecimiento ligado directamente al impacto y expansión de mercado de BYRALVJ.',
      ],
      en: [
        'Strategic ownership over positioning technology brands from launch onward.',
        'Dedicated in-house design and video backing for standout campaigns.',
        'Growth trajectory tied directly to measurable market expansion.',
      ],
    },
    samplePitch: {
      es: 'Hola BYRALVJ, quiero postular a Marketing y Crecimiento. Tengo experiencia creando estrategias digitales, campañas de adquisición y posicionamiento de marca orientado a resultados medibles.',
      en: 'Hello BYRALVJ, I would like to apply for Marketing & Growth. I have hands-on experience designing digital acquisition campaigns and building high-conviction brand positioning.',
    },
  },
  {
    id: 'business-administration',
    code: '04',
    category: 'operations',
    departmentLabel: {
      es: 'Administración & Operaciones',
      en: 'Business Admin & Operations',
    },
    title: {
      es: 'Administración de Empresas & Operaciones',
      en: 'Business Administration & Operations',
    },
    projectFocus: 'BYRALVJ · Gestión & Alianzas',
    modality: {
      es: 'Tiempo completo',
      en: 'Full-time',
    },
    location: {
      es: 'Cochabamba, Bolivia',
      en: 'Cochabamba, Bolivia',
    },
    summary: {
      es: 'Organización operativa, coordinación de equipos, procesos internos, proveedores y alianzas comerciales para multiplicar la capacidad de ejecución de la empresa.',
      en: 'Operational backbone, cross-team coordination, internal processes, vendor relationships, and partner management scaling execution speed.',
    },
    tools: ['Procesos SOP', 'Gestión operativa', 'Alianzas B2B', 'Planificación', 'KPIs'],
    responsibilities: {
      es: [
        'Estructurar procesos administrativos, cronogramas operativos y seguimiento efectivo de metas por área.',
        'Gestionar relaciones con aliados estratégicos, clientes empresariales, proveedores y contrataciones.',
        'Detectar cuellos de botella en la operación diaria y proponer sistemas prácticos que den velocidad al equipo.',
      ],
      en: [
        'Establish administrative workflows, operating rhythms, and cross-functional goal tracking.',
        'Manage strategic partners, enterprise relationships, vendors, and onboarding logistics.',
        'Identify operational bottlenecks early and implement lean systems that keep teams moving.',
      ],
    },
    requirements: {
      es: [
        'Formación en Administración de Empresas, Ingeniería Comercial, Industrial o experiencia equivalente.',
        'Capacidad sobresaliente de organización, negociación, liderazgo cercano y resolución práctica.',
        'Visión empresarial para equilibrar agilidad de startup con orden administrativo profesional.',
      ],
      en: [
        'Background in Business Administration, Commercial Engineering, or operational management.',
        'Exceptional organization, negotiation, and practical problem-solving capability.',
        'Business acumen balancing startup agility with disciplined administrative execution.',
      ],
    },
    offering: {
      es: [
        'Rol central articulando todas las áreas de la empresa junto a dirección fundadora.',
        'Autonomía real para diseñar la estructura operativa de una empresa tecnológica en expansión.',
        'Desarrollo directo hacia Dirección de Operaciones.',
      ],
      en: [
        'Central operational seat connecting every department alongside founding leadership.',
        'Real authority to shape operational systems at an expanding technology company.',
        'Direct growth path toward Head of Operations.',
      ],
    },
    samplePitch: {
      es: 'Hola equipo BYRALVJ, postulo al puesto de Administración de Empresas y Operaciones. Me especializo en ordenar procesos, coordinar equipos y gestionar alianzas para escalar proyectos con eficiencia.',
      en: 'Hello BYRALVJ team, I am applying for Business Administration & Operations. I specialize in structuring workflows, coordinating teams, and driving partner execution.',
    },
  },
  {
    id: 'legal-corporate-counsel',
    code: '05',
    category: 'legal',
    departmentLabel: {
      es: 'Derecho & Legal Tech',
      en: 'Law & Corporate Legal',
    },
    title: {
      es: 'Asesoría Legal & Derecho Corporativo / Tecnológico',
      en: 'Corporate & Technology Legal Counsel',
    },
    projectFocus: 'BYRALVJ · Propiedad Intelectual & Contratos',
    modality: {
      es: 'Medio tiempo / Asesoría fija',
      en: 'Part-time / Retainer',
    },
    location: {
      es: 'Cochabamba / Híbrido',
      en: 'Cochabamba / Hybrid',
    },
    summary: {
      es: 'Blindaje jurídico en contratos comerciales y laborales, registro de marca, propiedad intelectual de software, privacidad de datos y cumplimiento corporativo.',
      en: 'Legal architecture covering commercial & employment contracts, IP/trademark protection, software licensing, data privacy, and corporate compliance.',
    },
    tools: ['Contratos', 'Propiedad Intelectual', 'Derecho Laboral', 'Privacidad', 'Societario'],
    responsibilities: {
      es: [
        'Redactar y revisar contratos con clientes, socios estratégicos, proveedores, colaboradores y talento.',
        'Proteger activos de propiedad intelectual, marcas, licencias de código y términos legales de productos digitales.',
        'Asesorar preventivamente en normativa societaria, laboral y de protección de datos personales.',
      ],
      en: [
        'Draft and negotiate commercial, vendor, partner, and employment/contractor agreements.',
        'Protect BYRALVJ trademarks, software IP, licensing frameworks, and digital product terms.',
        'Advise proactively on corporate governance, labor law, and data protection standards.',
      ],
    },
    requirements: {
      es: [
        'Título en Derecho (Abogado/a) con enfoque en derecho corporativo, contractual, propiedad intelectual o tecnología.',
        'Criterio ágil y preventivo: soluciones jurídicas claras que viabilizan negocios sin frenar la innovación.',
        'Experiencia redactando contratos modernos para empresas de servicios, software o comercio digital.',
      ],
      en: [
        'Law degree with specialization or proven focus in corporate, commercial, IP, or tech law.',
        'Pragmatic, preventative counsel that enables innovation and clear deal structuring.',
        'Experience drafting agreements for software, digital platforms, or modern enterprises.',
      ],
    },
    offering: {
      es: [
        'Participación en un campo de alto crecimiento: derecho corporativo aplicado a tecnología y propiedad intelectual.',
        'Relación directa con dirección para estructurar acuerdos estratégicos y expansión regional.',
        'Modalidad flexible adaptable a evolución hacia jefatura legal interna.',
      ],
      en: [
        'High-impact work at the intersection of corporate law, IP, and modern software.',
        'Direct partnership with leadership on strategic agreements and regional scaling.',
        'Flexible retainer or in-house path as legal complexity grows.',
      ],
    },
    samplePitch: {
      es: 'Hola BYRALVJ, postulo al área Legal y Derecho Corporativo. Puedo apoyar en redacción contractual, protección de propiedad intelectual, términos de productos digitales y cumplimiento normativo.',
      en: 'Hello BYRALVJ, I am applying for the Corporate & Tech Legal Counsel track. I can support contract drafting, IP protection, product terms, and corporate compliance.',
    },
  },
  {
    id: 'product-designer',
    code: '06',
    category: 'design',
    departmentLabel: {
      es: 'Diseño de Producto',
      en: 'Product Design',
    },
    title: {
      es: 'Diseñador/a de Producto UI/UX',
      en: 'Product & UI/UX Designer',
    },
    projectFocus: 'NEXO · Web & Móvil',
    modality: {
      es: 'Tiempo completo',
      en: 'Full-time',
    },
    location: {
      es: 'Cochabamba / Remoto',
      en: 'Cochabamba / Remote',
    },
    summary: {
      es: 'Arquitectura visual de interfaces claras, accesibles y memorables para web y móvil, uniendo criterio estético de primer nivel con usabilidad sin fricción.',
      en: 'Crafting clear, accessible, high-precision interfaces across web and mobile where visual identity meets effortless usability.',
    },
    tools: ['Figma', 'Design Systems', 'Prototipado', 'UI Móvil', 'Motion UI'],
    responsibilities: {
      es: [
        'Transformar necesidades complejas de usuarios en flujos digitales intuitivos y visualmente sobresalientes.',
        'Construir sistemas de diseño escalables, prototipos navegables y micro-interacciones cuidadas al detalle.',
        'Trabajar hombro a hombro con ingeniería Full-Stack para asegurar fidelidad visual absoluta en producción.',
      ],
      en: [
        'Translate complex user workflows into clear, intuitive, visually refined product experiences.',
        'Maintain scalable design systems, interactive prototypes, and purposeful micro-interactions.',
        'Partner tightly with Full-Stack engineering to preserve craft down to production pixels.',
      ],
    },
    requirements: {
      es: [
        'Portafolio sólido con proyectos web o móviles que demuestren criterio tipográfico, jerarquía y limpieza.',
        'Dominio experto de Figma, diseño responsivo y validación temprana con usuarios.',
        'Obsesión constructiva por el detalle y sensibilidad hacia la identidad visual de BYRALVJ.',
      ],
      en: [
        'Strong portfolio across web or mobile demonstrating typographic clarity and layout discipline.',
        'Expert command of Figma, responsive systems, and practical usability testing.',
        'High craft standards and sensitivity to modern product aesthetics.',
      ],
    },
    offering: {
      es: [
        'Cultura donde el diseño manda en la experiencia del producto y no es un retoque final.',
        'Libertad para elevar el estándar visual de software creado desde Latinoamérica.',
        'Colaboración directa en productos insignia desde el concepto hasta el lanzamiento.',
      ],
      en: [
        'A product culture where design shapes core architecture rather than surface polish.',
        'Freedom to set an uncompromising visual bar for software built from Latin America.',
        'Close collaboration on flagship releases from early concept to launch.',
      ],
    },
    samplePitch: {
      es: 'Hola equipo BYRALVJ, postulo como Diseñador/a de Producto UI/UX. Comparto mi portafolio y quiero aportar sistemas visuales claros, prototipos interactivos y criterio de interfaz en sus productos.',
      en: 'Hello BYRALVJ team, I am applying for the Product & UI/UX Designer opening. I would love to bring design systems, prototypes, and high-craft interfaces to your flagship apps.',
    },
  },
  {
    id: 'video-editor',
    code: '07',
    category: 'media',
    departmentLabel: {
      es: 'Audiovisual & Motion',
      en: 'Video & Motion',
    },
    title: {
      es: 'Editor/a de Video & Motion Storytelling',
      en: 'Video Editor & Motion Storyteller',
    },
    projectFocus: 'BYRALVJ · Lanzamientos & Marca',
    modality: {
      es: 'Tiempo completo / Proyecto',
      en: 'Full-time / Project',
    },
    location: {
      es: 'Híbrido o Remoto',
      en: 'Hybrid or Remote',
    },
    summary: {
      es: 'Narrativa audiovisual cinematográfica, demos dinámicas de software y gráficos en movimiento 2D para comunicar nuestros productos con fuerza y elegancia.',
      en: 'Cinematic product storytelling, crisp UI motion walkthroughs, and 2D graphics presenting BYRALVJ launches with unmistakable polish.',
    },
    tools: ['DaVinci Resolve', 'After Effects', 'Premiere Pro', 'Motion 2D', 'Diseño Sonoro'],
    responsibilities: {
      es: [
        'Producir videos de lanzamiento, piezas para redes, cápsulas documentales y demostraciones de producto.',
        'Diseñar motion graphics 2D limpios que expliquen tecnología compleja de manera visual y atractiva.',
        'Elevar la calidad sonora, el ritmo narrativo y el tratamiento de color acorde al ADN de BYRALVJ.',
      ],
      en: [
        'Edit launch films, social showcases, founder stories, and crisp software walkthroughs.',
        'Craft sleek 2D motion graphics that make technical capabilities effortless to grasp.',
        'Polish sound design, pacing, and color grading aligned with BYRALVJ’s visual identity.',
      ],
    },
    requirements: {
      es: [
        'Portafolio o reel que evidencie edición limpia, ritmo moderno y manejo sólido de tipografía en movimiento.',
        'Dominio de After Effects, DaVinci Resolve o Premiere Pro con criterio estético propio.',
        'Capacidad para proponer ideas visuales desde un guion breve hasta el corte final.',
      ],
      en: [
        'Reel demonstrating modern pacing, clean motion typography, and strong visual taste.',
        'Proficiency with After Effects, DaVinci Resolve, or Premiere Pro.',
        'Ability to turn rough product concepts into compelling visual narratives.',
      ],
    },
    offering: {
      es: [
        'Espacio creativo de alto nivel para construir campañas y videos memorables de marca.',
        'Trabajo integrado junto a marketing y diseño en cada lanzamiento estratégico.',
        'Modalidad flexible con crédito visible y proyectos de alto impacto visual.',
      ],
      en: [
        'Creative autonomy to direct memorable launch films and motion campaigns.',
        'Close collaboration with marketing and design across every release.',
        'Flexible structure with visible credit on flagship visual work.',
      ],
    },
    samplePitch: {
      es: 'Hola BYRALVJ, quiero postular como Editor/a de Video y Motion Storytelling. Tengo experiencia editando piezas de marca y motion graphics para tecnología, y comparto mi reel para colaborar con ustedes.',
      en: 'Hello BYRALVJ, I am applying as Video Editor & Motion Storyteller. I specialize in product films and 2D motion graphics and am sharing my reel to collaborate on your upcoming launches.',
    },
  },
];
