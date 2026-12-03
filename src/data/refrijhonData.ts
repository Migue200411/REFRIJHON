import {
  AssistantAnswers,
  AssistantDurationId,
  AssistantEquipmentId,
  AssistantLastMaintenanceId,
  AssistantProblemId,
  AssistantRecommendation,
  BusinessConfig,
  CalculatorInput,
  CalculatorResult,
  CareTip,
  FAQItem,
  ServiceId,
  ServiceItem,
} from '../types/refrijhon';

export const OFFICIAL_COMPANY_CONFIG: BusinessConfig = {
  companyName: 'REFRIJHON',
  sector: 'Aires acondicionados y refrigeración',
  specialty: 'Equipos minisplit',
  slogan: 'Su mejor elección',
  phoneDisplay: '301 520 2492',
  whatsappDigits: '573015202492',
  email: 'refrijhon@outlook.es',
  instagramHandle: '@refrijhon_aires_acondicionado',
  instagramUrl: 'https://www.instagram.com/refrijhon_aires_acondicionado/',
  logoPath: '/assets/aistudio/image_5c4ace14.png',
  physicalAddress: '',
  coverageArea: '',
  schedule: '',
};

export const HERO_STUDIO_IMAGE = {
  src: '/src/assets/images/hero_minisplit_studio_1796325427241.jpg',
  alt: 'Equipo de aire acondicionado minisplit blanco de diseño moderno',
};

export const HERO_LIFESTYLE_IMAGE = {
  src: '/src/assets/images/hero_minisplit_living_1796323270445.jpg',
  alt: 'Espacio moderno climatizado con equipo minisplit',
};

export const SERVICES_CATALOG: ServiceItem[] = [
  {
    id: 'mantenimiento-preventivo',
    slug: 'mantenimiento',
    number: '01',
    title: 'Mantenimiento preventivo',
    shortTitle: 'Mantenimiento preventivo',
    description:
      'Cuidado periódico de funcionamiento general, drenaje, flujo de aire y componentes para conservar el confort de tu espacio.',
    longDescription:
      'El mantenimiento preventivo ayuda a conservar el desempeño del aire acondicionado, reducir esfuerzos innecesarios del equipo y detectar suciedad o desajustes a tiempo antes de que afecten tu comodidad diaria.',
    benefits: [
      'Favorece una sensación de frescura y caudal de aire constante.',
      'Ayuda a cuidar el consumo eléctrico evitando sobreesfuerzo del sistema.',
      'Previene obstrucciones de drenaje y paradas inesperadas.',
    ],
    idealWhen: [
      'El equipo lleva varios meses de uso continuo sin una revisión general.',
      'Deseas preparar tu aire acondicionado antes de temporadas de mayor calor.',
      'Buscas prolongar el buen estado de tus unidades minisplit.',
    ],
    kicker: 'Cuidado periódico · Consulta disponibilidad',
    image: '/src/assets/images/service_mantenimiento_preventivo_1796323271543.jpg',
    imageAlt: 'Mantenimiento preventivo de equipo minisplit',
    iconName: 'ShieldCheck',
  },
  {
    id: 'instalacion-minisplits',
    slug: 'instalacion',
    number: '02',
    title: 'Instalación de minisplits',
    shortTitle: 'Instalación de minisplits',
    description:
      'Montaje ordenado de la unidad interior y exterior, nivelación, desagüe y puesta en marcha cuidando la estética de cada ambiente.',
    longDescription:
      'Una instalación bien planificada define la eficiencia, el nivel de ruido y la durabilidad de un equipo minisplit. Consulta disponibilidad para evaluar el punto de montaje, fijación segura, conexión entre unidades y pruebas iniciales.',
    benefits: [
      'Ubicación pensada para distribuir el aire frío de manera uniforme.',
      'Desagüe bien nivelado para evitar goteos o humedades.',
      'Integración limpia acorde con el diseño de tu habitación o local.',
    ],
    idealWhen: [
      'Adquiriste un equipo minisplit nuevo y buscas una instalación ordenada.',
      'Necesitas reubicar un equipo existente hacia otro ambiente.',
      'Quieres definir previamente el punto eléctrico y de drenaje adecuado.',
    ],
    kicker: 'Especialidad minisplit · Solicita información',
    image: '/src/assets/images/service_instalacion_minisplit_1796323270645.jpg',
    imageAlt: 'Instalación de equipo minisplit en pared interior',
    iconName: 'Wrench',
  },
  {
    id: 'diagnostico-reparacion',
    slug: 'diagnostico-reparacion',
    number: '03',
    title: 'Diagnóstico y reparación',
    shortTitle: 'Diagnóstico y reparación',
    description:
      'Evaluación directa cuando el equipo no enfría, gotea agua, emite ruidos poco habituales o presenta novedades de funcionamiento.',
    longDescription:
      'Cuando un aire acondicionado cambia su comportamiento habitual, una evaluación ordenada permite identificar el origen de la novedad y revisar alternativas claras de solución antes de intervenir.',
    benefits: [
      'Revisión directa del comportamiento de las unidades interior y exterior.',
      'Explicación clara de la situación encontrada y pasos recomendados.',
      'Atención responsable sin suposiciones ni improvisaciones.',
    ],
    idealWhen: [
      'El equipo enciende pero el aire sale tibio o tarda en enfriar.',
      'Se escuchan vibraciones o ruidos inusuales durante el uso.',
      'El equipo presenta goteo continuo o interrupciones al encender.',
    ],
    kicker: 'Evaluación directa · Consulta disponibilidad',
    image: '/src/assets/images/service_diagnostico_reparacion_1796323271795.jpg',
    imageAlt: 'Revisión técnica de unidad condensadora exterior',
    iconName: 'Activity',
  },
  {
    id: 'limpieza-equipos',
    slug: 'limpieza',
    number: '04',
    title: 'Limpieza de equipos',
    shortTitle: 'Limpieza de equipos',
    description:
      'Higienización de filtros, serpentín, turbina y bandeja de drenaje para disfrutar de un aire más limpio y sin malos olores.',
    longDescription:
      'El uso diario acumula polvo y humedad dentro de la unidad interior. Una limpieza cuidadosa libera el paso del aire, remueve residuos internos y contribuye a un ambiente más fresco y agradable.',
    benefits: [
      'Ayuda a eliminar olores de humedad o polvo al encender el equipo.',
      'Mejora la circulación de aire a través de la turbina y los filtros.',
      'Previene taponamientos en la bandeja y manguera de desagüe.',
    ],
    idealWhen: [
      'Percibes olor a humedad o polvo al poner en marcha el equipo.',
      'El chorro de aire se siente reducido o los filtros se ensucian rápido.',
      'Deseas mantener una mejor higiene del aire en dormitorios u oficinas.',
    ],
    kicker: 'Higiene del aire · Solicita información',
    image: '/src/assets/images/service_limpieza_equipos_1796323272187.jpg',
    imageAlt: 'Limpieza profunda de unidad minisplit interior',
    iconName: 'Sparkles',
  },
  {
    id: 'asesoria-climatizacion',
    slug: 'asesoria',
    number: '05',
    title: 'Asesoría en climatización',
    shortTitle: 'Asesoría en climatización',
    description:
      'Orientación personalizada sobre capacidad en BTU/h, tipo de equipo y ubicación recomendada según las características de tu espacio.',
    longDescription:
      'Elegir la capacidad adecuada evita consumos innecesarios y asegura un confort real. Recibe asesoría personalizada de REFRIJHON antes de comprar o ubicar un aire acondicionado en tu hogar, oficina o local.',
    benefits: [
      'Orientación acorde al tamaño del área, altura y exposición solar.',
      'Claridad sobre rangos de BTU/h y ubicación conveniente del equipo.',
      'Acompañamiento previo para planificar una instalación limpia.',
    ],
    idealWhen: [
      'Vas a adquirir un minisplit y quieres orientarte sobre la capacidad ideal.',
      'Estás remodelando un espacio y necesitas definir puntos de ubicación.',
      'Buscas resolver dudas antes de invertir en climatización.',
    ],
    kicker: 'Orientación previa · Recibe asesoría personalizada',
    image: '/src/assets/images/service_asesoria_climatizacion_1796323273667.jpg',
    imageAlt: 'Asesoría para selección y ubicación de aire acondicionado',
    iconName: 'Compass',
  },
];

export const ASSISTANT_EQUIPMENT_OPTIONS: Array<{
  id: AssistantEquipmentId;
  label: string;
  detail: string;
}> = [
  {
    id: 'minisplit',
    label: 'Minisplit',
    detail: 'Unidad de pared interior con condensadora exterior.',
  },
  {
    id: 'ventana',
    label: 'Aire de ventana',
    detail: 'Equipo compacto instalado directamente en muro o marco.',
  },
  {
    id: 'portatil',
    label: 'Aire portátil',
    detail: 'Unidad móvil con ducto flexible hacia el exterior.',
  },
  {
    id: 'piso-techo',
    label: 'Piso-techo',
    detail: 'Equipo de mayor formato para salones, oficinas o locales.',
  },
  {
    id: 'no-seguro',
    label: 'No estoy seguro',
    detail: 'Te ayudamos a identificarlo al conversar por WhatsApp.',
  },
];

export const ASSISTANT_PROBLEM_OPTIONS: Array<{
  id: AssistantProblemId;
  label: string;
  hint: string;
}> = [
  {
    id: 'no-enfria',
    label: 'No enfría',
    hint: 'El equipo enciende pero el aire sale tibio o no climatiza bien.',
  },
  {
    id: 'gotea-agua',
    label: 'Gotea agua',
    hint: 'Presenta escurrimiento o caída de agua en la unidad interior.',
  },
  {
    id: 'ruidos-extranos',
    label: 'Produce ruidos',
    hint: 'Se perciben vibraciones, zumbidos o golpeteos inusuales.',
  },
  {
    id: 'malos-olores',
    label: 'Presenta malos olores',
    hint: 'Sale olor a humedad o polvo al encender el ventilador.',
  },
  {
    id: 'necesita-mantenimiento',
    label: 'Necesita mantenimiento',
    hint: 'Requiere limpieza general y chequeo preventivo periódico.',
  },
  {
    id: 'otra-situacion',
    label: 'Otro problema',
    hint: 'Instalación nueva, fallas de encendido o consulta puntual.',
  },
];

export const ASSISTANT_DURATION_OPTIONS: Array<{
  id: AssistantDurationId;
  label: string;
  detail: string;
}> = [
  {
    id: 'hoy-reciente',
    label: 'Hoy o hace pocos días',
    detail: 'Es una novedad reciente o repentina.',
  },
  {
    id: 'semanas',
    label: 'Entre 1 y 3 semanas',
    detail: 'Se ha venido notando de manera progresiva.',
  },
  {
    id: 'mas-de-un-mes',
    label: 'Más de un mes',
    detail: 'Lleva bastante tiempo con este comportamiento.',
  },
  {
    id: 'preventivo-instalacion',
    label: 'Preventivo o instalación nueva',
    detail: 'Es cuidado programado o montaje de equipo.',
  },
];

export const ASSISTANT_MAINTENANCE_OPTIONS: Array<{
  id: AssistantLastMaintenanceId;
  label: string;
  detail: string;
}> = [
  {
    id: 'menos-6-meses',
    label: 'Hace menos de 6 meses',
    detail: 'Cuenta con limpieza o revisión reciente.',
  },
  {
    id: '6-a-12-meses',
    label: 'Entre 6 y 12 meses',
    detail: 'Ya cumplió un ciclo habitual de uso.',
  },
  {
    id: 'mas-de-1-ano',
    label: 'Hace más de 1 año',
    detail: 'Lleva un periodo prolongado sin revisión.',
  },
  {
    id: 'nunca-no-recuerda',
    label: 'Nunca o no lo recuerdo',
    detail: 'No se tiene registro de su última limpieza.',
  },
];

export function evaluateAssistantAnswers(
  answers: AssistantAnswers
): AssistantRecommendation {
  const equipment = answers.equipment ?? 'minisplit';
  const problem = answers.problem ?? 'necesita-mantenimiento';
  const duration = answers.duration ?? 'hoy-reciente';
  const maintenance = answers.lastMaintenance ?? 'nunca-no-recuerda';
  const neighborhoodText = answers.neighborhood.trim()
    ? ` en ${answers.neighborhood.trim()}`
    : '';

  const isMinisplit = equipment === 'minisplit';
  const eqPhrase = isMinisplit
    ? 'tu minisplit'
    : equipment === 'no-seguro'
      ? 'tu equipo de aire acondicionado'
      : 'tu equipo (sujeto a consulta de atención para este modelo)';

  const overdueMaintenance =
    maintenance === 'mas-de-1-ano' || maintenance === 'nunca-no-recuerda';

  const urgencyLabel =
    duration === 'mas-de-un-mes'
      ? 'Atención prioritaria sugerida'
      : duration === 'hoy-reciente'
        ? 'Revisión oportuna recomendada'
        : 'Coordinación según tu disponibilidad';

  if (problem === 'necesita-mantenimiento') {
    return {
      recommendedServiceId: overdueMaintenance
        ? 'limpieza-equipos'
        : 'mantenimiento-preventivo',
      recommendedServiceName: overdueMaintenance
        ? 'Limpieza de equipos y mantenimiento preventivo'
        : 'Mantenimiento preventivo',
      priorityLabel: overdueMaintenance
        ? 'Mantenimiento muy recomendable'
        : 'Cuidado preventivo programado',
      headline: overdueMaintenance
        ? 'Limpieza profunda y mantenimiento preventivo'
        : 'Mantenimiento preventivo recomendado',
      guidance: `Considerando que ${eqPhrase} ${
        overdueMaintenance
          ? 'lleva más de un año o sin registro de revisión reciente'
          : 'requiere control periódico'
      }, se sugiere higienización de filtros, serpentín y revisión general de drenaje y flujo de aire${neighborhoodText}.`,
      careAdvice:
        'Si percibes polvo o flujo débil, puedes apagar el equipo mientras coordinas la visita.',
      nextStep:
        'Comparte esta orientación por WhatsApp o continúa al formulario para consultar disponibilidad.',
    };
  }

  if (problem === 'gotea-agua') {
    return {
      recommendedServiceId: overdueMaintenance
        ? 'limpieza-equipos'
        : 'diagnostico-reparacion',
      recommendedServiceName: overdueMaintenance
        ? 'Limpieza de equipos / Revisión de drenaje'
        : 'Diagnóstico y reparación',
      priorityLabel: 'Atención sugerida para evitar humedad',
      headline: 'Orientación inicial: Revisión de drenaje y limpieza interior',
      guidance: `El goteo en ${eqPhrase}${neighborhoodText} suele ocurrir por obstrucciones en la bandeja o manguera de desagüe, o por un desajuste de nivelación.`,
      careAdvice:
        'Recomendación preventiva: apaga el equipo temporalmente para proteger muros y muebles cercanos.',
      nextStep:
        'Envía esta información por WhatsApp para que REFRIJHON evalúe tu caso.',
    };
  }

  if (problem === 'malos-olores') {
    return {
      recommendedServiceId: 'limpieza-equipos',
      recommendedServiceName: 'Limpieza de equipos',
      priorityLabel: overdueMaintenance
        ? 'Higienización recomendada pronto'
        : 'Limpieza interior sugerida',
      headline: 'Servicio sugerido: Limpieza profunda de equipos',
      guidance: `Los malos olores al encender ${eqPhrase}${neighborhoodText} suelen asociarse con polvo y humedad retenidos en filtros, serpentín y turbina.`,
      careAdvice:
        'Evita aplicar ambientadores o químicos domésticos dentro del equipo; pueden afectar sus materiales internos.',
      nextStep:
        'Solicita información sobre limpieza de equipos por WhatsApp o mediante el formulario.',
    };
  }

  if (problem === 'no-enfria' || problem === 'ruidos-extranos') {
    const symptom =
      problem === 'no-enfria'
        ? 'baja capacidad de enfriamiento'
        : 'ruidos o vibraciones anormales';
    return {
      recommendedServiceId: 'diagnostico-reparacion',
      recommendedServiceName: 'Diagnóstico y reparación',
      priorityLabel: urgencyLabel,
      headline: 'Servicio sugerido: Diagnóstico y evaluación técnica',
      guidance: `Ante ${symptom} en ${eqPhrase}${neighborhoodText}, es recomendable una revisión presencial para identificar con precisión el estado del equipo.`,
      careAdvice:
        'Por seguridad, no intentes abrir cubiertas eléctricas ni manipular líneas de refrigerante por cuenta propia. Si hay ruidos fuertes, mantén el equipo apagado.',
      nextStep:
        'Comparte estos datos con REFRIJHON para consultar disponibilidad de atención.',
    };
  }

  return {
    recommendedServiceId: 'asesoria-climatizacion',
    recommendedServiceName: 'Asesoría o diagnóstico inicial',
    priorityLabel: 'Orientación personalizada',
    headline: 'Asesoría directa con REFRIJHON',
    guidance: `Para resolver esta situación en ${eqPhrase}${neighborhoodText} (como instalación nueva, fallas de encendido o consulta puntual), lo mejor es revisar tu caso de forma directa.`,
    careAdvice:
      'Si vas a instalar un equipo nuevo, recuerda no realizar perforaciones o conexiones eléctricas antes de la evaluación.',
    nextStep:
      'Envía el resumen por WhatsApp o pasa los datos a la solicitud de servicio.',
  };
}

export const SPACE_TYPE_OPTIONS = [
  { id: 'dormitorio' as const, label: 'Dormitorio', factor: 1.0, detail: 'Descanso y uso nocturno o continuo' },
  { id: 'sala' as const, label: 'Sala / Comedor', factor: 1.06, detail: 'Áreas sociales o espacios integrados' },
  { id: 'oficina' as const, label: 'Oficina / Estudio', factor: 1.08, detail: 'Espacio de trabajo y concentración' },
  { id: 'comercial' as const, label: 'Local comercial', factor: 1.18, detail: 'Mayor apertura de puertas y flujo' },
];

export const SUN_EXPOSURE_OPTIONS = [
  { id: 'baja' as const, label: 'Sombra / Baja', factor: 0.95, detail: 'Sin sol directo en muros o ventanas' },
  { id: 'media' as const, label: 'Media', factor: 1.0, detail: 'Iluminación natural moderada' },
  { id: 'alta' as const, label: 'Alta / Soleada', factor: 1.15, detail: 'Ventanales amplios o sol directo' },
];

export const HEAT_EQUIPMENT_OPTIONS = [
  { id: 'ninguno' as const, label: 'Básico / Ninguno', extraBtu: 0, detail: 'Iluminación LED estándar' },
  { id: 'computadores' as const, label: 'PCs / Pantallas', extraBtu: 700, detail: 'Equipos de trabajo o televisor' },
  { id: 'cocina-intensa' as const, label: 'Equipos de calor', extraBtu: 1600, detail: 'Cocina cercana o alta carga térmica' },
];

export function calculateSimplifiedBtu(input: CalculatorInput): CalculatorResult {
  const spaceFactor =
    SPACE_TYPE_OPTIONS.find((s) => s.id === input.spaceType)?.factor ?? 1.0;
  const sunFactor =
    SUN_EXPOSURE_OPTIONS.find((s) => s.id === input.sunExposure)?.factor ?? 1.0;
  const heatExtra =
    HEAT_EQUIPMENT_OPTIONS.find((h) => h.id === input.heatEquipment)?.extraBtu ?? 0;

  const heightFactor = Math.max(0.88, input.ceilingHeightM / 2.6);
  const baseBtu = input.areaM2 * 600 * heightFactor;
  const peopleExtra = Math.max(0, input.peopleCount - 1) * 500;

  const rawEstimate = Math.round(
    (baseBtu * spaceFactor * sunFactor + peopleExtra + heatExtra) / 100
  ) * 100;

  let recommendedBracketLabel = '12.000 BTU/h';
  let btuOptionMatch = '12.000 BTU';

  if (rawEstimate <= 9500) {
    recommendedBracketLabel = '9.000 BTU/h';
    btuOptionMatch = '9.000 BTU';
  } else if (rawEstimate <= 13500) {
    recommendedBracketLabel = '12.000 BTU/h';
    btuOptionMatch = '12.000 BTU';
  } else if (rawEstimate <= 19500) {
    recommendedBracketLabel = '18.000 BTU/h';
    btuOptionMatch = '18.000 BTU';
  } else if (rawEstimate <= 26000) {
    recommendedBracketLabel = '24.000 BTU/h';
    btuOptionMatch = '24.000 BTU';
  } else {
    recommendedBracketLabel = '36.000 BTU/h o superior';
    btuOptionMatch = '36.000 BTU o más';
  }

  const spaceName =
    SPACE_TYPE_OPTIONS.find((s) => s.id === input.spaceType)?.label ?? 'Espacio';
  const sunName =
    SUN_EXPOSURE_OPTIONS.find((s) => s.id === input.sunExposure)?.label ?? '';

  return {
    estimatedBtuRaw: rawEstimate,
    recommendedBracketLabel,
    btuOptionMatch,
    summaryText: `${spaceName} de ${input.areaM2} m² (altura ${input.ceilingHeightM.toFixed(1)} m), ${input.peopleCount} ${input.peopleCount === 1 ? 'persona' : 'personas'}, exposición solar ${sunName.toLowerCase()}. Estimación orientativa: ~${rawEstimate.toLocaleString('es-CO')} BTU/h (rango comercial sugerido: ${recommendedBracketLabel}).`,
  };
}

export const WHY_CHOOSE_ITEMS = [
  {
    number: '01',
    title: 'Enfoque en equipos minisplit',
    description:
      'Atención orientada al cuidado, instalación y mantenimiento de unidades minisplit en hogares, oficinas y espacios comerciales.',
  },
  {
    number: '02',
    title: 'Trato cercano y transparente',
    description:
      'Escuchamos la situación de tu equipo y te explicamos con claridad los pasos recomendados antes de cada atención.',
  },
  {
    number: '03',
    title: 'Herramientas digitales prácticas',
    description:
      'Asistente paso a paso, calculadora orientativa de BTU y solicitud guiada para ahorrarte tiempo desde cualquier dispositivo.',
  },
  {
    number: '04',
    title: 'Comunicación directa por WhatsApp',
    description:
      'Contacto inmediato al +57 301 520 2492 para consultar disponibilidad, resolver inquietudes y coordinar tu visita.',
  },
  {
    number: '05',
    title: 'Compromiso con tu bienestar',
    description:
      'Trabajamos fieles a nuestro eslogan "Su mejor elección", acompañándote con recomendaciones útiles para cuidar tus equipos.',
  },
];

export const CARE_TIPS: CareTip[] = [
  {
    number: '01',
    title: 'Limpia los filtros con frecuencia',
    detail:
      'El polvo acumulado bloquea la circulación del aire, exige mayor esfuerzo al equipo y disminuye la sensación de frescura.',
    frequency: 'Cada 15 a 30 días',
  },
  {
    number: '02',
    title: 'Mantén una temperatura equilibrada',
    detail:
      'Ajustar el control entre 22 °C y 24 °C brinda un ambiente agradable sin forzar innecesariamente el sistema.',
    frequency: 'Uso diario',
  },
  {
    number: '03',
    title: 'Cierra puertas y ventanas al encenderlo',
    detail:
      'Reducir el ingreso de aire caliente del exterior ayuda a climatizar más rápido y mantiene estable la operación.',
    frequency: 'En cada uso',
  },
  {
    number: '04',
    title: 'Despeja la unidad exterior',
    detail:
      'Evita cubrir o bloquear el flujo de aire de la unidad condensadora con objetos, plantas densas o ropa.',
    frequency: 'Revisión visual mensual',
  },
  {
    number: '05',
    title: 'Programa mantenimiento preventivo',
    detail:
      'Revisar el equipo de manera periódica ayuda a prevenir goteos, olores y paradas inesperadas en días calurosos.',
    frequency: 'Periódico según uso',
  },
];

export const DEFAULT_FAQS: FAQItem[] = [
  {
    id: 'faq-1',
    question: '¿Cómo solicito información o coordino una visita con REFRIJHON?',
    answer:
      'Puedes usar nuestra página de Solicitar servicio o el Asistente inteligente para organizar tus datos y enviarlos directamente al WhatsApp +57 301 520 2492. Con esa información te confirmamos disponibilidad y detalles de atención.',
  },
  {
    id: 'faq-2',
    question: '¿Qué tipo de equipos atienden principalmente?',
    answer:
      'Nuestro enfoque principal son los sistemas de aire acondicionado minisplit. Si cuentas con otro modelo (ventana, portátil o piso-techo), puedes consultarnos directamente para revisar tu caso.',
  },
  {
    id: 'faq-3',
    question: '¿La calculadora BTU y el asistente entregan resultados definitivos?',
    answer:
      'No. Tanto el asistente como la calculadora ofrecen una estimación orientativa inicial para ayudarte a describir tu espacio o necesidad. La selección definitiva de capacidad o intervención siempre requiere evaluación técnica.',
  },
  {
    id: 'faq-4',
    question: '¿Qué pasa si no conozco la marca o los BTU de mi aire?',
    answer:
      'Puedes elegir "No estoy seguro" en el formulario o consultarnos por WhatsApp; te ayudamos a identificar la referencia de forma sencilla.',
  },
  {
    id: 'faq-5',
    question: '¿Puedo recibir asesoría antes de comprar un equipo nuevo?',
    answer:
      'Sí. Puedes usar nuestra calculadora orientativa de climatización y luego enviar los datos por WhatsApp o mediante el formulario para recibir asesoría personalizada.',
  },
];

export const BRAND_SUGGESTIONS = [
  'LG',
  'Samsung',
  'Midea',
  'Mirage',
  'Daikin',
  'Carrier',
  'Whirlpool',
  'Haceb',
];

export const BTU_OPTIONS = [
  'No estoy seguro',
  '9.000 BTU',
  '12.000 BTU',
  '18.000 BTU',
  '24.000 BTU',
  '36.000 BTU o más',
];

export const AVAILABILITY_OPTIONS = [
  'Mañana (8:00 a.m. - 12:00 m.)',
  'Tarde (1:00 p.m. - 5:00 p.m.)',
  'Cualquier horario entre semana',
  'Sábado o fin de semana',
  'A convenir por WhatsApp',
];

export function getServiceById(id: ServiceId): ServiceItem {
  return SERVICES_CATALOG.find((s) => s.id === id) ?? SERVICES_CATALOG[0];
}

export function getServiceBySlug(slug: string | undefined): ServiceItem | undefined {
  if (!slug) return undefined;
  return SERVICES_CATALOG.find((s) => s.slug === slug || s.id === slug);
}
