import React from 'react';
import { ArrowRight } from 'lucide-react';

export const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden hero-section dark-bg">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1585885970325-81cba4494c27?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2NzF8MHwxfHNlYXJjaHwxfHxleWVicm93JTIwbWljcm9ibGFkaW5nfGVufDB8fHx8MTc1OTkyMzIyMXww&ixlib=rb-4.1.0&q=85"
          alt="Professional Microblading Treatment"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/40 to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-6">
        <div className="max-w-4xl text-white">
          <div className="animate-fade-in-up">
            {/* Main Heading */}
            <h1 className="hero-large text-white mb-6 max-w-3xl" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.8)'}}>
              Perfekte Augenbrauen –{' '}
              <span className="text-lime-200" style={{textShadow: '2px 2px 4px rgba(0,0,0,0.8)'}}>natürlich schön</span>,
              dauerhaft gepflegt.
            </h1>

            {/* Subheading */}
            <p className="body-large text-white mb-8 max-w-2xl" style={{textShadow: '1px 1px 3px rgba(0,0,0,0.8)'}}>
              Professionelles Microblading in luxuriöser Atmosphäre. 
              Für Augenbrauen, die Ihre natürliche Schönheit unterstreichen.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 w-full sm:w-auto">
              <a href="#appointment" className="btn-accent text-center">
                Jetzt Termin anfragen
                <ArrowRight size={20} />
              </a>
              <a href="#services" className="btn-secondary text-center">
                Dienstleistungen entdecken
              </a>
            </div>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-6 mt-12 pt-8 border-t border-white/30">
              <div className="flex items-center gap-2 text-white">
                <div className="w-2 h-2 bg-lime-400 rounded-full flex-shrink-0"></div>
                <span className="text-sm font-medium" style={{textShadow: '1px 1px 2px rgba(0,0,0,0.7)'}}>Höchste Hygienestandards</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <div className="w-2 h-2 bg-lime-400 rounded-full flex-shrink-0"></div>
                <span className="text-sm font-medium" style={{textShadow: '1px 1px 2px rgba(0,0,0,0.7)'}}>Zertifizierte Spezialistin</span>
              </div>
              <div className="flex items-center gap-2 text-white">
                <div className="w-2 h-2 bg-lime-400 rounded-full flex-shrink-0"></div>
                <span className="text-sm font-medium" style={{textShadow: '1px 1px 2px rgba(0,0,0,0.7)'}}>Natürliche Ergebnisse</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10">
        <div className="animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/60 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  );
};