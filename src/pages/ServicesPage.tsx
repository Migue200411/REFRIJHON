import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  ArrowRight,
  Calculator,
  Check,
  Compass,
  ShieldCheck,
  Sparkles,
  Wrench,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ResilientImage } from '../components/ResilientImage';
import { useRefrijhon } from '../context/RefrijhonContext';
import { SERVICES_CATALOG } from '../data/refrijhonData';
import { ServiceItem } from '../types/refrijhon';

const ICON_MAP = {
  Wrench,
  ShieldCheck,
  Sparkles,
  Activity,
  Compass,
};

export function ServicesPage() {
  const navigate = useNavigate();
  const { setPrefillData } = useRefrijhon();

  const handleRequestService = (service: ServiceItem) => {
    setPrefillData({
      serviceId: service.id,
      equipmentType: 'Minisplit',
      sourceLabel: `Servicio seleccionado: "${service.title}". Completa los datos de tu equipo y contacto.`,
    });
    navigate(`/solicitar-servicio?servicio=${service.slug}`);
  };

  const maintenance = SERVICES_CATALOG[0];
  const installation = SERVICES_CATALOG[1];
  const diagnosis = SERVICES_CATALOG[2];
  const cleaning = SERVICES_CATALOG[3];
  const advisory = SERVICES_CATALOG[4];

  const renderActionRow = (service: ServiceItem, dark = false) => (
    <div className="flex flex-wrap items-center gap-2.5 pt-3">
      <button
        type="button"
        onClick={() => handleRequestService(service)}
        className={`inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2 text-sm font-bold rounded-xl transition-all duration-150 cursor-pointer whitespace-nowrap ${
          dark
            ? 'bg-[#C5F4FA] text-[#071A29] hover:bg-[#00B6CE] hover:text-white'
            : 'bg-[#071A29] text-white hover:bg-[#00B6CE]'
        }`}
      >
        <span>Solicitar servicio</span>
        <ArrowRight className="w-4 h-4 shrink-0" />
      </button>

      <Link
        to={`/servicios/${service.slug}`}
        className={`inline-flex items-center justify-center min-h-[44px] px-4 py-2 text-sm font-semibold rounded-xl transition-colors whitespace-nowrap ${
          dark
            ? 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
            : 'bg-[#F4F8FA] text-[#071A29] hover:bg-[#C5F4FA]/50 border border-[#C5F4FA]'
        }`}
      >
        Conocer más
      </Link>
    </div>
  );

  return (
    <>
      <PageMeta
        title="Servicios de Climatización y Minisplit | REFRIJHON"
        description="Descubre las soluciones de REFRIJHON: mantenimiento preventivo, instalación de minisplits, diagnóstico, limpieza de equipos y asesoría en climatización."
      />

      {/* Editorial Ice-White Header (Distinct from Home's Dark Hero) */}
      <section className="relative experience-mesh-ice pt-14 pb-12 lg:pt-20 lg:pb-16 border-b border-[#C5F4FA] overflow-hidden">
        <div className="absolute inset-0 cooling-dots-texture-dark opacity-45 pointer-events-none" />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex items-center gap-3">
                <span className="h-[3px] w-8 bg-[#C51B20] rounded-full" />
                <p className="text-xs sm:text-sm font-bold text-[#00B6CE]">
                  Catálogo de climatización · Equipos minisplit
                </p>
              </div>
              <h1
                className="font-display font-bold tracking-tight text-[#071A29] leading-[1.04]"
                style={{
                  fontSize: 'clamp(2.25rem, 4.4vw, 3.85rem)',
                  textWrap: 'balance',
                }}
              >
                Cuidado integral para cada etapa de tu{' '}
                <span className="text-[#00B6CE]">aire acondicionado.</span>
              </h1>
            </div>
            <div className="lg:col-span-4 space-y-3">
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Consulta disponibilidad y solicita atención personalizada según la necesidad de tu espacio residencial o comercial.
              </p>
              <Link
                to="/asistente"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-[#071A29] hover:text-[#00B6CE] transition-colors"
              >
                <span>¿No sabes qué servicio elegir? Usa el asistente</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* True Asymmetric Bento Grid Catalog */}
      <section className="py-14 lg:py-20 bg-[#F4F8FA]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-6 lg:grid-cols-12 gap-6">
            {/* 1. Large Feature Card: Mantenimiento Preventivo (7 cols, 2 rows) */}
            <article className="group md:col-span-6 lg:col-span-7 lg:row-span-2 relative rounded-3xl overflow-hidden bg-[#071A29] text-white flex flex-col justify-between min-h-[440px] shadow-xl">
              <ResilientImage
                src={maintenance.image}
                alt={maintenance.imageAlt}
                className="absolute inset-0 w-full h-full object-cover opacity-50 group-hover:scale-105 transition-transform duration-500"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#071A29] via-[#071A29]/75 to-[#071A29]/30"
              />

              <div className="relative z-10 p-7 sm:p-9 flex items-center justify-between">
                <div className="w-11 h-11 rounded-2xl bg-[#00B6CE] text-white flex items-center justify-center shadow-lg">
                  <ShieldCheck className="w-6 h-6" />
                </div>
                <span className="font-mono text-xs text-[#C5F4FA]">
                  {maintenance.number}
                </span>
              </div>

              <div className="relative z-10 p-7 sm:p-9 space-y-4">
                <p className="text-xs font-semibold text-[#C5F4FA]">
                  {maintenance.kicker}
                </p>
                <h2 className="font-display text-2xl sm:text-4xl font-bold leading-tight">
                  {maintenance.title}
                </h2>
                <p className="text-sm sm:text-base text-slate-200 max-w-xl leading-relaxed">
                  {maintenance.description}
                </p>

                <ul className="space-y-1.5 pt-1">
                  {maintenance.benefits.map((b, i) => (
                    <li
                      key={i}
                      className="flex items-start gap-2 text-xs sm:text-sm text-[#C5F4FA]/95"
                    >
                      <Check className="w-4 h-4 text-[#00B6CE] shrink-0 mt-0.5" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>

                {renderActionRow(maintenance, true)}
              </div>
            </article>

            {/* 2. Tall Vertical Card: Instalación de Minisplits (5 cols, 2 rows) */}
            <article className="group md:col-span-6 lg:col-span-5 lg:row-span-2 rounded-3xl bg-white border border-[#C5F4FA] hover:border-[#00B6CE] overflow-hidden flex flex-col justify-between shadow-sm hover:shadow-xl transition-all duration-200">
              <div>
                <div className="aspect-[4/3] overflow-hidden bg-[#071A29] relative">
                  <ResilientImage
                    src={installation.image}
                    alt={installation.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <div className="p-6 sm:p-7 space-y-3">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#00B6CE]">
                      {installation.kicker}
                    </span>
                    <span className="font-mono text-slate-400">
                      {installation.number}
                    </span>
                  </div>
                  <h2 className="font-display text-2xl font-bold text-[#071A29]">
                    {installation.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {installation.description}
                  </p>
                  <ul className="space-y-1.5 pt-2 border-t border-slate-100">
                    {installation.benefits.map((b, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs sm:text-sm text-slate-600"
                      >
                        <Check className="w-4 h-4 text-[#00B6CE] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-6 sm:px-7 pb-7">
                {renderActionRow(installation)}
              </div>
            </article>

            {/* 3. Horizontal Card: Diagnóstico y Reparación (7 cols) */}
            <article className="group md:col-span-6 lg:col-span-7 rounded-3xl bg-white border border-[#C5F4FA] hover:border-[#00B6CE] overflow-hidden grid grid-cols-1 sm:grid-cols-12 shadow-sm hover:shadow-xl transition-all duration-200">
              <div className="sm:col-span-5 relative min-h-[220px] overflow-hidden bg-[#071A29]">
                <ResilientImage
                  src={diagnosis.image}
                  alt={diagnosis.imageAlt}
                  className="w-full h-full object-cover sm:absolute sm:inset-0 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-4">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#00B6CE]">
                      {diagnosis.kicker}
                    </span>
                    <Activity className="w-4 h-4 text-[#00B6CE]" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#071A29]">
                    {diagnosis.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {diagnosis.description}
                  </p>
                  <ul className="space-y-1 pt-1">
                    {diagnosis.benefits.slice(0, 2).map((b, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-slate-600"
                      >
                        <Check className="w-3.5 h-3.5 text-[#00B6CE] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {renderActionRow(diagnosis)}
              </div>
            </article>

            {/* 4. Interactive Card: Limpieza de Equipos (5 cols) */}
            <article className="group md:col-span-6 lg:col-span-5 rounded-3xl experience-mesh-glacier border border-[#C5F4FA] hover:border-[#00B6CE] overflow-hidden flex flex-col justify-between p-6 sm:p-7 shadow-sm hover:shadow-xl transition-all duration-200">
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div className="w-10 h-10 rounded-xl bg-white text-[#00B6CE] flex items-center justify-center shadow-sm">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs font-semibold text-[#071A29]/60">
                    {cleaning.number}
                  </span>
                </div>

                <div className="aspect-[16/9] rounded-2xl overflow-hidden bg-[#071A29]">
                  <ResilientImage
                    src={cleaning.image}
                    alt={cleaning.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>

                <div className="space-y-2">
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#071A29]">
                    {cleaning.title}
                  </h2>
                  <p className="text-sm text-slate-700 leading-relaxed">
                    {cleaning.description}
                  </p>
                </div>
              </div>
              {renderActionRow(cleaning)}
            </article>

            {/* 5. Interactive Card: Asesoría en Climatización (7 cols) */}
            <article className="group md:col-span-6 lg:col-span-7 rounded-3xl bg-white border border-[#C5F4FA] hover:border-[#00B6CE] overflow-hidden grid grid-cols-1 sm:grid-cols-12 shadow-sm hover:shadow-xl transition-all duration-200">
              <div className="sm:col-span-7 p-6 sm:p-7 flex flex-col justify-between space-y-4 order-2 sm:order-1">
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-semibold text-[#00B6CE]">
                      {advisory.kicker}
                    </span>
                    <Compass className="w-4 h-4 text-[#00B6CE]" />
                  </div>
                  <h2 className="font-display text-xl sm:text-2xl font-bold text-[#071A29]">
                    {advisory.title}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {advisory.description}
                  </p>
                  <ul className="space-y-1 pt-1">
                    {advisory.benefits.slice(0, 2).map((b, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-xs text-slate-600"
                      >
                        <Check className="w-3.5 h-3.5 text-[#00B6CE] shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                {renderActionRow(advisory)}
              </div>
              <div className="sm:col-span-5 relative min-h-[220px] overflow-hidden bg-[#071A29] order-1 sm:order-2">
                <ResilientImage
                  src={advisory.image}
                  alt={advisory.imageAlt}
                  className="w-full h-full object-cover sm:absolute sm:inset-0 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            </article>

            {/* 6. Highlighted Smart Tools Card (5 cols) */}
            <div className="md:col-span-6 lg:col-span-5 rounded-3xl experience-mesh-teal text-white p-6 sm:p-8 flex flex-col justify-between shadow-lg">
              <div className="space-y-3">
                <p className="text-xs font-semibold text-[#C5F4FA]">
                  Herramientas inteligentes REFRIJHON
                </p>
                <h2 className="font-display text-2xl font-bold leading-snug">
                  Asistente guiado y Calculadora BTU
                </h2>
                <p className="text-sm text-sky-50/90 leading-relaxed">
                  Si aún no estás seguro de qué servicio o capacidad requiere tu espacio, utiliza nuestras herramientas interactivas antes de enviarnos tu solicitud.
                </p>
              </div>

              <div className="pt-6 space-y-2.5">
                <Link
                  to="/asistente"
                  className="w-full inline-flex items-center justify-between gap-2 min-h-[46px] px-4 py-2.5 text-sm font-bold text-[#071A29] bg-white hover:bg-[#C5F4FA] rounded-xl transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Compass className="w-4 h-4 text-[#00B6CE]" />
                    <span>Asistente: ¿qué servicio necesitas?</span>
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>

                <Link
                  to="/calculadora"
                  className="w-full inline-flex items-center justify-between gap-2 min-h-[46px] px-4 py-2.5 text-sm font-semibold text-white bg-[#071A29]/60 hover:bg-[#071A29] border border-white/25 rounded-xl transition-colors"
                >
                  <span className="inline-flex items-center gap-2">
                    <Calculator className="w-4 h-4 text-[#C5F4FA]" />
                    <span>Calculadora de capacidad BTU/h</span>
                  </span>
                  <ArrowRight className="w-4 h-4 shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
