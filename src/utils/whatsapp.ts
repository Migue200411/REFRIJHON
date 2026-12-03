import {
  AssistantAnswers,
  AssistantRecommendation,
  CalculatorInput,
  CalculatorResult,
  ServiceRequestData,
} from '../types/refrijhon';
import {
  ASSISTANT_DURATION_OPTIONS,
  ASSISTANT_EQUIPMENT_OPTIONS,
  ASSISTANT_MAINTENANCE_OPTIONS,
  ASSISTANT_PROBLEM_OPTIONS,
  HEAT_EQUIPMENT_OPTIONS,
  SPACE_TYPE_OPTIONS,
  SUN_EXPOSURE_OPTIONS,
  getServiceById,
} from '../data/refrijhonData';

export function sanitizePhoneDigits(raw: string): string {
  return raw.replace(/\D/g, '');
}

export function buildWhatsAppUrl(whatsappDigits: string, message: string): string {
  const digits = sanitizePhoneDigits(whatsappDigits) || '573015202492';
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildTelUrl(phoneDigits: string): string {
  const digits = sanitizePhoneDigits(phoneDigits) || '573015202492';
  const normalized = digits.startsWith('57') ? digits : `57${digits}`;
  return `tel:+${normalized}`;
}

export function buildMailtoUrl(
  email: string,
  subject: string,
  body: string
): string {
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export function buildGeneralConsultationMessage(): string {
  return [
    'Hola, equipo de REFRIJHON. Me comunico desde su sitio web.',
    'Quisiera solicitar información sobre sus servicios de aire acondicionado.',
    'Quedo atento a su respuesta. Muchas gracias.',
  ].join('\n');
}

export function buildServiceRequestMessage(form: ServiceRequestData): string {
  const service = getServiceById(form.serviceId);
  return [
    'Hola, equipo de REFRIJHON. Me gustaría solicitar un servicio de aire acondicionado.',
    '',
    `Nombre: ${form.customerName.trim()}`,
    `Teléfono: ${form.phone.trim()}`,
    `Servicio requerido: ${service.title}`,
    `Tipo de equipo: ${form.equipmentType}`,
    `Marca: ${form.brand.trim() || 'No especificada'}`,
    `Capacidad: ${form.btuCapacity || 'No especificada'}`,
    `Barrio: ${form.neighborhood.trim()}`,
    `Descripción del problema: ${form.description.trim()}`,
    `Disponibilidad: ${form.availability}`,
    '',
    'Quedo atento a su confirmación. Muchas gracias.',
  ].join('\n');
}

export function buildAssistantWhatsAppMessage(
  answers: AssistantAnswers,
  recommendation: AssistantRecommendation
): string {
  const equipmentLabel =
    ASSISTANT_EQUIPMENT_OPTIONS.find((e) => e.id === answers.equipment)?.label ??
    'No especificado';
  const problemLabel =
    ASSISTANT_PROBLEM_OPTIONS.find((p) => p.id === answers.problem)?.label ??
    'No especificado';
  const durationLabel =
    ASSISTANT_DURATION_OPTIONS.find((d) => d.id === answers.duration)?.label ??
    'No especificado';
  const maintenanceLabel =
    ASSISTANT_MAINTENANCE_OPTIONS.find((m) => m.id === answers.lastMaintenance)
      ?.label ?? 'No especificado';

  return [
    'Hola, equipo de REFRIJHON. Usé el asistente digital en su sitio web y quisiera consultar sobre mi equipo:',
    '',
    `Tipo de equipo: ${equipmentLabel}`,
    `Situación reportada: ${problemLabel}`,
    `Desde cuándo: ${durationLabel}`,
    `Último mantenimiento: ${maintenanceLabel}`,
    `Barrio: ${answers.neighborhood.trim() || 'Por indicar'}`,
    `Orientación inicial sugerida: ${recommendation.recommendedServiceName}`,
    '',
    'Quedo atento a su orientación y disponibilidad. Muchas gracias.',
  ].join('\n');
}

export function buildCalculatorWhatsAppMessage(
  input: CalculatorInput,
  result: CalculatorResult
): string {
  const spaceLabel =
    SPACE_TYPE_OPTIONS.find((s) => s.id === input.spaceType)?.label ?? '';
  const sunLabel =
    SUN_EXPOSURE_OPTIONS.find((s) => s.id === input.sunExposure)?.label ?? '';
  const heatLabel =
    HEAT_EQUIPMENT_OPTIONS.find((h) => h.id === input.heatEquipment)?.label ?? '';

  return [
    'Hola, equipo de REFRIJHON. Usé la calculadora de climatización en su sitio web y quiero recibir asesoría personalizada:',
    '',
    `Tipo de espacio: ${spaceLabel}`,
    `Área aproximada: ${input.areaM2} m²`,
    `Altura del techo: ${input.ceilingHeightM.toFixed(1)} m`,
    `Personas habituales: ${input.peopleCount}`,
    `Exposición solar: ${sunLabel}`,
    `Equipos que generan calor: ${heatLabel}`,
    `Estimación orientativa: ~${result.estimatedBtuRaw.toLocaleString('es-CO')} BTU/h (rango comercial: ${result.recommendedBracketLabel})`,
    '',
    'Quedo atento a su asesoría para confirmar la capacidad adecuada. Muchas gracias.',
  ].join('\n');
}

export function buildContactInquiryMessage(params: {
  name: string;
  contact: string;
  subject: string;
  message: string;
}): string {
  return [
    'Hola, equipo de REFRIJHON. Les escribo desde la página de contacto:',
    '',
    `Nombre: ${params.name.trim()}`,
    `Teléfono / Correo: ${params.contact.trim()}`,
    `Motivo: ${params.subject.trim()}`,
    `Mensaje: ${params.message.trim()}`,
    '',
    'Muchas gracias.',
  ].join('\n');
}
