import React from 'react';
import { CheckCircle, Clock, Shield, Award } from 'lucide-react';

export const Services = () => {
  const services = [
    {
      id: 1,
      title: 'Microblading',
      price: 'ab 300 €',
      duration: '2-3 Stunden',
      image: 'https://images.pexels.com/photos/5128180/pexels-photo-5128180.jpeg',
      description: 'Die natürlichste Form der Augenbrauengestaltung. Feine Härchen werden manuell in die Haut gezeichnet für ein authentisches Ergebnis.',
      features: [
        'Natürliche Härchen-Optik',
        '12-18 Monate Haltbarkeit',
        'Individuelle Formgebung',
        'Schmerzarme Behandlung'
      ],
      careInstructions: 'Erste 7 Tage trocken halten, spezielle Pflegecreme verwenden.'
    },
    {
      id: 2,
      title: 'Auffrischung',
      price: 'ab 100 €',
      duration: '1 Stunde',
      image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NDQ2NDJ8MHwxfHNlYXJjaHwxfHxiZWF1dHklMjB0cmVhdG1lbnR8ZW58MHx8fHwxNzU5OTIzMjI3fDA&ixlib=rb-4.1.0&q=85',
      description: 'Erhaltung und Auffrischung Ihrer bestehenden Behandlung. Für dauerhaft schöne und intensive Farbergebnisse.',
      features: [
        'Farbauffrischung',
        'Formkorrektur möglich',
        'Schnelle Behandlung',
        'Verlängerung der Haltbarkeit'
      ],
      careInstructions: 'Geringe Nachsorge erforderlich, normale Pflege nach 3 Tagen.'
    }
  ];

  const qualityFeatures = [
    {
      icon: <Shield size={24} />,
      title: 'Höchste Hygienestandards',
      description: 'Sterile Instrumente und professionelle Arbeitsweise'
    },
    {
      icon: <Award size={24} />,
      title: 'Zertifizierte Expertise',
      description: 'Ausgebildete und zertifizierte Permanent Make-up Artistin'
    },
    {
      icon: <Clock size={24} />,
      title: 'Persönliche Beratung',
      description: 'Ausführliche Beratung und individuelle Formbestimmung'
    }
  ];

  return (
    <section id="services" className="section-padding bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-1 mb-6">
            Dienstleistungen & Preise
          </h2>
          <p className="body-large text-gray-600 max-w-3xl mx-auto">
            Professionelle Augenbrauen-Behandlungen mit höchsten Qualitätsansprüchen. 
            Jede Behandlung wird individuell auf Ihre Wünsche und Gesichtsform abgestimmt.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8 mb-16">
          {services.map((service) => (
            <div key={service.id} className="card group hover:scale-105 transition-transform duration-300">
              <div className="relative overflow-hidden rounded-xl mb-6">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 right-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full">
                  <span className="text-sm font-semibold text-gray-900">{service.price}</span>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <h3 className="heading-3">{service.title}</h3>
                  <div className="flex items-center gap-1 text-gray-500 text-sm">
                    <Clock size={16} />
                    {service.duration}
                  </div>
                </div>

                <p className="body-regular text-gray-600">
                  {service.description}
                </p>

                <div className="space-y-2">
                  <h4 className="font-semibold text-gray-900 text-sm">Leistungen:</h4>
                  <ul className="space-y-1">
                    {service.features.map((feature, index) => (
                      <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                        <CheckCircle size={16} className="text-lime-500 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="bg-lime-50 p-4 rounded-lg">
                  <h4 className="font-semibold text-gray-900 text-sm mb-2">Pflege-Hinweise:</h4>
                  <p className="text-sm text-gray-600">{service.careInstructions}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Quality Features */}
        <div className="bg-white rounded-2xl p-8 lg:p-12 shadow-lg">
          <h3 className="heading-2 text-center mb-8">
            Warum mein Studio wählen?
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {qualityFeatures.map((feature, index) => (
              <div key={index} className="text-center">
                <div className="w-16 h-16 bg-lime-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <div className="text-lime-600">
                    {feature.icon}
                  </div>
                </div>
                <h4 className="heading-3 mb-3">{feature.title}</h4>
                <p className="body-regular text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};