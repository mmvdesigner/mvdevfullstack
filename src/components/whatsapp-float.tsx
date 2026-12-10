import { MessageCircle } from 'lucide-react';
import { portfolioData } from '@/data/portfolio';

export default function WhatsAppFloat() {
  return (
    <a
      href={portfolioData.contact.whatsapp.link}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir demonstração no WhatsApp"
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2 bg-emerald-500 hover:bg-emerald-400 text-white font-medium pl-4 pr-5 py-3 rounded-full shadow-lg shadow-emerald-500/25 transition-all hover:scale-105"
    >
      <MessageCircle size={22} />
      <span className="hidden sm:inline">Pedir demonstração</span>
    </a>
  );
}
