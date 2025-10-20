import React from 'react';
import { MapPin, Clock, Phone, Mail } from 'lucide-react';
import { mockContactInfo } from '../mock';

export const Contact = () => {
  const openingHoursList = [
    { day: 'Montag', hours: mockContactInfo.openingHours.monday },
    { day: 'Dienstag', hours: mockContactInfo.openingHours.tuesday },
    { day: 'Mittwoch', hours: mockContactInfo.openingHours.wednesday },
    { day: 'Donnerstag', hours: mockContactInfo.openingHours.thursday },
    { day: 'Freitag', hours: mockContactInfo.openingHours.friday },
    { day: 'Samstag', hours: mockContactInfo.openingHours.saturday },
    { day: 'Sonntag', hours: mockContactInfo.openingHours.sunday },
  ];

  return (
    <section id="contact" className="section-padding bg-gray-50">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-1 mb-6">
            Anreise & Kontakt
          </h2>
          <p className="body-large text-gray-600 max-w-2xl mx-auto">
            Besuchen Sie mich in meinem modernen Studio in Mechernich. 
            Ich freue mich auf Ihren Besuch!
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Contact Information */}
          <div className="lg:col-span-1 space-y-6">
            {/* Address */}
            <div className="card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-lime-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <MapPin size={20} className="text-lime-600" />
                </div>
                <div>
                  <h3 className="heading-3 mb-2">Adresse</h3>
                  <p className="body-regular text-gray-600">
                    {mockContactInfo.address.street}<br />
                    {mockContactInfo.address.city}<br />
                    {mockContactInfo.address.district}
                  </p>
                </div>
              </div>
            </div>

            {/* Contact Details */}
            <div className="card">
              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-lime-100 rounded-full flex items-center justify-center">
                    <Phone size={20} className="text-lime-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">Telefon</div>
                    <div className="text-gray-600">{mockContactInfo.phone}</div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 bg-lime-100 rounded-full flex items-center justify-center">
                    <Mail size={20} className="text-lime-600" />
                  </div>
                  <div>
                    <div className="font-medium text-gray-900">E-Mail</div>
                    <div className="text-gray-600">{mockContactInfo.email}</div>
                  </div>
                </div>
              </div>
            </div>

            {/* Opening Hours */}
            <div className="card">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-lime-100 rounded-full flex items-center justify-center flex-shrink-0">
                  <Clock size={20} className="text-lime-600" />
                </div>
                <div className="flex-1">
                  <h3 className="heading-3 mb-4">Öffnungszeiten</h3>
                  <div className="space-y-2">
                    {openingHoursList.map((item, index) => (
                      <div key={index} className="flex justify-between items-center text-sm">
                        <span className="text-gray-700 font-medium">{item.day}</span>
                        <span className={`${item.hours === 'Geschlossen' ? 'text-gray-400' : 'text-gray-600'}`}>
                          {item.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map and Transport */}
          <div className="lg:col-span-2 space-y-6">
            {/* Google Maps Integration */}
            <div className="card">
              <h3 className="heading-3 mb-4">Standort</h3>
              <div className="rounded-xl overflow-hidden shadow-lg">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2517.0956478339547!2d6.624817215769635!3d50.59473339451541!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x47bf51e2f2a8c8b7%3A0x4c3b9b9b9b9b9b9b!2sHubert-Axer-Str.%2020%2C%2053894%20Mechernich%2C%20Deutschland!5e0!3m2!1sde!2sde!4v1647890123456"
                  width="100%"
                  height="300"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Oxana Peters Studios Standort - Hubert Axer Str. 20, Mechernich"
                ></iframe>
              </div>
              <div className="mt-4 p-4 bg-lime-50 rounded-lg">
                <div className="flex items-start gap-3">
                  <MapPin size={20} className="text-lime-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <h4 className="font-semibold text-gray-900 mb-1">Meine Adresse</h4>
                    <p className="text-gray-700">
                      Hubert Axer Str. 20<br />
                      53894 Mechernich
                    </p>
                    <div className="mt-3">
                      <a 
                        href="https://www.google.com/maps/dir//Hubert-Axer-Str.+20,+53894+Mechernich" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-lime-600 hover:text-lime-700 font-medium text-sm inline-flex items-center gap-1"
                      >
                        Route planen
                        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                      </a>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};