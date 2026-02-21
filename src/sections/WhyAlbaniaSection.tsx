import { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface WhyAlbaniaSectionProps {
  className?: string;
}

const WhyAlbaniaSection = ({ className = '' }: WhyAlbaniaSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bulletsRef = useRef<HTMLUListElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const benefits = [
    'Save up to 70% on procedures vs Western Europe—without compromising quality.',
    'Accredited clinics, experienced specialists, modern equipment.',
    'Visa-free access for most Western countries; EU timezone.',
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
        .fromTo(panelRef.current, 
          { x: '-55vw' }, 
          { x: 0, ease: 'none' }, 
          0
        )
        .fromTo(imageRef.current, 
          { x: '65vw' }, 
          { x: 0, ease: 'none' }, 
          0
        )
        .fromTo(headlineRef.current, 
          { y: 50, opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.1
        );

      // Bullets stagger
      const bulletItems = bulletsRef.current?.children || [];
      scrollTl.fromTo(bulletItems, 
        { x: -30, opacity: 0 }, 
        { x: 0, opacity: 1, stagger: 0.03, ease: 'none' }, 
        0.15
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
          { x: '-16vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(imageRef.current, 
          { x: 0, opacity: 1 }, 
          { x: '10vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="why-albania"
      className={`section-pinned bg-offwhite ${className}`}
    >
      {/* Left Navy Panel */}
      <div
        ref={panelRef}
        className="absolute left-0 top-0 w-[50vw] sm:w-[48vw] lg:w-[45vw] h-full bg-navy flex items-center"
      >
        <div className="px-4 sm:px-6 lg:pl-[5vw] lg:pr-[3vw] w-full max-w-[480px] mx-auto lg:mx-0 pt-[15vh] sm:pt-[12vh] lg:pt-0">
          <h2
            ref={headlineRef}
            className="headline-lg text-offwhite mb-6 sm:mb-8 lg:mb-10"
          >
            Why Albania?
          </h2>
          <ul ref={bulletsRef} className="space-y-4 sm:space-y-5 lg:space-y-6 mb-6 sm:mb-8 lg:mb-10">
            {benefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-3 sm:gap-4">
                <div className="flex-shrink-0 w-5 h-5 sm:w-6 sm:h-6 rounded-full bg-sand flex items-center justify-center mt-0.5">
                  <Check size={12} className="text-navy sm:w-3.5 sm:h-3.5" />
                </div>
                <span className="body-text text-offwhite/90 text-sm sm:text-base">{benefit}</span>
              </li>
            ))}
          </ul>
          <div ref={ctaRef}>
            <Link
              to="/compare-costs"
              className="btn-primary text-xs sm:text-sm py-3 sm:py-4"
            >
              Compare costs
            </Link>
          </div>
        </div>
      </div>

      {/* Right Image */}
      <div
        ref={imageRef}
        className="absolute right-0 top-0 w-[50vw] sm:w-[52vw] lg:w-[55vw] h-full"
      >
        <img
          src="/why_albania_riviera.jpg"
          alt="Albanian Riviera coastline"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default WhyAlbaniaSection;
