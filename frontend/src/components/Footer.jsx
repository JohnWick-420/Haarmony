import React from 'react';
import { Mail, Phone, MapPin, Instagram, Heart } from 'lucide-react';
import { contactData, logoUrl } from '../utils/mock';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const quickLinks = [
    { label: 'Home', id: 'hero' },
    { label: 'About', id: 'about' },
    { label: 'Services', id: 'services' },
    { label: 'Portfolio', id: 'portfolio' }
  ];

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-white pt-16 pb-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <img
              src={logoUrl}
              alt="Haarmony Interiors"
              className="h-16 w-auto mb-6 brightness-0 invert"
            />
            <p className="text-gray-400 mb-6 max-w-md leading-relaxed">
              Transforming spaces into harmonious environments that reflect your style and enhance your lifestyle. Let's create something extraordinary together.
            </p>
            <a
              href={`https://instagram.com/${contactData.instagram}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-gray-400 hover:text-white transition-colors group"
            >
              <div className="bg-gradient-to-r from-rose-500 to-pink-500 rounded-full p-2 group-hover:shadow-lg transition-all">
                <Instagram className="h-5 w-5 text-white" />
              </div>
              <span>@{contactData.instagram}</span>
            </a>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {quickLinks.map((link) => (
                <li key={link.id}>
                  <button
                    onClick={() => scrollToSection(link.id)}
                    className="text-gray-400 hover:text-white transition-colors hover:translate-x-1 inline-block"
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-lg font-bold mb-6">Contact Us</h3>
            <ul className="space-y-4">
              <li>
                <a
                  href={`mailto:${contactData.email}`}
                  className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group"
                >
                  <Mail className="h-5 w-5 mt-0.5 text-rose-500 group-hover:text-rose-400" />
                  <span className="break-words">{contactData.email}</span>
                </a>
              </li>
              <li>
                <a
                  href={`tel:${contactData.phone}`}
                  className="flex items-start gap-3 text-gray-400 hover:text-white transition-colors group"
                >
                  <Phone className="h-5 w-5 mt-0.5 text-rose-500 group-hover:text-rose-400" />
                  <span>{contactData.phone}</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="h-5 w-5 mt-0.5 text-rose-500 flex-shrink-0" />
                <span>{contactData.address}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} Haarmony Interiors. All rights reserved.
            </p>
            <p className="text-gray-400 text-sm flex items-center gap-2">
              Made with <Heart className="h-4 w-4 text-rose-500 fill-rose-500" /> for beautiful spaces
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
