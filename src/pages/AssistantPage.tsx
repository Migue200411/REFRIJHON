import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CalendarClock,
  CheckCircle2,
  Compass,
  Droplets,
  HelpCircle,
  MapPin,
  MessageCircle,
  RotateCcw,
  ShieldAlert,
  ShieldCheck,
  Snowflake,
  Volume2,
  Wind,
  Wrench,
} from 'lucide-react';
import { EquipmentIllustration } from '../components/EquipmentIllustration';
import { PageMeta } from '../components/PageMeta';
import { useRefrijhon } from '../context/RefrijhonContext';
import {
  ASSISTANT_DURATION_OPTIONS,
  ASSISTANT_EQUIPMENT_OPTIONS,
  ASSISTANT_MAINTENANCE_OPTIONS,
  ASSISTANT_PROBLEM_OPTIONS,
  evaluateAssistantAnswers,
} from '../data/refrijhonData';
import {
  AssistantAnswers,
  AssistantDurationId,
  AssistantEquipmentId,
  AssistantLastMaintenanceId,
  AssistantProblemId,
} from '../types/refrijhon';
import {
  buildAssistantWhatsAppMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

const TOTAL_STEPS = 5;

const PROBLEM_ICON_MAP: Record<AssistantProblemId, typeof Snowflake> = {
  'no-enfria': Snowflake,
  'gotea-agua': Droplets,
  'ruidos-extranos': Volume2,
  'malos-olores': Wind,
  'necesita-mantenimiento': ShieldCheck,
  'otra-situacion': HelpCircle,
};

export function AssistantPage() {
  const navigate = useNavigate();
  const { config, setPrefillData } = useRefrijhon();

  const [step, setStep] = useState<number>(1);
  const [answers, setAnswers] = useState<AssistantAnswers>({
    equipment: null,
    problem: null,
    duration: null,
    lastMaintenance: null,
    neighborhood: '',
  });
  const [neighborhoodError, setNeighborhoodError] = useState<string | null>(null);

  const isCompleted = step > TOTAL_STEPS;
  const progressPercent = isCompleted
    ? 100
    : Math.round((step / TOTAL_STEPS) * 100);

  const recommendation = isCompleted ? evaluateAssistantAnswers(answers) : null;

  const handleSelectEquipment = (equipment: AssistantEquipmentId) => {
    setAnswers((prev) => ({ ...prev, equipment }));
    setStep(2);
  };

  const handleSelectProblem = (problem: AssistantProblemId) => {
    setAnswers((prev) => ({ ...prev, problem }));
    setStep(3);
  };

  const handleSelectDuration = (duration: AssistantDurationId) => {
    setAnswers((prev) => ({ ...prev, duration }));
    setStep(4);
  };

  const handleSelectMaintenance = (lastMaintenance: AssistantLastMaintenanceId) => {
    setAnswers((prev) => ({ ...prev, lastMaintenance }));
    setStep(5);
  };

  const handleFinishAssistant = () => {
    if (answers.neighborhood.trim().length < 2) {
      setNeighborhoodError('Indica el barrio o sector donde se encuentra el equipo.');
      return;
    }
    setNeighborhoodError(null);
    setStep(6);
  };

  const handleReset = () => {
    setAnswers({
      equipment: null,
      problem: null,
      duration: null,
      lastMaintenance: null,
      neighborhood: '',
    });
    setNeighborhoodError(null);
    setStep(1);
  };

  const handleTransferToRequest = () => {
    if (!recommendation) return;
    const eqLabel =
      ASSISTANT_EQUIPMENT_OPTIONS.find((e) => e.id === answers.equipment)
        ?.label ?? 'Minisplit';
    const probLabel =
      ASSISTANT_PROBLEM_OPTIONS.find((p) => p.id === answers.problem)?.label ??
      '';
    const durLabel =
      ASSISTANT_DURATION_OPTIONS.find((d) => d.id === answers.duration)
        ?.label ?? '';
    const maintLabel =
      ASSISTANT_MAINTENANCE_OPTIONS.find(
        (m) => m.id === answers.lastMaintenance
      )?.label ?? '';

    setPrefillData({
      serviceId: recommendation.recommendedServiceId,
      equipmentType:
        answers.equipment === 'minisplit' ? 'Minisplit' : eqLabel,
      neighborhood: answers.neighborhood.trim(),
      description: `Situación: ${probLabel}. Desde cuándo: ${durLabel}. Último mantenimiento: ${maintLabel}.`,
      sourceLabel:
        'Datos transferidos desde el asistente digital. Completa tu información para enviarla a REFRIJHON.',
    });
    navigate('/solicitar-servicio');
  };

  const whatsappUrl = recommendation
    ? buildWhatsAppUrl(
        config.whatsappDigits,
        buildAssistantWhatsAppMessage(answers, recommendation)
      )
    : '#';

  return (
    <>
      <PageMeta
        title="Asistente Inteligente – Configurador de Solución | REFRIJHON"
        description="Selecciona tu tipo de equipo y síntoma en nuestro configurador visual para recibir una orientación preliminar y enviarla a REFRIJHON."
      />

      {/* Interactive Configurator Stage (Distinct App-like Composition) */}
      <section className="relative experience-mesh-petrol text-white flex-1 py-10 lg:py-16 overflow-hidden">
        <div className="absolute inset-0 cooling-dots-texture opacity-40 pointer-events-none" />

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
          {/* App Header Bar */}
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C5F4FA]">
                <Compass className="w-4 h-4 text-[#00B6CE]" />
                <span>Configurador interactivo · REFRIJHON</span>
              </div>
              <h1
                className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                Encuentra la solución para tu aire acondicionado
              </h1>
            </div>

            <div className="flex items-center gap-3 shrink-0">
              {step > 1 && !isCompleted && (
                <button
                  type="button"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 text-xs font-semibold text-white bg-white/10 hover:bg-white/20 rounded-xl cursor-pointer"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>Anterior</span>
                </button>
              )}
              {(step > 1 || answers.equipment) && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 min-h-[40px] px-3.5 py-1.5 text-xs font-semibold text-[#C5F4FA] bg-white/10 hover:bg-white/20 rounded-xl cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reiniciar</span>
                </button>
              )}
            </div>
          </div>

          {/* Animated Progress Bar & Step Pills */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between text-xs text-[#C5F4FA]">
              <span className="font-mono tabular-nums">
                {isCompleted ? 'Orientación lista' : `Paso ${step} de ${TOTAL_STEPS}`}
              </span>
              <span className="font-mono tabular-nums">{progressPercent}%</span>
            </div>
            <div className="h-2 w-full rounded-full bg-white/15 overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-[#00B6CE] to-[#C5F4FA]"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercent}%` }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              />
            </div>
          </div>

          {/* Interactive Configurator Surface */}
          <div className="bg-[#F4F8FA] text-[#071A29] rounded-3xl p-6 sm:p-8 lg:p-10 shadow-2xl border border-[#C5F4FA]/40">
            <AnimatePresence mode="wait">
              {/* Q1: Visual Equipment Cards with Bespoke SVG Illustrations */}
              {step === 1 && (
                <motion.div
                  key="q1"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071A29]">
                      1. ¿Qué tipo de equipo tienes?
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Selecciona visualmente el formato que corresponde a tu aire acondicionado.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {ASSISTANT_EQUIPMENT_OPTIONS.map((opt) => {
                      const active = answers.equipment === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectEquipment(opt.id)}
                          className={`group text-left p-5 rounded-2xl border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-4 hover:-translate-y-0.5 ${
                            active
                              ? 'border-[#00B6CE] bg-white ring-2 ring-[#00B6CE]/25 shadow-md'
                              : 'border-[#C5F4FA] bg-white hover:border-[#00B6CE] hover:shadow-md'
                          }`}
                        >
                          <div className="w-full h-24 rounded-xl bg-[#F4F8FA] flex items-center justify-center p-2">
                            <EquipmentIllustration type={opt.id} active={active} />
                          </div>
                          <div className="flex items-end justify-between gap-2">
                            <div>
                              <span className="block font-display text-lg font-bold text-[#071A29]">
                                {opt.label}
                              </span>
                              <span className="block text-xs text-slate-600 mt-0.5 leading-relaxed">
                                {opt.detail}
                              </span>
                            </div>
                            <ArrowRight className="w-4 h-4 text-[#00B6CE] shrink-0 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Q2: Icon-led Problem Cards */}
              {step === 2 && (
                <motion.div
                  key="q2"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071A29]">
                      2. ¿Qué problema presenta?
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Elige el síntoma que mejor describe lo que sucede actualmente.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {ASSISTANT_PROBLEM_OPTIONS.map((opt) => {
                      const Icon = PROBLEM_ICON_MAP[opt.id];
                      const active = answers.problem === opt.id;
                      return (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => handleSelectProblem(opt.id)}
                          className={`group text-left p-5 rounded-2xl border transition-all duration-150 cursor-pointer flex flex-col justify-between gap-4 hover:-translate-y-0.5 ${
                            active
                              ? 'border-[#00B6CE] bg-white ring-2 ring-[#00B6CE]/25 shadow-md'
                              : 'border-[#C5F4FA] bg-white hover:border-[#00B6CE] hover:shadow-md'
                          }`}
                        >
                          <div className="w-11 h-11 rounded-xl bg-[#C5F4FA]/50 text-[#071A29] group-hover:bg-[#00B6CE] group-hover:text-white flex items-center justify-center transition-colors">
                            <Icon className="w-5 h-5" />
                          </div>
                          <div>
                            <span className="block font-display text-lg font-bold text-[#071A29]">
                              {opt.label}
                            </span>
                            <span className="block text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                              {opt.hint}
                            </span>
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              {/* Q3: Duration */}
              {step === 3 && (
                <motion.div
                  key="q3"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071A29]">
                      3. ¿Desde cuándo presenta el problema?
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Esto nos ayuda a orientar mejor la prioridad de la revisión.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {ASSISTANT_DURATION_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectDuration(opt.id)}
                        className="text-left p-5 rounded-2xl border border-[#C5F4FA] bg-white hover:border-[#00B6CE] hover:shadow-md transition-all cursor-pointer flex items-start justify-between gap-3"
                      >
                        <div>
                          <span className="block font-display text-lg font-bold text-[#071A29]">
                            {opt.label}
                          </span>
                          <span className="block text-xs sm:text-sm text-slate-600 mt-1">
                            {opt.detail}
                          </span>
                        </div>
                        <CalendarClock className="w-5 h-5 text-[#00B6CE] shrink-0 mt-1" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Q4: Last Maintenance */}
              {step === 4 && (
                <motion.div
                  key="q4"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071A29]">
                      4. ¿Cuándo fue su último mantenimiento?
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      El tiempo sin limpieza suele influir directamente en el rendimiento y los olores.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {ASSISTANT_MAINTENANCE_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => handleSelectMaintenance(opt.id)}
                        className="text-left p-5 rounded-2xl border border-[#C5F4FA] bg-white hover:border-[#00B6CE] hover:shadow-md transition-all cursor-pointer flex items-start justify-between gap-3"
                      >
                        <div>
                          <span className="block font-display text-lg font-bold text-[#071A29]">
                            {opt.label}
                          </span>
                          <span className="block text-xs sm:text-sm text-slate-600 mt-1">
                            {opt.detail}
                          </span>
                        </div>
                        <Wrench className="w-5 h-5 text-[#00B6CE] shrink-0 mt-1" />
                      </button>
                    ))}
                  </div>
                </motion.div>
              )}

              {/* Q5: Neighborhood */}
              {step === 5 && (
                <motion.div
                  key="q5"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#071A29]">
                      5. ¿En qué barrio necesitas atención?
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Indica tu sector para incluirlo en tu resumen de WhatsApp y consultar disponibilidad.
                    </p>
                  </div>

                  <div className="space-y-2 max-w-xl">
                    <label
                      htmlFor="asst-neighborhood"
                      className="block text-sm font-bold text-[#071A29]"
                    >
                      Barrio o sector
                    </label>
                    <div className="relative">
                      <MapPin className="w-4 h-4 text-[#00B6CE] absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        id="asst-neighborhood"
                        type="text"
                        placeholder="Ej. El Prado, Laureles, Centro..."
                        value={answers.neighborhood}
                        onChange={(e) => {
                          setAnswers((prev) => ({
                            ...prev,
                            neighborhood: e.target.value,
                          }));
                          if (neighborhoodError) setNeighborhoodError(null);
                        }}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter') {
                            e.preventDefault();
                            handleFinishAssistant();
                          }
                        }}
                        className={`w-full min-h-[48px] pl-10 pr-4 py-2.5 rounded-xl border bg-white text-sm text-[#071A29] focus:outline-none focus:ring-2 ${
                          neighborhoodError
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#00B6CE] focus:ring-[#00B6CE]/20'
                        }`}
                      />
                    </div>
                    {neighborhoodError && (
                      <p className="text-xs text-red-700 flex items-center gap-1">
                        <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                        <span>{neighborhoodError}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="button"
                    onClick={handleFinishAssistant}
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-bold text-white bg-[#071A29] hover:bg-[#00B6CE] rounded-xl transition-colors cursor-pointer"
                  >
                    <span>Generar orientación inicial</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </motion.div>
              )}

              {/* Final Interactive Summary */}
              {isCompleted && recommendation && (
                <motion.div
                  key="result"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.25 }}
                  className="space-y-6"
                >
                  <div className="rounded-2xl experience-mesh-petrol text-white p-6 sm:p-8 space-y-3">
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#C5F4FA]">
                      <CheckCircle2 className="w-4 h-4 text-[#00B6CE] shrink-0" />
                      <span>{recommendation.priorityLabel}</span>
                    </div>
                    <h2 className="font-display text-2xl sm:text-3xl font-bold">
                      {recommendation.headline}
                    </h2>
                    <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                      {recommendation.guidance}
                    </p>
                    <p className="text-xs sm:text-sm text-[#C5F4FA] font-medium pt-1">
                      {recommendation.careAdvice}
                    </p>
                  </div>

                  {/* Summary Table with Visual Equipment Preview */}
                  <div className="rounded-2xl bg-white border border-[#C5F4FA] p-5 sm:p-6 flex flex-col sm:flex-row items-start sm:items-center gap-6">
                    {answers.equipment && (
                      <div className="p-3 rounded-xl bg-[#F4F8FA] shrink-0">
                        <EquipmentIllustration type={answers.equipment} active />
                      </div>
                    )}
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-3 text-xs sm:text-sm flex-1">
                      <div>
                        <dt className="text-slate-500">Equipo</dt>
                        <dd className="font-bold text-[#071A29]">
                          {
                            ASSISTANT_EQUIPMENT_OPTIONS.find(
                              (e) => e.id === answers.equipment
                            )?.label
                          }
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Situación</dt>
                        <dd className="font-bold text-[#071A29]">
                          {
                            ASSISTANT_PROBLEM_OPTIONS.find(
                              (p) => p.id === answers.problem
                            )?.label
                          }
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Tiempo</dt>
                        <dd className="font-bold text-[#071A29]">
                          {
                            ASSISTANT_DURATION_OPTIONS.find(
                              (d) => d.id === answers.duration
                            )?.label
                          }
                        </dd>
                      </div>
                      <div>
                        <dt className="text-slate-500">Último mantenimiento</dt>
                        <dd className="font-bold text-[#071A29]">
                          {
                            ASSISTANT_MAINTENANCE_OPTIONS.find(
                              (m) => m.id === answers.lastMaintenance
                            )?.label
                          }
                        </dd>
                      </div>
                      <div className="sm:col-span-2">
                        <dt className="text-slate-500">Barrio</dt>
                        <dd className="font-bold text-[#071A29]">
                          {answers.neighborhood}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  {/* Non-definitive disclaimer */}
                  <div className="flex items-start gap-3 rounded-2xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-950">
                    <ShieldAlert className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <strong>Orientación preliminar no definitiva:</strong> Esta guía es únicamente informativa y no reemplaza una evaluación técnica presencial. Por seguridad, no manipules componentes eléctricos ni refrigerante por cuenta propia.
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 pt-1">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-bold text-white bg-[#00B6CE] hover:bg-[#071A29] rounded-xl shadow-md transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>Enviar resultado por WhatsApp</span>
                    </a>

                    <button
                      type="button"
                      onClick={handleTransferToRequest}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-bold text-[#071A29] bg-white hover:bg-[#C5F4FA]/30 border border-[#00B6CE] rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <span>Pasar a Solicitar Servicio</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </>
  );
}
