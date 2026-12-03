import { AssistantEquipmentId, SpaceTypeId } from '../types/refrijhon';

export function EquipmentIllustration({
  type,
  active = false,
}: {
  type: AssistantEquipmentId;
  active?: boolean;
}) {
  const accent = active ? '#00B6CE' : '#071A29';
  const softFill = active ? '#C5F4FA' : '#E5F3F7';

  switch (type) {
    case 'minisplit':
      return (
        <svg viewBox="0 0 120 76" fill="none" className="w-24 h-16">
          {/* Indoor unit */}
          <rect
            x="10"
            y="14"
            width="100"
            height="32"
            rx="7"
            fill="#FFFFFF"
            stroke={accent}
            strokeWidth="2"
          />
          <rect x="18" y="34" width="84" height="6" rx="2" fill={softFill} />
          <line x1="22" y1="37" x2="98" y2="37" stroke={accent} strokeWidth="1.2" />
          {/* Cool airflow arcs */}
          <path
            d="M34 52 C32 58, 28 62, 24 66"
            stroke="#00B6CE"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M60 52 C60 58, 60 63, 60 68"
            stroke="#00B6CE"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          <path
            d="M86 52 C88 58, 92 62, 96 66"
            stroke="#00B6CE"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );

    case 'ventana':
      return (
        <svg viewBox="0 0 120 76" fill="none" className="w-24 h-16">
          {/* Wall/window frame */}
          <rect
            x="22"
            y="14"
            width="76"
            height="48"
            rx="5"
            fill="#FFFFFF"
            stroke={accent}
            strokeWidth="2"
          />
          {/* Left louver grille */}
          <rect x="29" y="21" width="40" height="34" rx="3" fill={softFill} />
          <line x1="33" y1="28" x2="65" y2="28" stroke={accent} strokeWidth="1.5" />
          <line x1="33" y1="35" x2="65" y2="35" stroke={accent} strokeWidth="1.5" />
          <line x1="33" y1="42" x2="65" y2="42" stroke={accent} strokeWidth="1.5" />
          <line x1="33" y1="49" x2="65" y2="49" stroke={accent} strokeWidth="1.5" />
          {/* Right control panel */}
          <rect
            x="74"
            y="21"
            width="17"
            height="34"
            rx="3"
            fill="#F4F8FA"
            stroke={accent}
            strokeWidth="1.2"
          />
          <circle cx="82.5" cy="30" r="3" fill="#00B6CE" />
          <circle cx="82.5" cy="41" r="3" fill={accent} />
        </svg>
      );

    case 'portatil':
      return (
        <svg viewBox="0 0 120 76" fill="none" className="w-24 h-16">
          {/* Rolling body */}
          <rect
            x="38"
            y="12"
            width="36"
            height="48"
            rx="8"
            fill="#FFFFFF"
            stroke={accent}
            strokeWidth="2"
          />
          {/* Top vent */}
          <rect x="44" y="19" width="24" height="14" rx="3" fill={softFill} />
          <line x1="47" y1="24" x2="65" y2="24" stroke={accent} strokeWidth="1.4" />
          <line x1="47" y1="29" x2="65" y2="29" stroke={accent} strokeWidth="1.4" />
          {/* Exhaust hose */}
          <path
            d="M74 44 C86 44, 88 26, 98 22"
            stroke={accent}
            strokeWidth="5"
            strokeLinecap="round"
            opacity="0.35"
          />
          <path
            d="M74 44 C86 44, 88 26, 98 22"
            stroke={accent}
            strokeWidth="1.5"
            strokeDasharray="3 3"
            strokeLinecap="round"
          />
          {/* Wheels */}
          <circle cx="46" cy="63" r="3" fill={accent} />
          <circle cx="66" cy="63" r="3" fill={accent} />
        </svg>
      );

    case 'piso-techo':
      return (
        <svg viewBox="0 0 120 76" fill="none" className="w-24 h-16">
          {/* Commercial console */}
          <rect
            x="12"
            y="18"
            width="96"
            height="34"
            rx="6"
            fill="#FFFFFF"
            stroke={accent}
            strokeWidth="2"
          />
          <rect x="18" y="23" width="84" height="10" rx="2.5" fill={softFill} />
          <line x1="22" y1="28" x2="98" y2="28" stroke="#00B6CE" strokeWidth="1.8" />
          <rect x="18" y="38" width="84" height="8" rx="2" fill="#F4F8FA" />
          {/* Support legs / mounting */}
          <rect x="20" y="52" width="10" height="8" rx="2" fill={accent} />
          <rect x="90" y="52" width="10" height="8" rx="2" fill={accent} />
        </svg>
      );

    case 'no-seguro':
    default:
      return (
        <svg viewBox="0 0 120 76" fill="none" className="w-24 h-16">
          <circle
            cx="60"
            cy="38"
            r="24"
            fill={softFill}
            stroke={accent}
            strokeWidth="2"
          />
          <path
            d="M53 31 C53 26.5, 56.5 24, 60.5 24 C64.5 24, 67.5 26.5, 67.5 30.2 C67.5 33.5, 64.5 35, 62 36.8 C60.5 38, 60 39.5, 60 42"
            stroke={accent}
            strokeWidth="2.5"
            strokeLinecap="round"
          />
          <circle cx="60" cy="49" r="2" fill="#00B6CE" />
        </svg>
      );
  }
}

export function SpaceIllustration({
  type,
  active = false,
}: {
  type: SpaceTypeId;
  active?: boolean;
}) {
  const stroke = active ? '#00B6CE' : '#071A29';
  const fill = active ? '#C5F4FA' : '#E6F4F8';

  switch (type) {
    case 'dormitorio':
      return (
        <svg viewBox="0 0 80 56" fill="none" className="w-16 h-12">
          <rect x="10" y="24" width="60" height="18" rx="4" fill={fill} stroke={stroke} strokeWidth="1.8" />
          <rect x="14" y="16" width="18" height="10" rx="3" fill="#FFF" stroke={stroke} strokeWidth="1.5" />
          <path d="M10 42 V48 M70 42 V48" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'sala':
      return (
        <svg viewBox="0 0 80 56" fill="none" className="w-16 h-12">
          <rect x="12" y="22" width="56" height="20" rx="5" fill={fill} stroke={stroke} strokeWidth="1.8" />
          <rect x="18" y="14" width="44" height="12" rx="3" fill="#FFF" stroke={stroke} strokeWidth="1.5" />
          <rect x="8" y="27" width="8" height="15" rx="2" fill="#FFF" stroke={stroke} strokeWidth="1.5" />
          <rect x="64" y="27" width="8" height="15" rx="2" fill="#FFF" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
    case 'oficina':
      return (
        <svg viewBox="0 0 80 56" fill="none" className="w-16 h-12">
          <rect x="22" y="12" width="36" height="22" rx="3" fill={fill} stroke={stroke} strokeWidth="1.8" />
          <line x1="12" y1="42" x2="68" y2="42" stroke={stroke} strokeWidth="2" strokeLinecap="round" />
          <line x1="40" y1="34" x2="40" y2="42" stroke={stroke} strokeWidth="2" />
        </svg>
      );
    case 'comercial':
      return (
        <svg viewBox="0 0 80 56" fill="none" className="w-16 h-12">
          <rect x="12" y="18" width="56" height="28" rx="3" fill={fill} stroke={stroke} strokeWidth="1.8" />
          <path d="M10 18 L18 10 H62 L70 18 Z" fill="#FFF" stroke={stroke} strokeWidth="1.8" />
          <rect x="33" y="28" width="14" height="18" rx="1.5" fill="#FFF" stroke={stroke} strokeWidth="1.5" />
        </svg>
      );
  }
}
