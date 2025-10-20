// Mock data for the eyebrow studio website

export const mockStudioInfo = {
  name: "Brow Studio Premium",
  owner: "Oxana Peters",
  philosophy: "Natürliche Schönheit durch perfekte Augenbrauen. Jede Kundin verdient ein individuelles Ergebnis, das ihre natürliche Ausstrahlung unterstreicht.",
  certifications: [
    "Microblading Spezialistin",
    "Hygiene-Schulung nach RKI-Standards"
  ],
  hygienePromise: "Ich arbeite ausschließlich mit sterilen Einmalinstrumenten und höchsten Hygienestandards nach den Richtlinien des Robert Koch-Instituts."
};

export const mockContactInfo = {
  address: {
    street: "Hubert Axer Str. 20",
    city: "53894 Mechernich",
    district: ""
  },
  phone: "01637982247",
  email: "oxana.peters@web.de",
  openingHours: {
    monday: "10:00 - 16:00",
    tuesday: "10:00 - 16:00",
    wednesday: "10:00 - 16:00", 
    thursday: "10:00 - 16:00",
    friday: "10:00 - 16:00",
    saturday: "Geschlossen",
    sunday: "Geschlossen"
  }
};

export const mockTestimonials = [
  {
    id: 1,
    name: "Anna K.",
    rating: 5,
    text: "Absolut professionell und das Ergebnis ist fantastisch! Meine Augenbrauen sehen so natürlich aus. Kann Sarah nur weiterempfehlen!",
    service: "Microblading",
    date: "März 2024"
  },
  {
    id: 2,
    name: "Lisa M.",
    rating: 5,
    text: "Endlich perfekte Augenbrauen! Die Beratung war sehr ausführlich und das Studio ist wunderschön eingerichtet. Top Qualität!",
    service: "Permanent Make-up",
    date: "Februar 2024"
  },
  {
    id: 3,
    name: "Julia R.",
    rating: 5,
    text: "Ich bin so glücklich mit meinem Ergebnis. Sarah hat genau verstanden, was ich wollte. Sehr hygienisch und professionell.",
    service: "Microblading",
    date: "Januar 2024"
  }
];

export const mockSocialMedia = {
  instagram: "https://instagram.com/browstudio.premium",
  facebook: "https://facebook.com/browstudiopremium"
};

export const mockFormSubmission = (formData) => {
  // Mock form submission - in reality this would go to backend
  console.log('Form submitted:', formData);
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve({ 
        success: true, 
        message: 'Vielen Dank! Wir melden uns binnen 24 Stunden bei Ihnen.' 
      });
    }, 1000);
  });
};

export const mockAppointmentSlots = [
  { date: '2024-12-20', time: '10:00', available: true },
  { date: '2024-12-20', time: '14:00', available: true },
  { date: '2024-12-21', time: '09:00', available: true },
  { date: '2024-12-21', time: '15:00', available: false },
  { date: '2024-12-22', time: '11:00', available: true },
  { date: '2024-12-22', time: '16:00', available: true }
];