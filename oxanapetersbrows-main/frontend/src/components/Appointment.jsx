import React, { useState } from 'react';
import { Calendar, User, Phone, Mail, MessageSquare, Send, CheckCircle } from 'lucide-react';
import { mockFormSubmission } from '../mock';

export const Appointment = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: '',
    message: '',
    preferredDate: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const services = [
    'Microblading',
    'Auffrischung',
    'Beratungsgespräch'
  ];

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Using mock submission - will be replaced with real backend
      await mockFormSubmission(formData);
      setIsSubmitted(true);
    } catch (error) {
      console.error('Form submission error:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSubmitted) {
    return (
      <section id="appointment" className="section-padding">
        <div className="container mx-auto px-6">
          <div className="max-w-2xl mx-auto text-center">
            <div className="w-16 h-16 bg-lime-100 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle size={32} className="text-lime-600" />
            </div>
            <h2 className="heading-1 mb-4">Vielen Dank!</h2>
            <p className="body-large text-gray-600 mb-8">
              Ihre Terminanfrage wurde erfolgreich gesendet. Ich melde mich binnen 24 Stunden bei Ihnen.
            </p>
            <button 
              onClick={() => {
                setIsSubmitted(false);
                setFormData({
                  name: '', email: '', phone: '', service: '', message: '', preferredDate: ''
                });
              }}
              className="btn-secondary"
            >
              Neue Anfrage senden
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section id="appointment" className="section-padding bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-1 mb-6">
            Terminvereinbarung
          </h2>
          <p className="body-large text-gray-600 max-w-2xl mx-auto">
            Vereinbaren Sie Ihren persönlichen Beratungstermin. Ich nehme mir gerne Zeit 
            für Ihre individuellen Wünsche und Vorstellungen.
          </p>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-12 items-start">
            {/* Form */}
            <div className="card">
              <h3 className="heading-2 mb-6">Anfrage senden</h3>
              
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                      Name *
                    </label>
                    <div className="relative">
                      <User size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="text"
                        id="name"
                        name="name"
                        value={formData.name}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent outline-none transition-all"
                        placeholder="Ihr vollständiger Name"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                      Telefon *
                    </label>
                    <div className="relative">
                      <Phone size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="tel"
                        id="phone"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        required
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent outline-none transition-all"
                        placeholder="Ihre Telefonnummer"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    E-Mail *
                  </label>
                  <div className="relative">
                    <Mail size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent outline-none transition-all"
                      placeholder="ihre.email@example.com"
                    />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <label htmlFor="service" className="block text-sm font-medium text-gray-700 mb-2">
                      Gewünschte Dienstleistung
                    </label>
                    <select
                      id="service"
                      name="service"
                      value={formData.service}
                      onChange={handleInputChange}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent outline-none transition-all"
                    >
                      <option value="">Bitte wählen</option>
                      {services.map((service) => (
                        <option key={service} value={service}>
                          {service}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label htmlFor="preferredDate" className="block text-sm font-medium text-gray-700 mb-2">
                      Wunschtermin
                    </label>
                    <div className="relative">
                      <Calendar size={18} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
                      <input
                        type="date"
                        id="preferredDate"
                        name="preferredDate"
                        value={formData.preferredDate}
                        onChange={handleInputChange}
                        className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent outline-none transition-all"
                      />
                    </div>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                    Nachricht
                  </label>
                  <div className="relative">
                    <MessageSquare size={18} className="absolute left-3 top-3 text-gray-400" />
                    <textarea
                      id="message"
                      name="message"
                      value={formData.message}
                      onChange={handleInputChange}
                      rows="4"
                      className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-lime-500 focus:border-transparent outline-none transition-all resize-none"
                      placeholder="Teilen Sie mir Ihre Wünsche oder Fragen mit..."
                    ></textarea>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className={`btn-accent w-full ${isSubmitting ? 'opacity-50 cursor-not-allowed' : ''}`}
                >
                  {isSubmitting ? 'Wird gesendet...' : 'Terminanfrage senden'}
                  <Send size={18} />
                </button>

                <p className="text-xs text-gray-500 text-center">
                  * Pflichtfelder. Ihre Daten werden vertraulich behandelt und nicht an Dritte weitergegeben.
                </p>
              </form>
            </div>

            {/* Info */}
            <div className="space-y-6">
              <div className="card">
                <h3 className="heading-3 mb-4">So geht es weiter</h3>
                <div className="space-y-4">
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-lime-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-semibold text-lime-600">1</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Anfrage erhalten</h4>
                      <p className="text-sm text-gray-600">Ich erhalte Ihre Terminanfrage und prüfe die Verfügbarkeit.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-lime-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-semibold text-lime-600">2</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Rückruf binnen 24h</h4>
                      <p className="text-sm text-gray-600">Ich melde mich telefonisch oder per E-Mail zur Terminbestätigung.</p>
                    </div>
                  </div>
                  
                  <div className="flex gap-4">
                    <div className="w-8 h-8 bg-lime-100 rounded-full flex items-center justify-center flex-shrink-0">
                      <span className="text-sm font-semibold text-lime-600">3</span>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900">Persönliche Beratung</h4>
                      <p className="text-sm text-gray-600">Ausführliche Beratung und individuelle Behandlungsplanung in meinem Studio.</p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="bg-lime-50 p-6 rounded-xl">
                <h3 className="heading-3 mb-3">Wichtige Hinweise</h3>
                <ul className="space-y-2 text-sm text-gray-600">
                  <li>• Erstberatung ist kostenlos und unverbindlich</li>
                  <li>• Bitte 24h vor Ihrem Termin nicht sonnenbaden</li>
                  <li>• Alkohol und Blutverdünner 48h vorher vermeiden</li>
                  <li>• Bei Erkältung oder Fieber Termin verschieben</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};