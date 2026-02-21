import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Hotel, Wifi, Coffee, Shield, MapPin, Star, CheckCircle, ArrowRight } from 'lucide-react';

const AccommodationsPage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const features = [
    {
      icon: MapPin,
      title: 'Prime Locations',
      description: 'All properties are within 15 minutes of partner clinics'
    },
    {
      icon: Wifi,
      title: 'Modern Amenities',
      description: 'High-speed WiFi, air conditioning, and fully equipped kitchens'
    },
    {
      icon: Shield,
      title: 'Safe & Secure',
      description: '24/7 security, safe neighborhoods, and emergency support'
    },
    {
      icon: Coffee,
      title: 'Recovery-Friendly',
      description: 'Quiet environments designed for rest and recovery'
    },
  ];

  const accommodationTypes = [
    {
      title: 'Standard Apartments',
      description: 'Comfortable 1-2 bedroom apartments perfect for solo travelers or couples.',
      price: 'From €40/night',
      features: ['1-2 bedrooms', 'Kitchen', 'WiFi', 'Near clinics']
    },
    {
      title: 'Premium Suites',
      description: 'Luxury accommodations with additional space and premium amenities.',
      price: 'From €80/night',
      features: ['2-3 bedrooms', 'Living room', 'Balcony', 'City views']
    },
    {
      title: 'Family Options',
      description: 'Spacious apartments for patients traveling with family members.',
      price: 'From €100/night',
      features: ['3+ bedrooms', 'Multiple bathrooms', 'Full kitchen', 'Laundry']
    },
  ];

  return (
    <div className="min-h-screen bg-offwhite pt-20 sm:pt-24 pb-16">
      {/* Hero */}
      <div className="relative h-[50vh] sm:h-[60vh] mb-12 sm:mb-16">
        <img
          src="/accommodation_room.jpg"
          alt="Accommodation"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/70 flex items-center justify-center">
          <div className="text-center px-4 sm:px-6">
            <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-sand mb-4 sm:mb-6">
              <Hotel size={28} className="text-navy" />
            </div>
            <h1 className="headline-lg text-offwhite mb-4">
              Accommodations
            </h1>
            <p className="body-text text-offwhite/80 max-w-2xl mx-auto">
              Curated recovery stays near clinics—clean, secure, and designed for your comfort.
            </p>
          </div>
        </div>
      </div>

      {/* Features */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 mb-16">
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div 
                key={index} 
                className="bg-white rounded-xl shadow-card p-6 text-center hover:shadow-lg transition-all duration-300"
              >
                <div className="w-14 h-14 rounded-full bg-sand/20 flex items-center justify-center mx-auto mb-4">
                  <Icon size={26} className="text-navy" />
                </div>
                <h3 className="font-display font-bold text-lg text-navy mb-2">
                  {feature.title}
                </h3>
                <p className="body-text text-slate-custom text-sm">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>

      {/* Accommodation Types */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-12 mb-16">
        <h2 className="font-display font-bold text-2xl sm:text-3xl text-navy text-center mb-8 sm:mb-12">
          Our Accommodation Options
        </h2>
        <div className="grid md:grid-cols-3 gap-6">
          {accommodationTypes.map((type, index) => (
            <div 
              key={index} 
              className="bg-white rounded-xl shadow-card p-6 sm:p-8 hover:shadow-lg transition-all duration-300"
            >
              <div className="flex items-center gap-2 mb-4">
                <Star size={20} className="text-sand" />
                <h3 className="font-display font-bold text-lg sm:text-xl text-navy">
                  {type.title}
                </h3>
              </div>
              <p className="body-text text-slate-custom text-sm mb-4">
                {type.description}
              </p>
              <p className="text-sand font-display font-bold text-lg mb-4">
                {type.price}
              </p>
              <ul className="space-y-2">
                {type.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-2 text-sm text-slate-custom">
                    <CheckCircle size={14} className="text-sand flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* CTA */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="bg-navy rounded-xl p-6 sm:p-10 text-center">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-offwhite mb-4">
            Find Your Perfect Stay
          </h2>
          <p className="body-text text-offwhite/80 mb-6 sm:mb-8">
            Let us recommend the best accommodation based on your treatment plan and preferences.
          </p>
          <Link 
            to="/quote"
            className="btn-primary inline-flex items-center gap-2"
          >
            Request Accommodation
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </div>
  );
};

export default AccommodationsPage;
