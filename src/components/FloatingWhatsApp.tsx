import { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

const FloatingWhatsApp = () => {
  const [isOpen, setIsOpen] = useState(false);

  const phoneNumber = '918012345678'; // Indian format with country code
  const message = 'Hi! I\'m interested in SmartHome solutions. Can you help me?';

  const handleClick = () => {
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      {/* Chat bubble */}
      <div
        className={`transition-all duration-300 ${
          isOpen
            ? 'opacity-100 translate-y-0'
            : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <div className="glass-card p-4 max-w-[280px] mb-2">
          <p className="text-sm text-muted-foreground">
            Need help with smart home solutions? Chat with us on WhatsApp!
          </p>
        </div>
      </div>

      {/* Button */}
      <button
        onClick={() => {
          if (!isOpen) {
            setIsOpen(true);
            // Auto open WhatsApp after showing bubble
            setTimeout(() => {
              handleClick();
            }, 800);
          } else {
            setIsOpen(false);
          }
        }}
        className="group relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110"
        style={{
          background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
          boxShadow: '0 8px 30px rgba(37, 211, 102, 0.35)',
        }}
        aria-label="Chat on WhatsApp"
      >
        {isOpen ? (
          <X className="w-6 h-6 text-white" />
        ) : (
          <MessageCircle className="w-6 h-6 text-white fill-white" />
        )}
        
        {/* Subtle pulse ring — pauses when reduced motion preferred */}
        <span className="absolute inset-0 rounded-full opacity-30 animate-[pulse_3s_ease-in-out_infinite] motion-reduce:animate-none"
          style={{
            background: 'linear-gradient(135deg, #25D366 0%, #128C7E 100%)',
          }}
        />
      </button>
    </div>
  );
};

export default FloatingWhatsApp;
