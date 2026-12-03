import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { motion } from 'motion/react';
import {
  Calculator,
  ChevronDown,
  Compass,
  Menu,
  MessageCircle,
  Phone,
  X,
} from 'lucide-react';
import { useRefrijhon } from '../context/RefrijhonContext';
import {
  buildGeneralConsultationMessage,
  buildTelUrl,
  buildWhatsAppUrl,
} from '../utils/whatsapp';
import { OfficialLogo } from './OfficialLogo';

export function Navbar() {
  const { config } = useRefrijhon();
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const whatsappUrl = buildWhatsAppUrl(
    config.whatsappDigits,
    buildGeneralConsultationMessage()
  );
  const telUrl = buildTelUrl(config.phoneDisplay);

  const isToolActive =
    location.pathname.startsWith('/asistente') ||
    location.pathname.startsWith('/calculadora');

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setToolsOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(e.target as Node)
      ) {
        setToolsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B6CE] rounded-sm ${
      isActive ? 'text-[#C5F4FA] font-semibold' : 'text-slate-200 hover:text-white'
    }`;

  return (
    <header
      className={`sticky top-0 z-40 transition-all duration-300 ${
        scrolled
          ? 'bg-[#071A29]/88 backdrop-blur-xl border-b border-[#C5F4FA]/15 shadow-lg shadow-[#071A29]/20'
          : 'bg-[#071A29]/95 backdrop-blur-md border-b border-white/10'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-[74px] flex items-center justify-between gap-6">
        {/* Zone 1: Official Logo */}
        <Link
          to="/"
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B6CE] rounded-lg shrink-0"
        >
          <OfficialLogo size="md" showWordmark darkSurface />
        </Link>

        {/* Zone 2: Clean Navigation with "Herramientas inteligentes" group */}
        <nav
          aria-label="Navegación principal"
          className="hidden lg:flex items-center gap-7"
        >
          <NavLink to="/" end className={navLinkClass}>
            {({ isActive }) => (
              <>
                <span>Inicio</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#00B6CE] rounded-full"
                  />
                )}
              </>
            )}
          </NavLink>

          <NavLink to="/servicios" className={navLinkClass}>
            {({ isActive }) => (
              <>
                <span>Servicios</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#00B6CE] rounded-full"
                  />
                )}
              </>
            )}
          </NavLink>

          {/* Dropdown: Herramientas inteligentes */}
          <div className="relative" ref={dropdownRef}>
            <button
              type="button"
              aria-expanded={toolsOpen}
              onClick={() => setToolsOpen((prev) => !prev)}
              className={`relative inline-flex items-center gap-1 py-2 text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B6CE] rounded-sm ${
                isToolActive
                  ? 'text-[#C5F4FA] font-semibold'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              <span>Herramientas inteligentes</span>
              <ChevronDown
                className={`w-4 h-4 transition-transform duration-150 ${
                  toolsOpen ? 'rotate-180 text-[#00B6CE]' : ''
                }`}
              />
              {isToolActive && (
                <motion.span
                  layoutId="nav-underline"
                  className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#00B6CE] rounded-full"
                />
              )}
            </button>

            {toolsOpen && (
              <div className="absolute left-0 top-full mt-2 w-72 rounded-2xl bg-[#071A29]/95 backdrop-blur-xl border border-[#C5F4FA]/20 shadow-2xl p-2 space-y-1 z-50">
                <NavLink
                  to="/asistente"
                  className={({ isActive }) =>
                    `flex items-start gap-3 p-3 rounded-xl transition-colors ${
                      isActive
                        ? 'bg-[#00B6CE]/20 text-white'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <Compass className="w-5 h-5 text-[#00B6CE] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-sm font-semibold">
                      Asistente inteligente
                    </span>
                    <span className="block text-xs text-slate-300 mt-0.5">
                      Encuentra la solución para tu equipo
                    </span>
                  </div>
                </NavLink>

                <NavLink
                  to="/calculadora"
                  className={({ isActive }) =>
                    `flex items-start gap-3 p-3 rounded-xl transition-colors ${
                      isActive
                        ? 'bg-[#00B6CE]/20 text-white'
                        : 'text-slate-200 hover:bg-white/10 hover:text-white'
                    }`
                  }
                >
                  <Calculator className="w-5 h-5 text-[#00B6CE] shrink-0 mt-0.5" />
                  <div>
                    <span className="block text-sm font-semibold">
                      Calculadora de climatización
                    </span>
                    <span className="block text-xs text-slate-300 mt-0.5">
                      Estima los BTU/h ideales para tu espacio
                    </span>
                  </div>
                </NavLink>
              </div>
            )}
          </div>

          <NavLink to="/solicitar-servicio" className={navLinkClass}>
            {({ isActive }) => (
              <>
                <span>Solicitar servicio</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#00B6CE] rounded-full"
                  />
                )}
              </>
            )}
          </NavLink>

          <NavLink to="/nosotros" className={navLinkClass}>
            {({ isActive }) => (
              <>
                <span>Nosotros</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#00B6CE] rounded-full"
                  />
                )}
              </>
            )}
          </NavLink>

          <NavLink to="/contacto" className={navLinkClass}>
            {({ isActive }) => (
              <>
                <span>Contacto</span>
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    className="absolute left-0 right-0 bottom-0 h-[2px] bg-[#00B6CE] rounded-full"
                  />
                )}
              </>
            )}
          </NavLink>
        </nav>

        {/* Zone 3: Direct WhatsApp CTA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center gap-2 px-4 py-2 text-xs md:text-sm font-semibold text-[#071A29] bg-[#C5F4FA] hover:bg-[#00B6CE] hover:text-white rounded-xl transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B6CE]"
          >
            <MessageCircle className="w-4 h-4 shrink-0" />
            <span>WhatsApp</span>
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00B6CE]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Elegant Mobile Menu */}
      {mobileOpen && (
        <div className="lg:hidden bg-[#071A29] border-t border-white/10 px-4 py-4 space-y-1.5">
          {[
            { to: '/', label: 'Inicio', end: true },
            { to: '/servicios', label: 'Servicios' },
            { to: '/solicitar-servicio', label: 'Solicitar servicio' },
            { to: '/nosotros', label: 'Nosotros' },
            { to: '/contacto', label: 'Contacto' },
          ].map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              className={({ isActive }) =>
                `flex items-center min-h-[44px] px-3.5 rounded-xl text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#00B6CE]/20 text-[#C5F4FA] border border-[#00B6CE]/40 font-semibold'
                    : 'text-slate-200 hover:bg-white/5 hover:text-white'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}

          {/* Smart Tools Group on Mobile */}
          <div className="pt-2 pb-1">
            <p className="px-3.5 pb-1.5 text-xs font-semibold text-[#00B6CE]">
              Herramientas inteligentes
            </p>
            <div className="space-y-1">
              <NavLink
                to="/asistente"
                className={({ isActive }) =>
                  `flex items-center gap-2.5 min-h-[44px] px-3.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#00B6CE]/20 text-[#C5F4FA] border border-[#00B6CE]/40 font-semibold'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <Compass className="w-4 h-4 text-[#00B6CE]" />
                <span>Asistente inteligente</span>
              </NavLink>

              <NavLink
                to="/calculadora"
                className={({ isActive }) =>
                  `flex items-center gap-2.5 min-h-[44px] px-3.5 rounded-xl text-sm font-medium transition-colors ${
                    isActive
                      ? 'bg-[#00B6CE]/20 text-[#C5F4FA] border border-[#00B6CE]/40 font-semibold'
                      : 'text-slate-200 hover:bg-white/5 hover:text-white'
                  }`
                }
              >
                <Calculator className="w-4 h-4 text-[#00B6CE]" />
                <span>Calculadora de climatización</span>
              </NavLink>
            </div>
          </div>

          <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2.5">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 text-xs sm:text-sm font-bold text-[#071A29] bg-[#C5F4FA] hover:bg-[#00B6CE] hover:text-white rounded-xl transition-colors"
            >
              <MessageCircle className="w-4 h-4 shrink-0" />
              <span>WhatsApp</span>
            </a>
            <a
              href={telUrl}
              className="flex items-center justify-center gap-2 min-h-[44px] px-3 py-2 text-xs sm:text-sm font-semibold text-white bg-white/10 hover:bg-white/15 border border-white/15 rounded-xl transition-colors"
            >
              <Phone className="w-4 h-4 shrink-0 text-[#C5F4FA]" />
              <span>Llamar</span>
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
