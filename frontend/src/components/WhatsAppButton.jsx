import React, { useState, useEffect } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { contactData } from '../utils/mock';

export const WhatsAppButton = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);

  useEffect(() => {
    // Show button after a short delay
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 1000);

    return () => clearTimeout(timer);
  }, []);

  const handleWhatsAppClick = () => {
    // Format phone number for WhatsApp (remove spaces and special characters except +)
    const phoneNumber = contactData.phone.replace(/\s+/g, '');
    const message = encodeURIComponent('Hi! I found your interior design services and would like to discuss a project.');
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;
    window.open(whatsappUrl, '_blank');
  };

  if (!isVisible) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2">
      {/* Tooltip */}
      {showTooltip && (
        <div className="bg-white shadow-xl rounded-lg px-4 py-3 mr-2 max-w-xs animate-slide-up">
          <div className="flex items-start justify-between gap-2">
            <div>
              <p className="font-semibold text-gray-900 text-sm mb-1">
                Chat with us on WhatsApp!
              </p>
              <p className="text-xs text-gray-600">
                Quick response for your interior design queries
              </p>
            </div>
            <button
              onClick={() => setShowTooltip(false)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>
      )}

      {/* WhatsApp Button */}
      <button
        onClick={handleWhatsAppClick}
        onMouseEnter={() => setShowTooltip(true)}
        onMouseLeave={() => setShowTooltip(false)}
        className="group relative bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-full p-4 shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-110 animate-fade-in"
        aria-label="Chat on WhatsApp"
      >
        {/* Pulse animation ring */}
        <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></div>
        
        {/* Icon */}
        <MessageCircle className="h-7 w-7 relative z-10" />
        
        {/* Notification badge */}
        <div className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-bounce">
          1
        </div>
      </button>
    </div>
  );
};
