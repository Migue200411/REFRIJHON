import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Edit3,
  Mail,
  MessageCircle,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { useRefrijhon } from '../context/RefrijhonContext';
import {
  AVAILABILITY_OPTIONS,
  BRAND_SUGGESTIONS,
  BTU_OPTIONS,
  SERVICES_CATALOG,
  getServiceById,
  getServiceBySlug,
} from '../data/refrijhonData';
import { ServiceId, ServiceRequestData } from '../types/refrijhon';
import {
  buildMailtoUrl,
  buildServiceRequestMessage,
  buildWhatsAppUrl,
  sanitizePhoneDigits,
} from '../utils/whatsapp';

export function RequestServicePage() {
  const [searchParams] = useSearchParams();
  const { config, prefillData, setPrefillData } = useRefrijhon();

  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [bannerNotice, setBannerNotice] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const [formData, setFormData] = useState<ServiceRequestData>({
    equipmentType: 'Minisplit',
    brand: '',
    btuCapacity: 'No estoy seguro',
    serviceId: 'mantenimiento-preventivo',
    description: '',
    customerName: '',
    phone: '',
    neighborhood: '',
    availability: AVAILABILITY_OPTIONS[0],
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    const paramService = searchParams.get('servicio');
    if (paramService) {
      const matched = getServiceBySlug(paramService);
      if (matched) {
        setFormData((prev) => ({ ...prev, serviceId: matched.id }));
        setBannerNotice(`Servicio seleccionado: "${matched.title}".`);
      }
    }

    if (prefillData) {
      setFormData((prev) => ({
        ...prev,
        serviceId: prefillData.serviceId ?? prev.serviceId,
        equipmentType: prefillData.equipmentType ?? prev.equipmentType,
        btuCapacity: prefillData.btuCapacity ?? prev.btuCapacity,
        neighborhood: prefillData.neighborhood ?? prev.neighborhood,
        description: prefillData.description ?? prev.description,
      }));
      if (prefillData.sourceLabel) {
        setBannerNotice(prefillData.sourceLabel);
      }
      setPrefillData(null);
    }
  }, [searchParams, prefillData, setPrefillData]);

  const validateStep1 = () => {
    const nextErrors: Record<string, string> = {};
    if (formData.description.trim().length < 6) {
      nextErrors.description =
        'Describe brevemente lo que ocurre o lo que necesitas.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateStep2 = () => {
    const nextErrors: Record<string, string> = {};
    if (formData.customerName.trim().length < 2) {
      nextErrors.customerName = 'Ingresa tu nombre completo.';
    }
    if (sanitizePhoneDigits(formData.phone).length < 7) {
      nextErrors.phone = 'Ingresa un número de teléfono válido.';
    }
    if (formData.neighborhood.trim().length < 2) {
      nextErrors.neighborhood = 'Indica el barrio o ubicación del servicio.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const formattedMessage = buildServiceRequestMessage(formData);
  const whatsappUrl = buildWhatsAppUrl(config.whatsappDigits, formattedMessage);
  const mailUrl = buildMailtoUrl(
    config.email,
    `Solicitud de servicio (${getServiceById(formData.serviceId).title}) – REFRIJHON`,
    formattedMessage
  );

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Ignore clipboard failure
    }
  };

  return (
    <>
      <PageMeta
        title="Solicitar Servicio de Climatización | REFRIJHON"
        description="Completa tu solicitud de servicio en tres pasos y envíala directamente al WhatsApp oficial de REFRIJHON."
      />

      {/* Compact Guided Workspace Header (Distinct from Home & Services) */}
      <section className="bg-[#071A29] text-white py-10 lg:py-12 border-b border-[#00B6CE]/25">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center gap-2.5">
              <span className="h-[2.5px] w-6 bg-[#C51B20] rounded-full" />
              <p className="text-xs font-semibold text-[#C5F4FA]">
                Solicitud guiada en 3 pasos · {config.companyName}
              </p>
            </div>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
              Solicitar servicio
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-slate-300 max-w-xs">
            Organiza tu solicitud para consultar disponibilidad directamente por WhatsApp.
          </p>
        </div>
      </section>

      {/* 3-Step Wizard Body */}
      <section className="experience-mesh-ice flex-1 py-10 lg:py-14">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          {bannerNotice && (
            <div
              role="status"
              className="mb-6 flex items-center justify-between gap-4 rounded-2xl bg-white border border-[#00B6CE]/45 px-4 py-3 text-sm text-[#071A29] shadow-sm"
            >
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-[#00B6CE] shrink-0" />
                <span>{bannerNotice}</span>
              </div>
              <button
                type="button"
                onClick={() => setBannerNotice(null)}
                className="text-xs font-semibold text-[#00B6CE] hover:underline cursor-pointer shrink-0"
              >
                Ocultar
              </button>
            </div>
          )}

          <div className="bg-white rounded-3xl border border-[#C5F4FA] shadow-xl shadow-[#071A29]/5 p-6 sm:p-8 lg:p-10">
            {/* Step Progress Indicator */}
            <div className="mb-8 pb-6 border-b border-slate-100">
              <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-3">
                {[
                  { num: 1, label: '1. Información del equipo' },
                  { num: 2, label: '2. Información del cliente' },
                  { num: 3, label: '3. Confirmación' },
                ].map((s) => {
                  const active = step === s.num;
                  const done = step > s.num;
                  return (
                    <button
                      key={s.num}
                      type="button"
                      disabled={s.num > step}
                      onClick={() => s.num < step && setStep(s.num as 1 | 2 | 3)}
                      className={`text-left px-3 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold transition-colors ${
                        active
                          ? 'bg-[#071A29] text-white border-[#071A29]'
                          : done
                            ? 'bg-[#F4F8FA] text-[#00B6CE] border-[#C5F4FA] cursor-pointer'
                            : 'bg-slate-50 text-slate-400 border-slate-200 cursor-not-allowed'
                      }`}
                    >
                      <span className="block truncate">{s.label}</span>
                    </button>
                  );
                })}
              </div>

              <div className="h-1.5 w-full rounded-full bg-[#F4F8FA] overflow-hidden">
                <div
                  className="h-full bg-[#00B6CE] transition-all duration-300"
                  style={{ width: `${(step / 3) * 100}%` }}
                />
              </div>
            </div>

            <AnimatePresence mode="wait">
              {step === 1 && (
                <motion.div
                  key="step1"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#071A29]">
                      Paso 1: Información del equipo
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Indica el servicio requerido y los datos básicos del equipo.
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="srv-select"
                      className="block text-sm font-bold text-[#071A29] mb-1.5"
                    >
                      Servicio requerido
                    </label>
                    <select
                      id="srv-select"
                      value={formData.serviceId}
                      onChange={(e) =>
                        setFormData((prev) => ({
                          ...prev,
                          serviceId: e.target.value as ServiceId,
                        }))
                      }
                      className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#071A29] focus:border-[#00B6CE] focus:outline-none focus:ring-2 focus:ring-[#00B6CE]/20"
                    >
                      {SERVICES_CATALOG.map((srv) => (
                        <option key={srv.id} value={srv.id}>
                          {srv.number}. {srv.title}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <span className="block text-sm font-bold text-[#071A29] mb-1.5">
                        Tipo de equipo
                      </span>
                      <div className="grid grid-cols-3 gap-1.5 p-1 bg-[#F4F8FA] rounded-xl border border-[#C5F4FA]">
                        {(['Minisplit', 'Otro equipo', 'No estoy seguro'] as const).map(
                          (eq) => (
                            <button
                              key={eq}
                              type="button"
                              onClick={() =>
                                setFormData((prev) => ({
                                  ...prev,
                                  equipmentType: eq,
                                }))
                              }
                              className={`min-h-[40px] px-2 py-1.5 text-xs font-semibold rounded-lg transition-colors cursor-pointer truncate ${
                                formData.equipmentType === eq
                                  ? 'bg-[#071A29] text-white shadow-sm'
                                  : 'text-slate-700 hover:bg-white'
                              }`}
                            >
                              {eq}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="srv-btu"
                        className="block text-sm font-bold text-[#071A29] mb-1.5"
                      >
                        Capacidad en BTU
                      </label>
                      <select
                        id="srv-btu"
                        value={formData.btuCapacity}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            btuCapacity: e.target.value,
                          }))
                        }
                        className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#071A29] focus:border-[#00B6CE] focus:outline-none focus:ring-2 focus:ring-[#00B6CE]/20"
                      >
                        {BTU_OPTIONS.map((btu) => (
                          <option key={btu} value={btu}>
                            {btu}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="srv-brand"
                      className="block text-sm font-bold text-[#071A29] mb-1.5"
                    >
                      Marca del equipo{' '}
                      <span className="font-normal text-slate-500">
                        (opcional)
                      </span>
                    </label>
                    <input
                      id="srv-brand"
                      type="text"
                      placeholder="Ej. LG, Samsung, Midea, Mirage..."
                      value={formData.brand}
                      onChange={(e) =>
                        setFormData((prev) => ({ ...prev, brand: e.target.value }))
                      }
                      className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#071A29] focus:border-[#00B6CE] focus:outline-none focus:ring-2 focus:ring-[#00B6CE]/20"
                    />
                    <div className="mt-2 flex flex-wrap gap-1.5">
                      {BRAND_SUGGESTIONS.map((brand) => (
                        <button
                          key={brand}
                          type="button"
                          onClick={() =>
                            setFormData((prev) => ({ ...prev, brand }))
                          }
                          className={`px-2.5 py-1 text-xs rounded-lg border transition-colors cursor-pointer ${
                            formData.brand.toLowerCase() === brand.toLowerCase()
                              ? 'bg-[#00B6CE] text-white border-[#00B6CE]'
                              : 'bg-[#F4F8FA] text-[#071A29] border-[#C5F4FA] hover:border-[#00B6CE]'
                          }`}
                        >
                          {brand}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="srv-desc"
                      className="block text-sm font-bold text-[#071A29] mb-1.5"
                    >
                      Descripción del problema o necesidad{' '}
                      <span className="text-[#C51B20]">*</span>
                    </label>
                    <textarea
                      id="srv-desc"
                      rows={4}
                      placeholder="Describe brevemente lo que sucede o el servicio que deseas..."
                      value={formData.description}
                      onChange={(e) => {
                        setFormData((prev) => ({
                          ...prev,
                          description: e.target.value,
                        }));
                        if (errors.description) {
                          setErrors((prev) => ({ ...prev, description: '' }));
                        }
                      }}
                      className={`w-full rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#071A29] focus:outline-none focus:ring-2 ${
                        errors.description
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#00B6CE] focus:ring-[#00B6CE]/20'
                      }`}
                    />
                    {errors.description && (
                      <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.description}</span>
                      </p>
                    )}
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      onClick={() => validateStep1() && setStep(2)}
                      className="inline-flex items-center gap-2 min-h-[48px] px-6 py-3 text-sm font-bold text-white bg-[#00B6CE] hover:bg-[#071A29] rounded-xl transition-colors cursor-pointer"
                    >
                      <span>Continuar al Paso 2</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 2 && (
                <motion.div
                  key="step2"
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.18 }}
                  className="space-y-6"
                >
                  <div>
                    <h2 className="font-display text-2xl font-bold text-[#071A29]">
                      Paso 2: Información del cliente
                    </h2>
                    <p className="text-sm text-slate-600 mt-1">
                      Indica tus datos de contacto, barrio y disponibilidad para coordinar la atención.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="srv-name"
                        className="block text-sm font-bold text-[#071A29] mb-1.5"
                      >
                        Nombre <span className="text-[#C51B20]">*</span>
                      </label>
                      <input
                        id="srv-name"
                        type="text"
                        placeholder="Tu nombre completo"
                        value={formData.customerName}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            customerName: e.target.value,
                          }));
                          if (errors.customerName) {
                            setErrors((prev) => ({ ...prev, customerName: '' }));
                          }
                        }}
                        className={`w-full min-h-[46px] rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#071A29] focus:outline-none focus:ring-2 ${
                          errors.customerName
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#00B6CE] focus:ring-[#00B6CE]/20'
                        }`}
                      />
                      {errors.customerName && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.customerName}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="srv-phone"
                        className="block text-sm font-bold text-[#071A29] mb-1.5"
                      >
                        Teléfono <span className="text-[#C51B20]">*</span>
                      </label>
                      <input
                        id="srv-phone"
                        type="tel"
                        placeholder="Ej. 301 520 2492"
                        value={formData.phone}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            phone: e.target.value,
                          }));
                          if (errors.phone) {
                            setErrors((prev) => ({ ...prev, phone: '' }));
                          }
                        }}
                        className={`w-full min-h-[46px] rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#071A29] focus:outline-none focus:ring-2 ${
                          errors.phone
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#00B6CE] focus:ring-[#00B6CE]/20'
                        }`}
                      />
                      {errors.phone && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.phone}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="srv-neighborhood"
                        className="block text-sm font-bold text-[#071A29] mb-1.5"
                      >
                        Barrio o ubicación{' '}
                        <span className="text-[#C51B20]">*</span>
                      </label>
                      <input
                        id="srv-neighborhood"
                        type="text"
                        placeholder="Ej. Barrio Centro, sector o edificio"
                        value={formData.neighborhood}
                        onChange={(e) => {
                          setFormData((prev) => ({
                            ...prev,
                            neighborhood: e.target.value,
                          }));
                          if (errors.neighborhood) {
                            setErrors((prev) => ({ ...prev, neighborhood: '' }));
                          }
                        }}
                        className={`w-full min-h-[46px] rounded-xl border bg-white px-3.5 py-2.5 text-sm text-[#071A29] focus:outline-none focus:ring-2 ${
                          errors.neighborhood
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#00B6CE] focus:ring-[#00B6CE]/20'
                        }`}
                      />
                      {errors.neighborhood && (
                        <p className="mt-1.5 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.neighborhood}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="srv-avail"
                        className="block text-sm font-bold text-[#071A29] mb-1.5"
                      >
                        Disponibilidad para recibir atención
                      </label>
                      <select
                        id="srv-avail"
                        value={formData.availability}
                        onChange={(e) =>
                          setFormData((prev) => ({
                            ...prev,
                            availability: e.target.value,
                          }))
                        }
                        className="w-full min-h-[46px] rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm text-[#071A29] focus:border-[#00B6CE] focus:outline-none focus:ring-2 focus:ring-[#00B6CE]/20"
                      >
                        {AVAILABILITY_OPTIONS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-col-reverse sm:flex-row items-stretch sm:items-center justify-between gap-3">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center justify-center gap-1.5 min-h-[46px] px-4 py-2.5 text-sm font-semibold text-[#071A29] bg-[#F4F8FA] hover:bg-[#C5F4FA]/40 rounded-xl cursor-pointer"
                    >
                      <ArrowLeft className="w-4 h-4" />
                      <span>Volver al Paso 1</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => validateStep2() && setStep(3)}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-bold text-white bg-[#00B6CE] hover:bg-[#071A29] rounded-xl transition-colors cursor-pointer"
                    >
                      <span>Revisar resumen</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </motion.div>
              )}

              {step === 3 && (
                <motion.div
                  key="step3"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="space-y-6"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                    <div>
                      <h2 className="font-display text-2xl font-bold text-[#071A29]">
                        Paso 3: Confirmación de tu solicitud
                      </h2>
                      <p className="text-sm text-slate-600 mt-1">
                        Revisa el resumen antes de abrir el chat de WhatsApp con REFRIJHON.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs sm:text-sm font-semibold text-[#00B6CE] bg-[#F4F8FA] hover:bg-[#C5F4FA]/40 rounded-xl cursor-pointer self-start"
                    >
                      <Edit3 className="w-4 h-4" />
                      <span>Modificar datos</span>
                    </button>
                  </div>

                  <div className="rounded-2xl bg-[#F4F8FA] border border-[#C5F4FA] p-5 sm:p-6">
                    <dl className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-3.5 text-sm">
                      <div>
                        <dt className="text-xs text-slate-500">Nombre</dt>
                        <dd className="font-bold text-[#071A29]">
                          {formData.customerName}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Teléfono</dt>
                        <dd className="font-bold text-[#071A29] tabular-nums">
                          {formData.phone}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">
                          Servicio requerido
                        </dt>
                        <dd className="font-bold text-[#00B6CE]">
                          {getServiceById(formData.serviceId).title}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">
                          Tipo de equipo
                        </dt>
                        <dd className="font-bold text-[#071A29]">
                          {formData.equipmentType}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Marca</dt>
                        <dd className="font-bold text-[#071A29]">
                          {formData.brand.trim() || 'No especificada'}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Capacidad</dt>
                        <dd className="font-bold text-[#071A29] tabular-nums">
                          {formData.btuCapacity}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">Barrio</dt>
                        <dd className="font-bold text-[#071A29]">
                          {formData.neighborhood}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-slate-500">
                          Disponibilidad
                        </dt>
                        <dd className="font-bold text-[#071A29]">
                          {formData.availability}
                        </dd>
                      </div>
                      <div className="sm:col-span-2 pt-2 border-t border-[#C5F4FA]">
                        <dt className="text-xs text-slate-500">
                          Descripción del problema
                        </dt>
                        <dd className="text-[#071A29] mt-1 leading-relaxed">
                          {formData.description}
                        </dd>
                      </div>
                    </dl>
                  </div>

                  <div className="flex items-start gap-3 rounded-xl bg-amber-50 border border-amber-200 p-4 text-xs sm:text-sm text-amber-950">
                    <Clock className="w-5 h-5 text-amber-700 shrink-0 mt-0.5" />
                    <p className="leading-relaxed">
                      <strong>Nota:</strong> Al hacer clic se abrirá WhatsApp con tu mensaje estructurado para que lo envíes a <strong>REFRIJHON (+57 {config.phoneDisplay})</strong>. La cita quedará sujeta a confirmación directa de disponibilidad.
                    </p>
                  </div>

                  <div className="space-y-3">
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-2 min-h-[52px] px-6 py-3.5 text-base font-bold text-white bg-[#00B6CE] hover:bg-[#071A29] rounded-xl shadow-lg transition-colors whitespace-nowrap"
                    >
                      <MessageCircle className="w-5 h-5 shrink-0" />
                      <span>Enviar por WhatsApp</span>
                    </a>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold text-[#071A29] bg-white border border-slate-300 hover:bg-slate-50 rounded-xl cursor-pointer"
                      >
                        <ArrowLeft className="w-4 h-4" />
                        <span>Editar cliente</span>
                      </button>

                      <button
                        type="button"
                        onClick={handleCopy}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold text-[#071A29] bg-white border border-slate-300 hover:bg-slate-50 rounded-xl cursor-pointer"
                      >
                        {copied ? (
                          <>
                            <Check className="w-4 h-4 text-emerald-600" />
                            <span>Mensaje copiado</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-4 h-4" />
                            <span>Copiar mensaje</span>
                          </>
                        )}
                      </button>

                      <a
                        href={mailUrl}
                        className="inline-flex items-center justify-center gap-1.5 min-h-[44px] px-4 py-2 text-xs sm:text-sm font-semibold text-[#071A29] bg-white border border-slate-300 hover:bg-slate-50 rounded-xl"
                      >
                        <Mail className="w-4 h-4 text-[#00B6CE]" />
                        <span>Enviar por correo</span>
                      </a>
                    </div>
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
