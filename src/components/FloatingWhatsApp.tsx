import { MessageCircle } from 'lucide-react';

const FloatingWhatsApp = () => {
  return (
    <a 
      href="https://wa.me/2250716386010" 
      target="_blank" 
      rel="noopener noreferrer"
      className="fixed bottom-24 right-6 bg-green-500 text-white p-4 rounded-full shadow-2xl z-40 md:hidden flex items-center justify-center transition-transform hover:scale-110 active:scale-95"
      aria-label="Contactez-nous sur WhatsApp"
    >
      <MessageCircle size={24} />
      <span className="absolute -top-1 -right-1 flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
      </span>
    </a>
  );
};

export default FloatingWhatsApp;
