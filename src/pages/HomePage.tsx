import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Activity,
  ArrowRight,
  Calculator,
  Compass,
  MessageCircle,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ResilientImage } from '../components/ResilientImage';
import { useRefrijhon } from '../context/RefrijhonContext';
import { HERO_STUDIO_IMAGE, SERVICES_CATALOG } from '../data/refrijhonData';
import {
  buildGeneralConsultationMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

export function HomePage() {
  const { config } = useRefrijhon();
  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappDigits,
    buildGeneralConsultationMessage()
  );

  const maintenance = SERVICES_CATALOG[0];
  const installation = SERVICES_CATALOG[1];
  const diagnosis = SERVICES_CATALOG[2];
  const advisory = SERVICES_CATALOG[4];

  return (
    <>
      <PageMeta
        title="REFRIJHON – Cooling Experience | El confort se siente"
        description="El confort se siente. Tu aire acondicionado, en buenas manos. Soluciones en climatización, asistente digital y calculadora BTU con REFRIJHON."
      />

      {/* IMMERSIVE HERO: Studio Minisplit Protagonist + Animated Cold Air Currents */}
      <section className="relative experience-mesh-petrol text-white overflow-hidden">
        <div className="absolute inset-0 cooling-dots-texture opacity-45 pointer-events-none" />

        {/* Ambient radial illumination behind minisplit */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-[34%] -translate-x-1/2 -translate-y-1/2 w-[680px] h-[340px] rounded-full blur-3xl opacity-45"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(0, 182, 206, 0.6) 0%, rgba(197, 244, 250, 0.14) 45%, transparent 75%)',
          }}
        />

        {/* Subtle drifting mist particles */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-[18%] top-[28%] w-40 h-40 rounded-full bg-[#C5F4FA]/15 blur-2xl animate-mist-drift"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[16%] bottom-[22%] w-48 h-48 rounded-full bg-[#00B6CE]/18 blur-2xl animate-mist-drift"
        />

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 lg:pt-14 lg:pb-20">
          {/* Top Slogan & Brand Line */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center text-center mb-6 lg:mb-8"
          >
            <div className="inline-flex items-center gap-2.5 mb-4">
              <span className="h-[2.5px] w-7 bg-[#C51B20] rounded-full" />
              <span className="text-xs sm:text-sm font-semibold tracking-wide text-[#C5F4FA]">
                {config.companyName} · {config.slogan}
              </span>
              <span className="h-[2.5px] w-7 bg-[#C51B20] rounded-full" />
            </div>

            <h1
              className="font-display font-bold tracking-tight text-white leading-[1.03] max-w-4xl"
              style={{
                fontSize: 'clamp(2.6rem, 5.8vw, 4.6rem)',
                textWrap: 'balance',
              }}
            >
              El confort <span className="text-[#00B6CE]">se siente.</span>
            </h1>

            <p className="font-display text-lg sm:text-2xl font-medium text-[#C5F4FA] mt-2.5 tracking-tight">
              Tu aire acondicionado, en buenas manos.
            </p>
          </motion.div>

          {/* Centerpiece: Floating Studio Minisplit seamlessly integrated + Cold Air Current Ribbons */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="relative max-w-3xl mx-auto my-2 sm:my-3"
          >
            {/* Studio Minisplit Unit blended seamlessly into the ambient background */}
            <div className="relative aspect-[16/8.2] w-full flex items-center justify-center animate-float-product mix-blend-lighten">
              <div className="relative w-full h-full overflow-hidden studio-product-mask flex items-center justify-center">
                <ResilientImage
                  src={HERO_STUDIO_IMAGE.src}
                  alt={HERO_STUDIO_IMAGE.alt}
                  fallbackLabel="REFRIJHON · Minisplit Cooling Experience"
                  className="w-full h-full object-cover object-center scale-[1.08] brightness-[1.05] contrast-[1.08]"
                />
              </div>
            </div>

            {/* Animated Cold Airflow SVG Ribbons radiating seamlessly from louver */}
            <svg
              aria-hidden="true"
              viewBox="0 0 800 220"
              fill="none"
              className="relative z-20 -mt-16 sm:-mt-24 w-full h-24 sm:h-36 pointer-events-none"
            >
              <defs>
                <linearGradient id="airFlowGrad1" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#C5F4FA" stopOpacity="0.85" />
                  <stop offset="65%" stopColor="#00B6CE" stopOpacity="0.45" />
                  <stop offset="100%" stopColor="#071A29" stopOpacity="0" />
                </linearGradient>
                <linearGradient id="airFlowGrad2" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#00B6CE" stopOpacity="0.7" />
                  <stop offset="100%" stopColor="#C5F4FA" stopOpacity="0" />
                </linearGradient>
              </defs>

              <path
                d="M210 14 C 190 75, 135 120, 80 185"
                stroke="url(#airFlowGrad1)"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="animate-air-stream"
              />
              <path
                d="M310 18 C 295 85, 255 140, 215 205"
                stroke="url(#airFlowGrad1)"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-air-stream-slow"
              />
              <path
                d="M400 20 C 400 85, 400 145, 400 210"
                stroke="url(#airFlowGrad1)"
                strokeWidth="3.2"
                strokeLinecap="round"
                className="animate-air-stream"
              />
              <path
                d="M490 18 C 505 85, 545 140, 585 205"
                stroke="url(#airFlowGrad1)"
                strokeWidth="3"
                strokeLinecap="round"
                className="animate-air-stream-slow"
              />
              <path
                d="M590 14 C 610 75, 665 120, 720 185"
                stroke="url(#airFlowGrad2)"
                strokeWidth="2.5"
                strokeLinecap="round"
                className="animate-air-stream"
              />
            </svg>
          </motion.div>

          {/* Bottom Commercial Copy + Dual Actions */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="-mt-4 sm:-mt-6 relative z-30 flex flex-col items-center text-center space-y-6"
          >
            <p className="text-base sm:text-lg text-slate-200 max-w-xl leading-relaxed">
              Soluciones en climatización para que disfrutes de tus espacios con la tranquilidad que necesitas.
            </p>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3.5 w-full sm:w-auto">
              <Link
                to="/solicitar-servicio"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 text-sm sm:text-base font-bold text-[#071A29] bg-[#C5F4FA] hover:bg-[#00B6CE] hover:text-white rounded-xl shadow-lg shadow-[#00B6CE]/20 transition-all duration-150 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>Solicitar servicio</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </Link>

              <Link
                to="/servicios"
                className="inline-flex items-center justify-center gap-2 min-h-[50px] px-7 py-3 text-sm sm:text-base font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/25 backdrop-blur-md rounded-xl transition-colors duration-150 whitespace-nowrap"
              >
                <span>Descubrir soluciones</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTION 2: Asymmetric Editorial Bento Grid on Ice White */}
      <section className="experience-mesh-ice py-16 lg:py-24 border-b border-[#C5F4FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl">
              <p className="text-xs sm:text-sm font-semibold text-[#00B6CE] mb-2">
                Ecosistema de climatización
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#071A29] leading-tight"
                style={{ textWrap: 'balance' }}
              >
                Soluciones diseñadas para cada etapa de tu equipo
              </h2>
            </div>
            <Link
              to="/servicios"
              className="inline-flex items-center gap-2 text-sm font-bold text-[#071A29] hover:text-[#00B6CE] transition-colors whitespace-nowrap"
            >
              <span>Ver catálogo completo</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          {/* Bento Grid: Mixed Proportions */}
          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-5">
            {/* Large Primary Card: Mantenimiento */}
            <Link
              to={`/servicios/${maintenance.slug}`}
              className="group md:col-span-6 lg:col-span-7 relative rounded-3xl overflow-hidden bg-[#071A29] text-white min-h-[320px] flex flex-col justify-end p-7 sm:p-8 shadow-lg"
            >
              <ResilientImage
                src={maintenance.image}
                alt={maintenance.imageAlt}
                className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-500"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071A29] via-[#071A29]/65 to-transparent"
              />
              <div className="relative z-10 max-w-lg space-y-2.5">
                <div className="inline-flex items-center gap-2 text-xs font-semibold text-[#C5F4FA]">
                  <ShieldCheck className="w-4 h-4 text-[#00B6CE]" />
                  <span>Cuidado preventivo</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-bold">
                  {maintenance.title}
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {maintenance.description}
                </p>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C5F4FA] pt-1 group-hover:translate-x-1 transition-transform">
                  <span>Explorar servicio</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>

            {/* Tall Card: Instalación */}
            <Link
              to={`/servicios/${installation.slug}`}
              className="group md:col-span-6 lg:col-span-5 relative rounded-3xl overflow-hidden bg-white border border-[#C5F4FA] min-h-[320px] flex flex-col justify-between shadow-sm hover:shadow-xl transition-all"
            >
              <div className="h-44 overflow-hidden bg-[#071A29]">
                <ResilientImage
                  src={installation.image}
                  alt={installation.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6 sm:p-7 space-y-2 flex-1 flex flex-col justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#00B6CE] mb-1.5">
                    <Wrench className="w-4 h-4" />
                    <span>Montaje especializado</span>
                  </div>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-[#071A29]">
                    {installation.title}
                  </h3>
                  <p className="text-sm text-slate-600 mt-1.5 leading-relaxed">
                    {installation.description}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#071A29] group-hover:text-[#00B6CE] pt-3">
                  <span>Solicitar información</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>

            {/* Horizontal Card: Diagnóstico */}
            <Link
              to={`/servicios/${diagnosis.slug}`}
              className="group md:col-span-3 lg:col-span-4 rounded-3xl bg-white border border-[#C5F4FA] p-6 sm:p-7 flex flex-col justify-between shadow-sm hover:border-[#00B6CE] hover:shadow-lg transition-all"
            >
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#C5F4FA]/50 text-[#071A29] flex items-center justify-center group-hover:bg-[#00B6CE] group-hover:text-white transition-colors">
                  <Activity className="w-5 h-5" />
                </div>
                <h3 className="font-display text-xl font-bold text-[#071A29]">
                  {diagnosis.title}
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {diagnosis.description}
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#00B6CE] pt-4">
                <span>Conocer más</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            {/* Highlighted Interactive Tool 1: Asistente Inteligente */}
            <Link
              to="/asistente"
              className="group md:col-span-3 lg:col-span-4 rounded-3xl experience-mesh-teal text-white p-6 sm:p-7 flex flex-col justify-between shadow-md hover:shadow-xl transition-all"
            >
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-white/15 backdrop-blur-md flex items-center justify-center text-[#C5F4FA]">
                  <Compass className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold text-[#C5F4FA]">
                  Herramienta inteligente
                </p>
                <h3 className="font-display text-xl font-bold">
                  Asistente: ¿qué necesita tu equipo?
                </h3>
                <p className="text-sm text-sky-50/90 leading-relaxed">
                  Configurador visual paso a paso para orientarte según el tipo de equipo y síntoma.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-white pt-4 group-hover:translate-x-1 transition-transform">
                <span>Iniciar asistente</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>

            {/* Highlighted Interactive Tool 2: Calculadora BTU + Asesoría */}
            <Link
              to="/calculadora"
              className="group md:col-span-6 lg:col-span-4 rounded-3xl bg-[#071A29] text-white p-6 sm:p-7 flex flex-col justify-between border border-[#00B6CE]/35 shadow-md hover:border-[#00B6CE] transition-all"
            >
              <div className="space-y-2.5">
                <div className="w-10 h-10 rounded-xl bg-[#00B6CE]/20 text-[#C5F4FA] flex items-center justify-center">
                  <Calculator className="w-5 h-5" />
                </div>
                <p className="text-xs font-semibold text-[#00B6CE]">
                  Nueva herramienta · {advisory.shortTitle}
                </p>
                <h3 className="font-display text-xl font-bold">
                  Calculadora de climatización
                </h3>
                <p className="text-sm text-slate-300 leading-relaxed">
                  Estima los BTU/h orientativos según área, altura, sol y personas en tu espacio.
                </p>
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C5F4FA] pt-4 group-hover:translate-x-1 transition-transform">
                <span>Calcular capacidad</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </span>
            </Link>
          </div>
        </div>
      </section>

      {/* SECTION 3: Glacier Light-to-Dark Conversion Band */}
      <section className="experience-mesh-glacier py-14 lg:py-18">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-8">
          <div className="max-w-2xl space-y-2.5">
            <div className="inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-[#071A29]">
              <Sparkles className="w-4 h-4 text-[#00B6CE]" />
              <span>{config.companyName} · {config.slogan}</span>
            </div>
            <h2
              className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#071A29]"
              style={{ textWrap: 'balance' }}
            >
              Consulta disponibilidad o recibe asesoría personalizada
            </h2>
            <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
              Escríbenos directamente por WhatsApp al <span className="font-semibold tabular-nums">+57 {config.phoneDisplay}</span> o completa nuestra solicitud guiada.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 min-h-[48px] px-5 py-3 text-sm font-bold text-white bg-[#071A29] hover:bg-[#00B6CE] rounded-xl shadow-md transition-colors whitespace-nowrap"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>Escribir por WhatsApp</span>
            </a>

            <Link
              to="/contacto"
              className="inline-flex items-center gap-2 min-h-[48px] px-5 py-3 text-sm font-semibold text-[#071A29] bg-white hover:bg-[#F4F8FA] border border-[#00B6CE]/45 rounded-xl transition-colors whitespace-nowrap"
            >
              <span>Todos los canales</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
