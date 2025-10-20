import React from 'react';
import { MapPin, Clock } from 'lucide-react';

export const Studio = () => {
  return (
    <section id="studio" className="section-padding bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-1 mb-6">
            Mein Studio
          </h2>
          <p className="body-large text-gray-600 max-w-3xl mx-auto">
            Besuchen Sie mich in meinem modernen und luxuriösen Studio in Mechernich. 
            Erleben Sie eine entspannte Atmosphäre, in der Ihre Schönheit im Mittelpunkt steht.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* Video Section */}
          <div className="order-2 lg:order-1">
            <div className="relative rounded-2xl overflow-hidden shadow-xl aspect-video bg-black">
              {/* Studio Video */}
              <video 
                className="w-full h-full object-cover"
                controls
                preload="metadata"
              >
                <source 
                  src="https://customer-assets.emergentagent.com/job_luxe-brows/artifacts/uyngn25b_1008%281%29.mp4#t=16" 
                  type="video/mp4"
                />
                <p className="text-gray-600 p-8 text-center">
                  Ihr Browser unterstützt das Video-Element nicht. 
                  <a 
                    href="https://customer-assets.emergentagent.com/job_luxe-brows/artifacts/uyngn25b_1008%281%29.mp4" 
                    className="text-lime-600 hover:text-lime-700 ml-1"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Video direkt ansehen
                  </a>
                </p>
              </video>
            </div>
            
            {/* Video Info */}
            <div className="mt-6 text-center">
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Studio-Tour</h4>
              <p className="text-sm text-gray-600">
                Entdecken Sie mein luxuriöses Studio und die professionelle Ausstattung für Ihre Microblading-Behandlung.
              </p>
            </div>
          </div>

          {/* Studio Features */}
          <div className="order-1 lg:order-2 space-y-8">
            <div>
              <h3 className="heading-2 mb-6">Warum mein Studio besonders ist</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-lime-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin size={20} className="text-lime-600" />
                  </div>
                  <div>
                    <h4 className="heading-3 mb-2">Moderne Ausstattung</h4>
                    <p className="body-regular text-gray-600">
                      Neueste Geräte und Technologien für präzise und komfortable Behandlungen 
                      in entspannter Atmosphäre.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-lime-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock size={20} className="text-lime-600" />
                  </div>
                  <div>
                    <h4 className="heading-3 mb-2">Luxuriöse Atmosphäre</h4>
                    <p className="body-regular text-gray-600">
                      Elegantes Design und beruhigende Farben schaffen eine Wohlfühl-Oase 
                      für Ihre Behandlung.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-lime-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 bg-lime-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="heading-3 mb-2">Hygiene & Sicherheit</h4>
                    <p className="body-regular text-gray-600">
                      Höchste Hygienestandards und sterile Arbeitsplätze garantieren 
                      Ihre Sicherheit und Gesundheit.
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-lime-100 rounded-full flex items-center justify-center flex-shrink-0">
                    <div className="w-2 h-2 bg-lime-600 rounded-full"></div>
                  </div>
                  <div>
                    <h4 className="heading-3 mb-2">Diskrete Privatsphäre</h4>
                    <p className="body-regular text-gray-600">
                      Separate Behandlungsräume für eine intime und entspannte 
                      Behandlungssituation.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* CTA */}
            <div className="bg-white p-6 rounded-xl shadow-md">
              <h4 className="heading-3 mb-4 text-center">Besuchen Sie mich!</h4>
              <p className="body-regular text-gray-600 text-center mb-6">
                Überzeugen Sie sich selbst von meinem luxuriösen Studio und 
                vereinbaren Sie Ihren persönlichen Beratungstermin.
              </p>
              <div className="text-center">
                <a href="#appointment" className="btn-accent">
                  Termin vereinbaren
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};