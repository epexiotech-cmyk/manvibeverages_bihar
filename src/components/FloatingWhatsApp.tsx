import { MessageCircle } from 'lucide-react';
import { buildWhatsAppUrl } from '../config/siteConfig';

export function FloatingWhatsApp() {
  return (
    <div className="fixed bottom-5 right-5 z-50">
      <div className="relative flex items-center justify-center">
        {/* Gentle Pulse Ring */}
        <span
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-emerald-400 animate-pulse-ring"
        />

        <a
          href={buildWhatsAppUrl()}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp with Manvi Beverages"
          className="relative inline-flex items-center gap-2 rounded-full bg-emerald-500 hover:bg-emerald-400 text-white px-4 py-3.5 sm:px-5 shadow-lg hover:scale-105 active:scale-95 transition-all"
        >
          <MessageCircle className="h-6 w-6" />
          <span className="hidden sm:inline text-sm font-bold">WhatsApp</span>
        </a>
      </div>
    </div>
  );
}
