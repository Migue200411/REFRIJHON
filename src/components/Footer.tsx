import { useState } from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MessageCircle, Phone, X } from 'lucide-react';
import { useRefrijhon } from '../context/RefrijhonContext';
import {
  buildGeneralConsultationMessage,
  buildMailtoUrl,
  buildTelUrl,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { OfficialLogo } from './OfficialLogo';

export function Footer() {
  const { config } = useRefrijhon();
  const [privacyOpen, setPrivacyOpen] = useState(false);
  const year = new Date().getFullYear();

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappDigits,
    buildGeneralConsultationMessage()
  );
  const telUrl = buildTelUrl(config.phoneDisplay);
  const mailUrl = buildMailtoUrl(
    config.email,
    'Consulta de servicio – REFRIJHON',
    'Hola, equipo de REFRIJHON. Me gustaría solicitar información sobre sus servicios.'
  );

  return (
    <footer className="relative bg-[#071A29] text-slate-300 border-t border-[#C5F4FA]/15 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] h-40 rounded-full blur-3xl opacity-20"
        style={{
          background:
            'radial-gradient(circle, rgba(0,182,206,0.95) 0%, transparent 70%)',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-10 pb-10 border-b border-white/10">
          {/* Brand Column with Official Logo */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <OfficialLogo size="lg" showWordmark={false} darkSurface />
              <div>
                <p className="font-display text-xl font-bold tracking-tight text-white">
                  {config.companyName}
                </p>
                <p className="text-sm font-semibold text-[#C5F4FA]">
                  {config.slogan}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  {config.sector} · Especialistas en {config.specialty.toLowerCase()}
                </p>
              </div>
            </div>
            <p className="text-sm text-slate-300/90 max-w-md leading-relaxed">
              Soluciones en climatización para que disfrutes de tus espacios con la tranquilidad y frescura que necesitas.
            </p>
          </div>

          {/* Navigation Links */}
          <div className="md:col-span-3 space-y-3">
            <p className="font-display text-sm font-semibold text-white">
              Navegación
            </p>
            <ul className="space-y-2 text-sm">
              {[
                { to: '/', label: 'Inicio' },
                { to: '/servicios', label: 'Servicios' },
                { to: '/asistente', label: 'Asistente inteligente' },
                { to: '/calculadora', label: 'Calculadora BTU' },
                { to: '/solicitar-servicio', label: 'Solicitar servicio' },
                { to: '/nosotros', label: 'Nosotros' },
                { to: '/contacto', label: 'Contacto' },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-slate-300 hover:text-[#C5F4FA] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Official Contact & Social */}
          <div className="md:col-span-4 space-y-3 text-sm">
            <p className="font-display text-sm font-semibold text-white">
              Canales oficiales
            </p>
            <ul className="space-y-2.5">
              <li>
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-[#C5F4FA] transition-colors tabular-nums"
                >
                  <MessageCircle className="w-4 h-4 text-[#00B6CE] shrink-0" />
                  <span>WhatsApp: +57 {config.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={telUrl}
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-[#C5F4FA] transition-colors tabular-nums"
                >
                  <Phone className="w-4 h-4 text-[#00B6CE] shrink-0" />
                  <span>Teléfono: {config.phoneDisplay}</span>
                </a>
              </li>
              <li>
                <a
                  href={mailUrl}
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-[#C5F4FA] transition-colors break-all"
                >
                  <Mail className="w-4 h-4 text-[#00B6CE] shrink-0" />
                  <span>{config.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-[#C5F4FA] transition-colors"
                >
                  <Instagram className="w-4 h-4 text-[#00B6CE] shrink-0" />
                  <span>{config.instagramHandle}</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Legal & Attribution Row */}
        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-slate-400">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <p>
              © {year} {config.companyName}. Todos los derechos reservados.
            </p>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="text-slate-300 hover:text-[#C5F4FA] underline underline-offset-4 cursor-pointer"
            >
              Aviso de privacidad
            </button>
          </div>

          <p className="text-slate-400/90">
            Diseñado y desarrollado por{' '}
            <span className="text-slate-200 font-medium">ActiNexo</span>
          </p>
        </div>
      </div>

      {/* Basic Privacy Notice Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
        >
          <div className="bg-white text-[#071A29] rounded-2xl max-w-lg w-full p-6 sm:p-7 shadow-2xl border border-[#C5F4FA] space-y-4">
            <div className="flex items-start justify-between gap-4">
              <h3 id="privacy-title" className="font-display text-xl font-bold">
                Aviso de privacidad básico
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Cerrar aviso de privacidad"
                className="p-1.5 rounded-lg text-slate-500 hover:bg-slate-100 hover:text-[#071A29] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="text-sm text-slate-600 space-y-3 leading-relaxed">
              <p>
                Los datos que ingreses en los formularios, la calculadora o el asistente interactivo de <strong>REFRIJHON</strong> se utilizan exclusivamente para organizar tu consulta y permitirte enviarla de manera voluntaria a través de WhatsApp o correo electrónico.
              </p>
              <p>
                Este sitio no almacena bases de datos personales en servidores externos ni comparte tu información con terceros ajenos a la atención de tu solicitud.
              </p>
              <p>
                Para consultas sobre tu información puedes escribir a{' '}
                <a
                  href={`mailto:${config.email}`}
                  className="text-[#00B6CE] font-semibold underline"
                >
                  {config.email}
                </a>{' '}
                o comunicarte al{' '}
                <span className="tabular-nums">{config.phoneDisplay}</span>.
              </p>
            </div>
            <div className="pt-2 flex justify-end">
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                className="px-4 py-2 text-sm font-semibold text-white bg-[#071A29] hover:bg-[#00B6CE] rounded-xl transition-colors cursor-pointer"
              >
                Entendido
              </button>
            </div>
          </div>
        </div>
      )}
    </footer>
  );
}
