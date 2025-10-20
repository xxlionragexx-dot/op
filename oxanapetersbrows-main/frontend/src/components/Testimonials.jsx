import React from 'react';
import { Star, Quote } from 'lucide-react';
import { mockTestimonials } from '../mock';

export const Testimonials = () => {
  return (
    <section className="section-padding">
      <div className="container mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="heading-1 mb-6">
            Was unsere Kundinnen sagen
          </h2>
          <p className="body-large text-gray-600 max-w-2xl mx-auto">
            Vertrauen Sie auf die Erfahrungen unserer zufriedenen Kundinnen. 
            Ihre positive Rückmeldung ist unser größter Antrieb.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {mockTestimonials.map((testimonial) => (
            <div 
              key={testimonial.id} 
              className="card hover:scale-105 transition-transform duration-300 group"
            >
              {/* Quote Icon */}
              <div className="mb-4">
                <Quote size={32} className="text-lime-400 opacity-60" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star 
                    key={i} 
                    size={16} 
                    className="fill-yellow-400 text-yellow-400" 
                  />
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="body-regular text-gray-600 mb-6 leading-relaxed">
                "{testimonial.text}"
              </p>

              {/* Customer Info */}
              <div className="border-t border-gray-100 pt-4">
                <div className="flex justify-between items-start">
                  <div>
                    <div className="font-semibold text-gray-900">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {testimonial.service}
                    </div>
                  </div>
                  <div className="text-xs text-gray-400">
                    {testimonial.date}
                  </div>
                </div>
              </div>

              {/* Service Badge */}
              <div className="mt-3">
                <span className="inline-block bg-lime-100 text-lime-700 px-3 py-1 rounded-full text-xs font-medium">
                  {testimonial.service}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="bg-gradient-to-r from-lime-50 to-green-50 rounded-2xl p-8 lg:p-12">
            <h3 className="heading-2 mb-4">
              Werden auch Sie Teil unserer zufriedenen Kundinnen
            </h3>
            <p className="body-large text-gray-600 mb-8 max-w-2xl mx-auto">
              Lassen Sie sich von unserer Expertise überzeugen und buchen Sie 
              noch heute Ihren individuellen Beratungstermin.
            </p>
            <a href="#appointment" className="btn-accent">
              Jetzt Termin vereinbaren
            </a>
          </div>
        </div>

        {/* Trust Indicators */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-8 text-center">
          <div>
            <div className="text-3xl font-bold text-gray-900 mb-2">500+</div>
            <div className="text-sm text-gray-600">Zufriedene Kundinnen</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900 mb-2">98%</div>
            <div className="text-sm text-gray-600">Weiterempfehlung</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900 mb-2">5★</div>
            <div className="text-sm text-gray-600">Durchschnittsbewertung</div>
          </div>
          <div>
            <div className="text-3xl font-bold text-gray-900 mb-2">5+</div>
            <div className="text-sm text-gray-600">Jahre Erfahrung</div>
          </div>
        </div>
      </div>
    </section>
  );
};