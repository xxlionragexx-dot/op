import React from 'react';
import { mockStudioInfo } from '../mock';

export const About = () => {
  return (
    <section id="about" className="section-padding">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 items-center">
          {/* Content */}
          <div className="space-y-6 lg:space-y-8">
            <div>
              <h2 className="heading-1 mb-6">
                Über mein Studio
              </h2>
              <p className="body-large text-gray-600 mb-6">
                {mockStudioInfo.philosophy}
              </p>
              <p className="body-regular text-gray-600">
                Als spezialisierte Permanent Make-up Artistin liegt mir die 
                individuelle Beratung und natürliche Schönheit jeder Kundin am Herzen. 
                In meinem Studio erwartet Sie eine entspannte Atmosphäre und höchste 
                Professionalität.
              </p>
            </div>

            {/* Owner Info */}
            <div className="bg-lime-50 p-6 rounded-xl">
              <h3 className="heading-3 mb-4">Ihre Spezialistin</h3>
              <p className="body-regular text-gray-700 mb-4">
                <strong>{mockStudioInfo.owner}</strong>
              </p>
              <ul className="space-y-2">
                {mockStudioInfo.certifications.map((cert, index) => (
                  <li key={index} className="flex items-center gap-2 text-sm text-gray-600">
                    <div className="w-2 h-2 bg-lime-500 rounded-full"></div>
                    {cert}
                  </li>
                ))}
              </ul>
            </div>

            {/* Hygiene Promise */}
            <div className="border-l-4 border-lime-400 pl-6">
              <h3 className="heading-3 mb-3">Mein Hygieneversprechen</h3>
              <p className="body-regular text-gray-600">
                {mockStudioInfo.hygienePromise}
              </p>
            </div>
          </div>

          {/* Image */}
          <div>
            <img
              src="https://images.pexels.com/photos/5128180/pexels-photo-5128180.jpeg"
              alt="Professionelle Augenbrauen-Behandlung"
              className="w-full h-96 object-cover rounded-2xl shadow-lg"
            />
          </div>
        </div>
      </div>
    </section>
  );
};