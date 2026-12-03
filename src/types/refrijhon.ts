export type ServiceId =
  | 'mantenimiento-preventivo'
  | 'instalacion-minisplits'
  | 'diagnostico-reparacion'
  | 'limpieza-equipos'
  | 'asesoria-climatizacion';

export interface ServiceItem {
  id: ServiceId;
  slug: string;
  number: string;
  title: string;
  shortTitle: string;
  description: string;
  longDescription: string;
  benefits: string[];
  idealWhen: string[];
  kicker: string;
  image: string;
  imageAlt: string;
  iconName: 'Wrench' | 'ShieldCheck' | 'Sparkles' | 'Activity' | 'Compass';
}

export type AssistantEquipmentId =
  | 'minisplit'
  | 'ventana'
  | 'portatil'
  | 'piso-techo'
  | 'no-seguro';

export type AssistantProblemId =
  | 'no-enfria'
  | 'gotea-agua'
  | 'ruidos-extranos'
  | 'malos-olores'
  | 'necesita-mantenimiento'
  | 'otra-situacion';

export type AssistantDurationId =
  | 'hoy-reciente'
  | 'semanas'
  | 'mas-de-un-mes'
  | 'preventivo-instalacion';

export type AssistantLastMaintenanceId =
  | 'menos-6-meses'
  | '6-a-12-meses'
  | 'mas-de-1-ano'
  | 'nunca-no-recuerda';

export interface AssistantAnswers {
  equipment: AssistantEquipmentId | null;
  problem: AssistantProblemId | null;
  duration: AssistantDurationId | null;
  lastMaintenance: AssistantLastMaintenanceId | null;
  neighborhood: string;
}

export interface AssistantRecommendation {
  recommendedServiceId: ServiceId;
  recommendedServiceName: string;
  priorityLabel: string;
  headline: string;
  guidance: string;
  careAdvice: string;
  nextStep: string;
}

export type SpaceTypeId = 'dormitorio' | 'sala' | 'oficina' | 'comercial';
export type SunExposureId = 'baja' | 'media' | 'alta';
export type HeatEquipmentId = 'ninguno' | 'computadores' | 'cocina-intensa';

export interface CalculatorInput {
  areaM2: number;
  ceilingHeightM: number;
  peopleCount: number;
  sunExposure: SunExposureId;
  spaceType: SpaceTypeId;
  heatEquipment: HeatEquipmentId;
}

export interface CalculatorResult {
  estimatedBtuRaw: number;
  recommendedBracketLabel: string;
  btuOptionMatch: string;
  summaryText: string;
}

export interface ServiceRequestData {
  equipmentType: string;
  brand: string;
  btuCapacity: string;
  serviceId: ServiceId;
  description: string;
  customerName: string;
  phone: string;
  neighborhood: string;
  availability: string;
}

export interface BusinessConfig {
  companyName: string;
  sector: string;
  specialty: string;
  slogan: string;
  phoneDisplay: string;
  whatsappDigits: string;
  email: string;
  instagramHandle: string;
  instagramUrl: string;
  logoPath: string;
  physicalAddress: string;
  coverageArea: string;
  schedule: string;
}

export interface FAQItem {
  id: string;
  question: string;
  answer: string;
}

export interface CareTip {
  number: string;
  title: string;
  detail: string;
  frequency: string;
}
