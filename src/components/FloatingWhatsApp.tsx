import { MessageCircle } from 'lucide-react';
import { useRefrijhon } from '../context/RefrijhonContext';
import {
  buildGeneralConsultationMessage,
  buildWhatsAppUrl,
} from '../utils/whatsapp';

export function FloatingWhatsApp() {
  const { config } = useRefrijhon();
  const url = buildWhatsAppUrl(
    config.whatsappDigits,
    buildGeneralConsultationMessage()
  );

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Consultar con REFRIJHON por WhatsApp"
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 inline-flex items-center gap-2 h-11 sm:h-12 px-4 sm:px-5 rounded-full bg-[#00B6CE] hover:bg-[#071A29] text-white shadow-lg shadow-[#071A29]/30 ring-2 ring-[#C5F4FA]/80 transition-all duration-150 hover:scale-[1.03] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C5F4FA] focus-visible:ring-offset-2"
    >
      <MessageCircle className="w-5 h-5 shrink-0" />
      <span className="text-xs sm:text-sm font-semibold">WhatsApp</span>
    </a>
  );
}
