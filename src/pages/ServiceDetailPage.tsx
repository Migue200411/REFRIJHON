import { Link, useNavigate, useParams } from 'react-router-dom';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  MessageCircle,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { ResilientImage } from '../components/ResilientImage';
import { useRefrijhon } from '../context/RefrijhonContext';
import { getServiceBySlug, SERVICES_CATALOG } from '../data/refrijhonData';
import { buildWhatsAppUrl } from '../utils/whatsapp';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const navigate = useNavigate();
  const { config, setPrefillData } = useRefrijhon();

  const service = getServiceBySlug(slug);

  if (!service) {
    return (
      <section className="experience-mesh-ice flex-1 py-20 px-4">
        <div className="max-w-2xl mx-auto bg-white rounded-2xl border border-[#C5F4FA] p-8 text-center space-y-4">
          <h1 className="font-display text-2xl font-bold text-[#071A29]">
            Servicio no encontrado
          </h1>
          <p className="text-slate-600 text-sm">
            El servicio que buscas no existe. Puedes explorar todas nuestras soluciones disponibles.
          </p>
          <Link
            to="/servicios"
            className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-bold text-white bg-[#00B6CE] hover:bg-[#071A29] rounded-xl"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Volver a Servicios</span>
          </Link>
        </div>
      </section>
    );
  }

  const handleRequestThis = () => {
    setPrefillData({
      serviceId: service.id,
      equipmentType: 'Minisplit',
      sourceLabel: `Servicio seleccionado: "${service.title}". Completa los pasos para enviar tu solicitud.`,
    });
    navigate(`/solicitar-servicio?servicio=${service.slug}`);
  };

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappDigits,
    `Hola, equipo de REFRIJHON. Quisiera solicitar información sobre el servicio: ${service.title}. Muchas gracias.`
  );

  const otherServices = SERVICES_CATALOG.filter((s) => s.id !== service.id);

  return (
    <>
      <PageMeta
        title={`${service.title} | REFRIJHON`}
        description={service.description}
      />

      {/* Editorial Detail Header */}
      <section className="experience-mesh-petrol text-white py-12 lg:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Link
            to="/servicios"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#C5F4FA] hover:text-white mb-6 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Todos los servicios</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 space-y-4">
              <p className="text-xs sm:text-sm font-semibold text-[#00B6CE]">
                {service.number} · {service.kicker}
              </p>
              <h1
                className="font-display text-3xl sm:text-5xl font-bold tracking-tight"
                style={{ textWrap: 'balance' }}
              >
                {service.title}
              </h1>
              <p className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-2xl">
                {service.longDescription}
              </p>

              <div className="pt-3 flex flex-col sm:flex-row gap-3">
                <button
                  type="button"
                  onClick={handleRequestThis}
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-bold text-[#071A29] bg-[#C5F4FA] hover:bg-[#00B6CE] hover:text-white rounded-xl transition-colors cursor-pointer whitespace-nowrap"
                >
                  <span>Solicitar servicio</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 min-h-[48px] px-6 py-3 text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/25 rounded-xl transition-colors whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4 text-[#C5F4FA]" />
                  <span>Consultar disponibilidad</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-3xl overflow-hidden border border-[#C5F4FA]/30 shadow-2xl aspect-[4/3] bg-[#071A29]">
                <ResilientImage
                  src={service.image}
                  alt={service.imageAlt}
                  fallbackLabel={service.shortTitle}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Detail Breakdown */}
      <section className="experience-mesh-ice py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-white rounded-3xl border border-[#C5F4FA] p-6 sm:p-8 space-y-4 shadow-sm">
              <h2 className="font-display text-xl font-bold text-[#071A29]">
                Beneficios para tu espacio
              </h2>
              <ul className="space-y-3">
                {service.benefits.map((b, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                    <CheckCircle2 className="w-5 h-5 text-[#00B6CE] shrink-0 mt-0.5" />
                    <span className="leading-relaxed">{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-white rounded-3xl border border-[#C5F4FA] p-6 sm:p-8 space-y-4 shadow-sm">
              <h2 className="font-display text-xl font-bold text-[#071A29]">
                ¿Cuándo conviene solicitarlo?
              </h2>
              <ul className="space-y-3">
                {service.idealWhen.map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-sm text-slate-700">
                    <span className="font-mono text-xs font-bold text-[#00B6CE] mt-0.5">
                      0{i + 1}.
                    </span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Other Services */}
          <div className="pt-4">
            <h3 className="font-display text-lg font-bold text-[#071A29] mb-4">
              Explora otras soluciones
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {otherServices.map((other) => (
                <Link
                  key={other.id}
                  to={`/servicios/${other.slug}`}
                  className="bg-white hover:bg-[#C5F4FA]/25 rounded-2xl border border-[#C5F4FA] hover:border-[#00B6CE] p-5 transition-all"
                >
                  <p className="font-mono text-xs text-[#00B6CE] mb-1">
                    {other.number}
                  </p>
                  <p className="font-display text-sm font-bold text-[#071A29]">
                    {other.title}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
