import { FormEvent, useState } from 'react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Edit3,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  RotateCcw,
} from 'lucide-react';
import { OfficialLogo } from '../components/OfficialLogo';
import { PageMeta } from '../components/PageMeta';
import { useRefrijhon } from '../context/RefrijhonContext';
import {
  buildContactInquiryMessage,
  buildGeneralConsultationMessage,
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

export function ContactPage() {
  const { config, updateConfig, resetConfig } = useRefrijhon();

  const [isEditingDetails, setIsEditingDetails] = useState(false);
  const [draftDetails, setDraftDetails] = useState({
    physicalAddress: config.physicalAddress,
    coverageArea: config.coverageArea,
    schedule: config.schedule,
  });
  const [detailsSaved, setDetailsSaved] = useState(false);

  const [form, setForm] = useState({
    name: '',
    contact: '',
    subject: 'Consulta sobre servicio de aire acondicionado',
    message: '',
  });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitted, setSubmitted] = useState(false);

  const whatsappDirectUrl = buildWhatsAppUrl(
    config.whatsappDigits,
    buildGeneralConsultationMessage()
  );
  const telUrl = buildTelUrl(config.phoneDisplay);
  const mailDirectUrl = buildMailtoUrl(
    config.email,
    'Contacto desde sitio web – REFRIJHON',
    'Hola, equipo de REFRIJHON. Quisiera solicitar información sobre sus servicios.'
  );

  const handleSaveDetails = (e: FormEvent) => {
    e.preventDefault();
    updateConfig({
      ...config,
      physicalAddress: draftDetails.physicalAddress.trim(),
      coverageArea: draftDetails.coverageArea.trim(),
      schedule: draftDetails.schedule.trim(),
    });
    setIsEditingDetails(false);
    setDetailsSaved(true);
    setTimeout(() => setDetailsSaved(false), 2500);
  };

  const handleFormSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = 'Ingresa tu nombre.';
    }
    if (form.contact.trim().length < 5) {
      nextErrors.contact = 'Ingresa tu teléfono o correo.';
    }
    if (form.message.trim().length < 6) {
      nextErrors.message = 'Escribe brevemente tu consulta.';
    }
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted(true);
  };

  const inquiryText = buildContactInquiryMessage(form);
  const inquiryWhatsAppUrl = buildWhatsAppUrl(config.whatsappDigits, inquiryText);
  const inquiryMailUrl = buildMailtoUrl(
    config.email,
    `${form.subject} – ${form.name}`,
    inquiryText
  );

  return (
    <>
      <PageMeta
        title="Contacto | REFRIJHON – 301 520 2492"
        description="Comunícate directamente con REFRIJHON por WhatsApp (+57 301 520 2492), llamada, correo electrónico (refrijhon@outlook.es) o Instagram."
      />

      {/* Distinct Glacier Header (Light, Clean, Direct) */}
      <section className="experience-mesh-glacier py-12 lg:py-16 border-b border-[#C5F4FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <div className="flex items-center gap-2.5">
              <span className="h-[3px] w-7 bg-[#C51B20] rounded-full" />
              <p className="text-xs sm:text-sm font-bold text-[#00B6CE]">
                Atención directa · {config.companyName}
              </p>
            </div>
            <h1 className="font-display text-3xl sm:text-5xl font-bold tracking-tight text-[#071A29]">
              Contacto
            </h1>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Solicita información, consulta disponibilidad o recibe asesoría personalizada a través de nuestros canales oficiales.
            </p>
          </div>

          <div className="bg-white/90 backdrop-blur-md border border-[#C5F4FA] rounded-2xl p-4 flex items-center gap-4 shrink-0 shadow-sm">
            <OfficialLogo size="lg" showWordmark={false} darkSurface={false} />
            <div>
              <p className="font-display text-lg font-bold text-[#071A29]">
                {config.companyName}
              </p>
              <p className="text-xs font-semibold text-[#00B6CE]">
                {config.slogan}
              </p>
              <p className="text-xs text-slate-600 mt-0.5 tabular-nums">
                Tel: {config.phoneDisplay}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Contact Cards & Form */}
      <section className="py-12 lg:py-18 bg-[#F4F8FA] flex-1">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* 4 Official Interactive Contact Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <a
              href={whatsappDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white hover:bg-[#071A29] rounded-2xl border border-[#C5F4FA] hover:border-[#00B6CE] p-6 shadow-sm hover:shadow-xl transition-all duration-200"
            >
              <div className="w-11 h-11 rounded-xl bg-[#C5F4FA]/50 group-hover:bg-[#00B6CE] text-[#071A29] group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                <MessageCircle className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-slate-500 group-hover:text-[#C5F4FA]">
                WhatsApp
              </p>
              <p className="font-display text-lg font-bold text-[#071A29] group-hover:text-white mt-0.5 tabular-nums">
                {config.phoneDisplay}
              </p>
              <p className="text-xs text-[#00B6CE] group-hover:text-[#C5F4FA] font-semibold mt-3">
                Escribir ahora →
              </p>
            </a>

            <a
              href={telUrl}
              className="group bg-white hover:bg-[#071A29] rounded-2xl border border-[#C5F4FA] hover:border-[#00B6CE] p-6 shadow-sm hover:shadow-xl transition-all duration-200"
            >
              <div className="w-11 h-11 rounded-xl bg-[#C5F4FA]/50 group-hover:bg-[#00B6CE] text-[#071A29] group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                <Phone className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-slate-500 group-hover:text-[#C5F4FA]">
                Llamadas
              </p>
              <p className="font-display text-lg font-bold text-[#071A29] group-hover:text-white mt-0.5 tabular-nums">
                {config.phoneDisplay}
              </p>
              <p className="text-xs text-[#00B6CE] group-hover:text-[#C5F4FA] font-semibold mt-3">
                Llamar directamente →
              </p>
            </a>

            <a
              href={mailDirectUrl}
              className="group bg-white hover:bg-[#071A29] rounded-2xl border border-[#C5F4FA] hover:border-[#00B6CE] p-6 shadow-sm hover:shadow-xl transition-all duration-200"
            >
              <div className="w-11 h-11 rounded-xl bg-[#C5F4FA]/50 group-hover:bg-[#00B6CE] text-[#071A29] group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                <Mail className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-slate-500 group-hover:text-[#C5F4FA]">
                Correo electrónico
              </p>
              <p className="font-display text-base sm:text-lg font-bold text-[#071A29] group-hover:text-white mt-0.5 break-all">
                {config.email}
              </p>
              <p className="text-xs text-[#00B6CE] group-hover:text-[#C5F4FA] font-semibold mt-3">
                Enviar correo →
              </p>
            </a>

            <a
              href={config.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group bg-white hover:bg-[#071A29] rounded-2xl border border-[#C5F4FA] hover:border-[#00B6CE] p-6 shadow-sm hover:shadow-xl transition-all duration-200"
            >
              <div className="w-11 h-11 rounded-xl bg-[#C5F4FA]/50 group-hover:bg-[#00B6CE] text-[#071A29] group-hover:text-white flex items-center justify-center mb-4 transition-colors">
                <Instagram className="w-5 h-5" />
              </div>
              <p className="text-xs font-semibold text-slate-500 group-hover:text-[#C5F4FA]">
                Instagram
              </p>
              <p className="font-display text-base font-bold text-[#071A29] group-hover:text-white mt-0.5 break-all">
                {config.instagramHandle}
              </p>
              <p className="text-xs text-[#00B6CE] group-hover:text-[#C5F4FA] font-semibold mt-3">
                Visitar perfil →
              </p>
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Configurable Operational Details */}
            <div className="lg:col-span-5 bg-white rounded-3xl border border-[#C5F4FA] p-6 sm:p-8 space-y-5 shadow-sm">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <h2 className="font-display text-xl font-bold text-[#071A29]">
                    Cobertura y atención
                  </h2>
                  <p className="text-xs text-slate-500 mt-1">
                    Consulta disponibilidad según tu ubicación y horario
                  </p>
                </div>

                {!isEditingDetails && (
                  <button
                    type="button"
                    onClick={() => {
                      setDraftDetails({
                        physicalAddress: config.physicalAddress,
                        coverageArea: config.coverageArea,
                        schedule: config.schedule,
                      });
                      setIsEditingDetails(true);
                    }}
                    className="inline-flex items-center gap-1.5 min-h-[36px] px-3 py-1.5 text-xs font-semibold text-[#00B6CE] bg-[#F4F8FA] hover:bg-[#C5F4FA]/40 rounded-lg cursor-pointer shrink-0"
                  >
                    <Edit3 className="w-3.5 h-3.5" />
                    <span>Configurar</span>
                  </button>
                )}
              </div>

              {detailsSaved && (
                <p className="flex items-center gap-1.5 text-xs font-semibold text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-xl px-3 py-2">
                  <Check className="w-4 h-4" />
                  <span>Información actualizada correctamente.</span>
                </p>
              )}

              {!isEditingDetails ? (
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-5 h-5 text-[#00B6CE] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        Zona de cobertura
                      </p>
                      <p className="text-[#071A29] font-medium">
                        {config.coverageArea ||
                          'Consulta cobertura en tu barrio directamente por WhatsApp.'}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-5 h-5 text-[#00B6CE] shrink-0 mt-0.5" />
                    <div>
                      <p className="text-xs font-semibold text-slate-500">
                        Horarios de atención
                      </p>
                      <p className="text-[#071A29] font-medium">
                        {config.schedule ||
                          'Consulta horarios disponibles al escribirnos o llamarnos.'}
                      </p>
                    </div>
                  </div>

                  {config.physicalAddress && (
                    <div className="flex items-start gap-3">
                      <MapPin className="w-5 h-5 text-[#00B6CE] shrink-0 mt-0.5" />
                      <div>
                        <p className="text-xs font-semibold text-slate-500">
                          Dirección
                        </p>
                        <p className="text-[#071A29] font-medium">
                          {config.physicalAddress}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <form onSubmit={handleSaveDetails} className="space-y-3.5">
                  <div>
                    <label
                      htmlFor="det-cov"
                      className="block text-xs font-bold text-[#071A29] mb-1"
                    >
                      Zona de cobertura
                    </label>
                    <input
                      id="det-cov"
                      type="text"
                      placeholder="Ej. Ciudad y sectores atendidos"
                      value={draftDetails.coverageArea}
                      onChange={(e) =>
                        setDraftDetails((prev) => ({
                          ...prev,
                          coverageArea: e.target.value,
                        }))
                      }
                      className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="det-sched"
                      className="block text-xs font-bold text-[#071A29] mb-1"
                    >
                      Horarios de atención
                    </label>
                    <input
                      id="det-sched"
                      type="text"
                      placeholder="Ej. Lunes a sábado 8:00 a.m. - 6:00 p.m."
                      value={draftDetails.schedule}
                      onChange={(e) =>
                        setDraftDetails((prev) => ({
                          ...prev,
                          schedule: e.target.value,
                        }))
                      }
                      className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="det-addr"
                      className="block text-xs font-bold text-[#071A29] mb-1"
                    >
                      Dirección física (opcional)
                    </label>
                    <input
                      id="det-addr"
                      type="text"
                      placeholder="Dirección comercial si aplica"
                      value={draftDetails.physicalAddress}
                      onChange={(e) =>
                        setDraftDetails((prev) => ({
                          ...prev,
                          physicalAddress: e.target.value,
                        }))
                      }
                      className="w-full min-h-[42px] rounded-xl border border-slate-300 px-3 py-2 text-sm"
                    />
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 min-h-[40px] px-4 py-2 text-xs font-bold text-white bg-[#00B6CE] hover:bg-[#071A29] rounded-xl cursor-pointer"
                    >
                      <Check className="w-4 h-4" />
                      <span>Guardar</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsEditingDetails(false)}
                      className="min-h-[40px] px-3 py-2 text-xs font-semibold text-slate-600 cursor-pointer"
                    >
                      Cancelar
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        resetConfig();
                        setIsEditingDetails(false);
                      }}
                      className="inline-flex items-center gap-1 min-h-[40px] px-3 py-2 text-xs text-slate-500 hover:text-[#071A29] ml-auto cursor-pointer"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                      <span>Restaurar</span>
                    </button>
                  </div>
                </form>
              )}
            </div>

            {/* Direct Contact Form */}
            <div className="lg:col-span-7 bg-white rounded-3xl border border-[#C5F4FA] p-6 sm:p-8 shadow-sm">
              <h2 className="font-display text-xl font-bold text-[#071A29] mb-1.5">
                Envíanos un mensaje
              </h2>
              <p className="text-sm text-slate-600 mb-6">
                Redacta tu consulta y elige enviarla por WhatsApp o abrir tu cliente de correo electrónico.
              </p>

              {submitted ? (
                <div
                  role="status"
                  className="rounded-2xl bg-[#F4F8FA] border border-[#00B6CE]/40 p-6 space-y-5"
                >
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="w-6 h-6 text-[#00B6CE] shrink-0 mt-0.5" />
                    <div>
                      <h3 className="font-display text-lg font-bold text-[#071A29]">
                        Mensaje listo para enviarse
                      </h3>
                      <p className="text-sm text-slate-600 mt-1">
                        Elige el canal que prefieras para completar el envío a REFRIJHON:
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={inquiryWhatsAppUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-bold text-white bg-[#00B6CE] hover:bg-[#071A29] rounded-xl whitespace-nowrap"
                    >
                      <MessageCircle className="w-4 h-4 shrink-0" />
                      <span>Enviar por WhatsApp</span>
                    </a>

                    <a
                      href={inquiryMailUrl}
                      className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-3 text-sm font-bold text-[#071A29] bg-white hover:bg-slate-50 border border-[#00B6CE] rounded-xl whitespace-nowrap"
                    >
                      <Mail className="w-4 h-4 text-[#00B6CE] shrink-0" />
                      <span>Abrir en correo</span>
                    </a>

                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setForm({
                          name: '',
                          contact: '',
                          subject: 'Consulta sobre servicio de aire acondicionado',
                          message: '',
                        });
                      }}
                      className="inline-flex items-center justify-center min-h-[48px] px-4 py-3 text-sm font-semibold text-slate-600 hover:text-[#071A29] cursor-pointer"
                    >
                      Nuevo mensaje
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleFormSubmit} noValidate className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label
                        htmlFor="c-name"
                        className="block text-sm font-bold text-[#071A29] mb-1.5"
                      >
                        Nombre <span className="text-[#C51B20]">*</span>
                      </label>
                      <input
                        id="c-name"
                        type="text"
                        placeholder="Tu nombre"
                        value={form.name}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, name: e.target.value }));
                          if (errors.name) setErrors((er) => ({ ...er, name: '' }));
                        }}
                        className={`w-full min-h-[44px] rounded-xl border bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 ${
                          errors.name
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#00B6CE] focus:ring-[#00B6CE]/20'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.name}</span>
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="c-contact"
                        className="block text-sm font-bold text-[#071A29] mb-1.5"
                      >
                        Teléfono o correo <span className="text-[#C51B20]">*</span>
                      </label>
                      <input
                        id="c-contact"
                        type="text"
                        placeholder="Ej. 301 520 2492 o correo"
                        value={form.contact}
                        onChange={(e) => {
                          setForm((p) => ({ ...p, contact: e.target.value }));
                          if (errors.contact) {
                            setErrors((er) => ({ ...er, contact: '' }));
                          }
                        }}
                        className={`w-full min-h-[44px] rounded-xl border bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 ${
                          errors.contact
                            ? 'border-red-500 focus:ring-red-200'
                            : 'border-slate-300 focus:border-[#00B6CE] focus:ring-[#00B6CE]/20'
                        }`}
                      />
                      {errors.contact && (
                        <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                          <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                          <span>{errors.contact}</span>
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="c-subject"
                      className="block text-sm font-bold text-[#071A29] mb-1.5"
                    >
                      Asunto
                    </label>
                    <select
                      id="c-subject"
                      value={form.subject}
                      onChange={(e) =>
                        setForm((p) => ({ ...p, subject: e.target.value }))
                      }
                      className="w-full min-h-[44px] rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm focus:border-[#00B6CE] focus:outline-none"
                    >
                      <option value="Consulta sobre servicio de aire acondicionado">
                        Consulta sobre servicio de aire acondicionado
                      </option>
                      <option value="Solicitar información de mantenimiento">
                        Solicitar información de mantenimiento
                      </option>
                      <option value="Consulta de cobertura y horarios">
                        Consulta de cobertura y horarios
                      </option>
                      <option value="Otro asunto">Otro asunto</option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="c-message"
                      className="block text-sm font-bold text-[#071A29] mb-1.5"
                    >
                      Mensaje <span className="text-[#C51B20]">*</span>
                    </label>
                    <textarea
                      id="c-message"
                      rows={4}
                      placeholder="Escribe tu consulta..."
                      value={form.message}
                      onChange={(e) => {
                        setForm((p) => ({ ...p, message: e.target.value }));
                        if (errors.message) {
                          setErrors((er) => ({ ...er, message: '' }));
                        }
                      }}
                      className={`w-full rounded-xl border bg-white px-3.5 py-2 text-sm focus:outline-none focus:ring-2 ${
                        errors.message
                          ? 'border-red-500 focus:ring-red-200'
                          : 'border-slate-300 focus:border-[#00B6CE] focus:ring-[#00B6CE]/20'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 flex items-center gap-1 text-xs text-red-700">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.message}</span>
                      </p>
                    )}
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-bold text-white bg-[#071A29] hover:bg-[#00B6CE] rounded-xl transition-colors cursor-pointer"
                  >
                    <span>Preparar mensaje</span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
