import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { mockData } from '../data/mock';

const WhatsAppButton = () => {
  const { contact } = mockData;
  const [showTooltip, setShowTooltip] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    // Show button with animation after page load
    setTimeout(() => setIsVisible(true), 1000);
  }, []);

  const handleWhatsAppClick = () => {
    const message = encodeURIComponent(contact.defaultMessage);
    const whatsappUrl = `https://wa.me/${contact.whatsapp}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  return (
    <div className={`fixed bottom-6 right-6 z-50 transition-all duration-500 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'}`}>
      {/* Tooltip */}
      {showTooltip && (
        <div className="absolute bottom-full right-0 mb-2 mr-2 bg-white text-[rgb(17,17,19)] px-4 py-2 rounded-lg shadow-lg whitespace-nowrap animate-fade-in">
          <p className="text-sm font-medium">Chat with us</p>
          <div className="absolute bottom-0 right-4 transform translate-y-1/2 rotate-45 w-2 h-2 bg-white"></div>
        </div>
      )}

      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="group relative w-16 h-16 bg-[#25D366] rounded-full shadow-lg hover:shadow-2xl transition-all duration-300 hover:scale-110 flex items-center justify-center"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle size={28} className="text-white" />
        
        {/* Pulse animation */}
        <span className="absolute inset-0 rounded-full bg-[#25D366] animate-ping opacity-75"></span>
      </button>
    </div>
  );
};

export default WhatsAppButton;
