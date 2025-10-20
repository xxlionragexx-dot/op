import React from 'react';
import { Instagram, Facebook, Mail, Phone, MapPin } from 'lucide-react';
import { mockContactInfo, mockSocialMedia } from '../mock';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-6 py-16">
        <div className="grid lg:grid-cols-4 gap-8">
          {/* Studio Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="https://customer-assets.emergentagent.com/job_luxe-brows/artifacts/j8fdwjob_op%20logo.png"
                alt="Oxana Peters Studios Logo"
                className="h-10 w-auto object-contain bg-white rounded-lg p-1"
              />
              <div>
                <h3 className="text-xl font-semibold text-white">Oxana Peters</h3>
                <div className="text-sm text-gray-300">Microblading Studios</div>
              </div>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              Professionelles Microblading für natürlich 
              schöne Augenbrauen. Ihre Expertin für dauerhafte Schönheit in Mechernich.
            </p>
            
            {/* Social Media */}
            <div className="flex items-center gap-4">
              <span className="text-sm text-gray-400">Folgen Sie uns:</span>
              <div className="flex gap-3">
                <a 
                  href={mockSocialMedia.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-lime-600 transition-colors"
                  aria-label="Instagram"
                >
                  <Instagram size={18} />
                </a>
                <a 
                  href={mockSocialMedia.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 bg-gray-800 rounded-full flex items-center justify-center hover:bg-lime-600 transition-colors"
                  aria-label="Facebook"
                >
                  <Facebook size={18} />
                </a>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-3">
              <li>
                <a href="#about" className="text-gray-300 hover:text-lime-400 transition-colors">
                  Über uns
                </a>
              </li>
              <li>
                <a href="#services" className="text-gray-300 hover:text-lime-400 transition-colors">
                  Dienstleistungen
                </a>
              </li>
              <li>
                <a href="#contact" className="text-gray-300 hover:text-lime-400 transition-colors">
                  Kontakt
                </a>
              </li>
              <li>
                <a href="#appointment" className="text-gray-300 hover:text-lime-400 transition-colors">
                  Termin buchen
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4">Kontakt</h4>
            <div className="space-y-3">
              <div className="flex items-center gap-3">
                <MapPin size={16} className="text-lime-400 flex-shrink-0" />
                <div className="text-gray-300 text-sm">
                  {mockContactInfo.address.street}<br />
                  {mockContactInfo.address.city}
                </div>
              </div>
              
              <div className="flex items-center gap-3">
                <Phone size={16} className="text-lime-400 flex-shrink-0" />
                <a 
                  href={`tel:${mockContactInfo.phone}`}
                  className="text-gray-300 hover:text-lime-400 transition-colors text-sm"
                >
                  {mockContactInfo.phone}
                </a>
              </div>
              
              <div className="flex items-center gap-3">
                <Mail size={16} className="text-lime-400 flex-shrink-0" />
                <a 
                  href={`mailto:${mockContactInfo.email}`}
                  className="text-gray-300 hover:text-lime-400 transition-colors text-sm"
                >
                  {mockContactInfo.email}
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-gray-400 text-sm">
            © {currentYear} Brow Studio Premium. Alle Rechte vorbehalten.
          </div>
          
          <div className="flex gap-6 text-sm">
            <a href="/impressum" className="text-gray-400 hover:text-lime-400 transition-colors">
              Impressum
            </a>
            <a href="/datenschutz" className="text-gray-400 hover:text-lime-400 transition-colors">
              Datenschutz
            </a>
            <a href="/agb" className="text-gray-400 hover:text-lime-400 transition-colors">
              AGB
            </a>
          </div>
        </div>

        {/* Additional Trust Elements */}
        <div className="border-t border-gray-800 mt-8 pt-8">
          <div className="text-center">
            <div className="flex flex-wrap justify-center items-center gap-6 text-xs text-gray-500">
              <span>✓ Zertifizierte Permanent Make-up Artistin</span>
              <span>✓ Höchste Hygienestandards</span>
              <span>✓ Über 5 Jahre Erfahrung</span>
              <span>✓ 500+ zufriedene Kundinnen</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};