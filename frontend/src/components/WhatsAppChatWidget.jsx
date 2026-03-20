import React, { useState, useEffect } from 'react';
import { MessageCircle, X, Send, Phone, Clock } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { contactData, businessHours } from '../utils/mock';

export const WhatsAppChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isVisible, setIsVisible] = useState(false);
  const [message, setMessage] = useState('');
  const [userName, setUserName] = useState('');
  const [showNameInput, setShowNameInput] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(true);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  const checkBusinessHours = () => {
    const now = new Date();
    const day = now.getDay();
    const hour = now.getHours();
    
    // Monday = 1, Saturday = 6, Sunday = 0
    const isWorkingDay = day >= 1 && day <= 6;
    const isWorkingHour = hour >= 10 && hour < 19;
    
    return isWorkingDay && isWorkingHour;
  };

  const isOnline = checkBusinessHours();

  const quickMessages = [
    "I want a free consultation",
    "Get a quote for my project",
    "See portfolio examples",
    "Discuss my requirements"
  ];

  const handleQuickMessage = (msg) => {
    setMessage(msg);
  };

  const handleSendMessage = () => {
    if (!userName.trim() && showNameInput) {
      return;
    }

    const phoneNumber = contactData.phone.replace(/\s+/g, '');
    const greeting = userName ? `Hi, I'm ${userName}. ` : 'Hi! ';
    const finalMessage = message.trim() || "I'd like to know more about your interior design services.";
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(greeting + finalMessage)}`;
    
    window.open(whatsappUrl, '_blank');
    setMessage('');
    setIsOpen(false);
  };

  const handleCallNow = () => {
    window.location.href = `tel:${contactData.phone}`;
  };

  if (!isVisible) return null;

  return (
    <>
      {/* Chat Widget Button */}
      {!isOpen && (
        <div className="fixed bottom-6 right-6 z-50 animate-fade-in">
          <button
            onClick={() => setIsOpen(true)}
            className="group relative bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white rounded-full p-4 shadow-2xl hover:shadow-green-500/50 transition-all duration-300 hover:scale-110"
            aria-label="Open WhatsApp Chat"
          >
            {/* Pulse animation */}
            <div className="absolute inset-0 rounded-full bg-green-500 animate-ping opacity-20"></div>
            
            <MessageCircle className="h-7 w-7 relative z-10" />
            
            {/* Online status badge */}
            <div className={`absolute -top-1 -right-1 h-4 w-4 rounded-full border-2 border-white ${
              isOnline ? 'bg-green-400' : 'bg-gray-400'
            }`}></div>

            {/* Notification badge */}
            <div className="absolute -top-1 -left-1 bg-rose-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-bounce">
              1
            </div>
          </button>

          {/* Tooltip */}
          <div className="absolute bottom-full right-0 mb-2 bg-white shadow-xl rounded-lg px-4 py-2 whitespace-nowrap animate-fade-in-up">
            <p className="text-sm font-semibold text-gray-900">Chat with us!</p>
            <p className="text-xs text-gray-600">We typically reply instantly</p>
          </div>
        </div>
      )}

      {/* Chat Window */}
      {isOpen && (
        <div className="fixed bottom-6 right-6 z-50 w-96 max-w-[calc(100vw-3rem)] bg-white rounded-2xl shadow-2xl overflow-hidden animate-slide-up">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-600 to-green-700 p-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative">
                <img
                  src={contactData.instagramQR}
                  alt="Haarmony Interiors"
                  className="w-12 h-12 rounded-full border-2 border-white object-cover bg-white"
                />
                <div className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white ${
                  isOnline ? 'bg-green-400' : 'bg-gray-400'
                }`}></div>
              </div>
              <div>
                <h3 className="font-bold text-white">Haarmony Interiors</h3>
                <p className="text-xs text-green-100 flex items-center gap-1">
                  {isOnline ? (
                    <>● Online - Available now</>
                  ) : (
                    <>
                      <Clock className="h-3 w-3" />
                      Offline - Will reply soon
                    </>
                  )}
                </p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:bg-white/20 rounded-full p-2 transition-colors"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          {/* Chat Body */}
          <div className="bg-gray-50 p-4 max-h-96 overflow-y-auto">
            {/* Welcome Message */}
            <div className="bg-white rounded-lg p-4 shadow-sm mb-4 animate-fade-in">
              <p className="text-sm text-gray-900 mb-2">
                👋 <strong>Hello! Welcome to Haarmony Interiors</strong>
              </p>
              <p className="text-sm text-gray-600 mb-2">
                We're here to help transform your space into something beautiful!
              </p>
              <p className="text-xs text-gray-500">
                How can we assist you today?
              </p>
            </div>

            {/* Quick Action Buttons */}
            <div className="space-y-2 mb-4">
              {quickMessages.map((msg, index) => (
                <button
                  key={index}
                  onClick={() => handleQuickMessage(msg)}
                  className="w-full bg-white hover:bg-green-50 border border-gray-200 hover:border-green-500 rounded-lg p-3 text-left text-sm text-gray-700 hover:text-green-700 transition-all duration-200 shadow-sm"
                >
                  💬 {msg}
                </button>
              ))}
            </div>

            {/* Business Hours Info */}
            <div className="bg-green-50 border border-green-200 rounded-lg p-3 text-xs text-green-800 mb-4">
              <p className="font-semibold mb-1">📅 Business Hours:</p>
              <p>{businessHours.weekdays}</p>
              <p>{businessHours.sunday}</p>
            </div>

            {/* Call Now Option */}
            <button
              onClick={handleCallNow}
              className="w-full bg-gradient-to-r from-rose-500 to-pink-500 hover:from-rose-600 hover:to-pink-600 text-white rounded-lg p-3 text-sm font-semibold flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all duration-300"
            >
              <Phone className="h-4 w-4" />
              Call Now: {contactData.phone}
            </button>
          </div>

          {/* Input Area */}
          <div className="bg-white p-4 border-t border-gray-200">
            {showNameInput && !userName ? (
              <div className="space-y-3">
                <Input
                  type="text"
                  placeholder="Enter your name (optional)"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full"
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      setShowNameInput(false);
                    }
                  }}
                />
                <Button
                  onClick={() => setShowNameInput(false)}
                  className="w-full bg-green-600 hover:bg-green-700 text-white"
                >
                  Continue
                </Button>
              </div>
            ) : (
              <div className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Type your message..."
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  onKeyPress={(e) => {
                    if (e.key === 'Enter') {
                      handleSendMessage();
                    }
                  }}
                  className="flex-1"
                />
                <Button
                  onClick={handleSendMessage}
                  className="bg-green-600 hover:bg-green-700 text-white px-4"
                >
                  <Send className="h-5 w-5" />
                </Button>
              </div>
            )}
            <p className="text-xs text-gray-500 mt-2 text-center">
              Powered by WhatsApp Business
            </p>
          </div>
        </div>
      )}
    </>
  );
};
