import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Plane, Car, MapPin, Calendar, Languages, ArrowRight, CheckCircle } from 'lucide-react';

const PlanTripPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const services = [
    {
      icon: Plane,
      title: 'Flight Booking',
      description: 'We help you find the best flights to Tirana International Airport (TIA).',
      features: ['Flight recommendations', 'Flexible dates', 'Best price options', 'Booking assistance']
    },
    {
      icon: Car,
      title: 'Airport Transfers',
      description: 'Private transportation from airport to your accommodation and clinic.',
      features: ['Meet & greet service', 'Private vehicles', 'Wheelchair accessible', '24/7 availability']
    },
    {
      icon: MapPin,
      title: 'Local Transportation',
      description: 'Getting around Tirana during your stay with ease.',
      features: ['Clinic transfers', 'City tours', 'Shopping trips', 'Restaurant reservations']
    },
    {
      icon: Languages,
      title: 'Translation Services',
      description: 'Professional interpreters for medical consultations and daily needs.',
      features: ['Medical interpretation', 'Document translation', '24/7 phone support', 'Multilingual staff']
    },
  ];

  const itinerary = [
    { day: 'Day 1', title: 'Arrival', desc: 'Airport pickup, check-in, rest' },
    { day: 'Day 2', title: 'Consultation', desc: 'Initial clinic visit and examination' },
    { day: 'Day 3-5', title: 'Treatment', desc: 'Main dental procedures' },
    { day: 'Day 6', title: 'Recovery', desc: 'Rest and light sightseeing' },
    { day: 'Day 7', title: 'Departure', desc: 'Final check, airport transfer' },
  ];

  return (
    <div className="min-h-screen bg-offwhite pt-20 sm:pt-24 pb-16">
      {/* Hero */}
      <div className="relative h-[50vh] sm:h-[60vh] mb-12 sm:mb-16">
        <img
          src="/travel_greeting.jpg"
          alt="Travel Services"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/70 flex items-center justify-center">
          <div className="text-center px-4 sm:px-6">
            <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-sand mb-4 sm:mb-6">
              <Plane size={28} className="text-navy" />
            </div>
            <h1 className="headline-lg text-offwhite mb-4">
              Plan Your Trip
            </h1>
            <p className="body-text text-offwhite/80 max-w-2xl mx-auto">
              We handle all travel logistics so you can focus on your treatment and recovery.
            </p>
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 mb-16">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy text-center mb-8 sm:mb-12">
          Travel Services
        </h2>
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div 
                key={index} 
                className="bg-white rounded-xl shadow-card p-6 sm:p-8 hover:shadow-lg transition-all duration-300"
              >
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-full bg-sand/20 flex items-center justify-center flex-shrink-0">
                    <Icon size={24} className="text-navy" />
                  </div>
                  <div>
                    <h3 className="font-display font-bold text-lg sm:text-xl text-navy mb-2">
                      {service.title}
                    </h3>
                    <p className="body-text text-slate-custom text-sm sm:text-base">
                      {service.description}
                    </p>
                  </div>
                </div>
                <ul className="grid grid-cols-2 gap-2 ml-16">
                  {service.features.map((feature, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-sm text-slate-custom">
                      <CheckCircle size={14} className="text-sand flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>

      {/* Sample Itinerary */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 mb-16">
        <div className="bg-navy rounded-xl p-6 sm:p-10">
          <div className="flex items-center gap-3 mb-6">
            <Calendar size={28} className="text-sand" />
            <h2 className="font-display font-bold text-xl sm:text-2xl text-offwhite">
              Sample 7-Day Itinerary
            </h2>
          </div>
          <div className="space-y-4">
            {itinerary.map((item, index) => (
              <div key={index} className="flex items-start gap-4">
                <div className="w-16 sm:w-20 flex-shrink-0">
                  <span className="text-sand font-display font-semibold text-sm">{item.day}</span>
                </div>
                <div>
                  <h4 className="text-offwhite font-semibold text-sm sm:text-base">{item.title}</h4>
                  <p className="text-offwhite/70 text-xs sm:text-sm">{item.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="bg-sand rounded-xl p-6 sm:p-10 text-center">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-navy mb-4">
            Ready to Plan Your Journey?
          </h2>
          <p className="body-text text-navy/80 mb-6 sm:mb-8">
            Let us handle the logistics while you focus on your treatment.
          </p>
          <Link 
            to="/quote"
            className="btn-secondary inline-flex items-center gap-2"
          >
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default PlanTripPage;
