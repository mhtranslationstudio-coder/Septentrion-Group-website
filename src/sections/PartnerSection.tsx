import { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, Building2, Plane, Hotel, Stethoscope } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface PartnerSectionProps {
  className?: string;
}

const PartnerSection = ({ className = '' }: PartnerSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const logosRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const partners = [
    { icon: Stethoscope, name: 'Clinics' },
    { icon: Plane, name: 'Travel' },
    { icon: Hotel, name: 'Hotels' },
    { icon: Building2, name: 'Insurance' },
  ];

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const scrollTl = gsap.timeline({
        scrollTrigger: {
          trigger: section,
          start: 'top top',
          end: '+=130%',
          pin: true,
          scrub: 0.6,
        }
      });

      // ENTRANCE (0% - 30%)
      scrollTl
        .fromTo(imageRef.current, 
          { x: '-70vw' }, 
          { x: 0, ease: 'none' }, 
          0
        )
        .fromTo(panelRef.current, 
          { x: '45vw' }, 
          { x: 0, ease: 'none' }, 
          0
        )
        .fromTo(headlineRef.current, 
          { y: 40, opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.1
        )
        .fromTo(bodyRef.current, 
          { y: 30, opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.15
        );

      // Logos stagger
      const logoItems = logosRef.current?.children || [];
      scrollTl.fromTo(logoItems, 
        { scale: 0.9, opacity: 0 }, 
        { scale: 1, opacity: 1, stagger: 0.025, ease: 'none' }, 
        0.2
      );

      scrollTl.fromTo(ctaRef.current, 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, ease: 'none' }, 
        0.25
      );

      // SETTLE (30% - 70%) - elements hold position

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(panelRef.current, 
          { x: 0, opacity: 1 }, 
          { x: '20vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(imageRef.current, 
          { x: 0, opacity: 1 }, 
          { x: '-10vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="partners"
      className={`section-pinned bg-offwhite ${className}`}
    >
      {/* Left Image */}
      <div
        ref={imageRef}
        className="absolute left-0 top-0 w-[55vw] sm:w-[60vw] lg:w-[62vw] h-full"
      >
        <img
          src="/partner_clinic.jpg"
          alt="Partner clinic reception"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Sand Panel */}
      <div
        ref={panelRef}
        className="absolute right-0 top-0 w-[45vw] sm:w-[40vw] lg:w-[38vw] h-full bg-sand flex items-center"
      >
        <div className="px-4 sm:px-6 lg:pl-[3vw] lg:pr-[2vw] w-full max-w-[380px] mx-auto">
          <h2
            ref={headlineRef}
            className="headline-md text-navy mb-4 sm:mb-6"
          >
            Partner Network
          </h2>
          <p
            ref={bodyRef}
            className="body-text text-navy/80 mb-6 sm:mb-8 text-sm sm:text-base"
          >
            We work with accredited clinics, travel providers, and hospitality 
            operators—so patients get consistent, high-quality care at every step.
          </p>
          
          {/* Partner Logos */}
          <div ref={logosRef} className="flex flex-wrap gap-3 sm:gap-4 mb-6 sm:mb-8">
            {partners.map((partner, index) => {
              const Icon = partner.icon;
              return (
                <div
                  key={index}
                  className="w-12 h-12 sm:w-14 sm:h-14 rounded-lg bg-navy/10 flex items-center justify-center hover:bg-navy/20 transition-colors cursor-pointer"
                  title={partner.name}
                >
                  <Icon size={20} className="text-navy sm:w-6 sm:h-6" />
                </div>
              );
            })}
          </div>

          <div ref={ctaRef}>
            <Link
              to="/partner"
              className="group inline-flex items-center gap-2 sm:gap-3 font-display font-semibold text-sm uppercase tracking-widest text-navy hover:text-navy/70 transition-colors min-h-[44px]"
            >
              Become a partner
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform sm:w-5 sm:h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default PartnerSection;
