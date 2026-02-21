import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import HeroSection from '../sections/HeroSection';
import BridgeSection from '../sections/BridgeSection';
import ServiceSection from '../sections/ServiceSection';
import ProcessSection from '../sections/ProcessSection';
import WhyAlbaniaSection from '../sections/WhyAlbaniaSection';
import PartnerSection from '../sections/PartnerSection';
import InquirySection from '../sections/InquirySection';
import ContactSection from '../sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

const HomePage = () => {
  const mainRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Wait for all sections to mount and create their ScrollTriggers
    const timer = setTimeout(() => {
      const pinned = ScrollTrigger.getAll()
        .filter(st => st.vars.pin)
        .sort((a, b) => a.start - b.start);
      
      const maxScroll = ScrollTrigger.maxScroll(window);
      
      if (!maxScroll || pinned.length === 0) return;

      const pinnedRanges = pinned.map(st => ({
        start: st.start / maxScroll,
        end: (st.end ?? st.start) / maxScroll,
        center: (st.start + ((st.end ?? st.start) - st.start) * 0.5) / maxScroll,
      }));

      ScrollTrigger.create({
        snap: {
          snapTo: (value: number) => {
            const inPinned = pinnedRanges.some(r => value >= r.start - 0.02 && value <= r.end + 0.02);
            if (!inPinned) return value;
            
            const target = pinnedRanges.reduce((closest, r) =>
              Math.abs(r.center - value) < Math.abs(closest - value) ? r.center : closest,
              pinnedRanges[0]?.center ?? 0
            );
            return target;
          },
          duration: { min: 0.15, max: 0.35 },
          delay: 0,
          ease: "power2.out"
        }
      });
    }, 500);

    return () => {
      clearTimeout(timer);
    };
  }, []);

  return (
    <div ref={mainRef} className="relative">
      {/* Section 1: Hero - pin: true */}
      <HeroSection className="z-10" />
      
      {/* Section 2: Bridge Statement - pin: true */}
      <BridgeSection className="z-20" />
      
      {/* Section 3: Medical Tourism - pin: true */}
      <ServiceSection
        className="z-30"
        id="medical-tourism"
        title="Medical Tourism Facilitation"
        description="We connect international patients with accredited Albanian clinics—handling travel, accommodation, and on-the-ground support so you can focus on recovery."
        ctaText="See how it works"
        ctaLink="/how-it-works"
        imageSrc="/medical_tourism_surgery.jpg"
        layout="image-left"
        panelColor="sand"
      />
      
      {/* Section 4: Call Center & BPO - pin: true */}
      <ServiceSection
        className="z-40"
        id="bpo"
        title="Call Center & BPO"
        description="Inbound and outbound campaigns, patient support, and back-office operations—delivered by trained teams in Albania with nearshore efficiency."
        ctaText="Explore outsourcing"
        ctaLink="/outsourcing"
        imageSrc="/bpo_call_center.jpg"
        layout="image-right"
        panelColor="navy"
      />
      
      {/* Section 5: Digital Solutions - pin: true */}
      <ServiceSection
        className="z-50"
        id="digital"
        title="Digital Solutions"
        description="Websites, patient portals, CRM workflows, and marketing infrastructure—built for healthcare providers and tourism operators who need reliability and speed."
        ctaText="View capabilities"
        ctaLink="/capabilities"
        imageSrc="/digital_workspace.jpg"
        layout="image-left"
        panelColor="sand"
      />
      
      {/* Section 6: Travel & Logistics - pin: true */}
      <ServiceSection
        className="z-[60]"
        id="travel"
        title="Travel & Logistics"
        description="Airport transfers, medical transport, interpreter services, and recovery itineraries—managed end-to-end with one point of contact."
        ctaText="Plan your trip"
        ctaLink="/plan-trip"
        imageSrc="/travel_airport.jpg"
        layout="image-right"
        panelColor="navy"
      />
      
      {/* Section 7: Property & Accommodation - pin: true */}
      <ServiceSection
        className="z-[70]"
        id="property"
        title="Property & Accommodation"
        description="Curated apartments and recovery stays near clinics—clean, secure, and family-friendly. Optional real-estate consulting for medical tourism investors."
        ctaText="See accommodations"
        ctaLink="/accommodations"
        imageSrc="/property_apartment.jpg"
        layout="image-left"
        panelColor="sand"
      />
      
      {/* Section 8: Why Albania - pin: true */}
      <WhyAlbaniaSection className="z-[80]" />
      
      {/* Section 9: Process Timeline - pin: true */}
      <ProcessSection className="z-[90]" />
      
      {/* Section 10: Partner Network - pin: true */}
      <PartnerSection className="z-[100]" />
      
      {/* Section 11: Inquiry Form - pin: true */}
      <InquirySection className="z-[110]" />
      
      {/* Section 12: Contact - pin: false */}
      <ContactSection className="z-[120]" />
    </div>
  );
};

export default HomePage;
