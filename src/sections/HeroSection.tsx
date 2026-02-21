import { useEffect, useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface HeroSectionProps {
  className?: string;
}

const HeroSection = ({ className = '' }: HeroSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const leftPanelRef = useRef<HTMLDivElement>(null);
  const rightPanelRef = useRef<HTMLDivElement>(null);
  const circleRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const subheadlineRef = useRef<HTMLDivElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const labelRef = useRef<HTMLDivElement>(null);

  // Auto-play entrance animation on mount
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      // Initial states
      gsap.set(leftPanelRef.current, { x: '-40vw' });
      gsap.set(rightPanelRef.current, { x: '40vw' });
      gsap.set(circleRef.current, { scale: 0.65, opacity: 0 });
      gsap.set(headlineRef.current?.children || [], { y: 24, opacity: 0 });
      gsap.set([subheadlineRef.current, ctaRef.current, labelRef.current], { y: 16, opacity: 0 });

      // Entrance animation
      tl.to(leftPanelRef.current, { x: 0, duration: 0.35 }, 0)
        .to(rightPanelRef.current, { x: 0, duration: 0.35 }, 0.1)
        .to(circleRef.current, { scale: 1, opacity: 1, duration: 0.5 }, 0.25)
        .to(headlineRef.current?.children || [], { y: 0, opacity: 1, duration: 0.4, stagger: 0.03 }, 0.45)
        .to([subheadlineRef.current, ctaRef.current], { y: 0, opacity: 1, duration: 0.35, stagger: 0.1 }, 0.7)
        .to(labelRef.current, { y: 0, opacity: 1, duration: 0.3 }, 0.5);
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Scroll-driven exit animation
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
          onLeaveBack: () => {
            // Reset all elements to visible when scrolling back to top
            gsap.to([leftPanelRef.current, rightPanelRef.current], { x: 0, opacity: 1, duration: 0.3 });
            gsap.to(circleRef.current, { scale: 1, y: 0, opacity: 1, duration: 0.3 });
            gsap.to([headlineRef.current, subheadlineRef.current, ctaRef.current], { y: 0, opacity: 1, duration: 0.3 });
          }
        }
      });

      // EXIT phase (70% - 100%)
      scrollTl
        .fromTo(headlineRef.current, 
          { y: 0, opacity: 1 }, 
          { y: '-18vh', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(subheadlineRef.current, 
          { y: 0, opacity: 1 }, 
          { y: '-14vh', opacity: 0, ease: 'power2.in' }, 
          0.72
        )
        .fromTo(ctaRef.current, 
          { y: 0, opacity: 1 }, 
          { y: '-10vh', opacity: 0, ease: 'power2.in' }, 
          0.74
        )
        .fromTo(circleRef.current, 
          { scale: 1, y: 0, opacity: 1 }, 
          { scale: 0.92, y: '-10vh', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(leftPanelRef.current, 
          { x: 0 }, 
          { x: '-10vw', ease: 'power2.in' }, 
          0.75
        )
        .fromTo(rightPanelRef.current, 
          { x: 0 }, 
          { x: '10vw', ease: 'power2.in' }, 
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, []);

  const scrollToSection = (id: string) => {
    const element = document.querySelector(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      ref={sectionRef}
      className={`section-pinned bg-offwhite ${className}`}
    >
      {/* Left Navy Panel */}
      <div
        ref={leftPanelRef}
        className="absolute left-0 top-0 w-[34vw] h-full bg-navy"
      />

      {/* Right Accent Panel */}
      <div
        ref={rightPanelRef}
        className="absolute right-0 top-0 w-[34vw] h-full bg-sand"
      />

      {/* Center Circle Image */}
      <div
        ref={circleRef}
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[56vh] h-[56vh] rounded-full overflow-hidden shadow-2xl"
      >
        <img
          src="/hero_portal.jpg"
          alt="Modern medical facility"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Micro Label */}
      <div
        ref={labelRef}
        className="absolute left-[4vw] top-[10vh] text-label text-sand"
      >
        SEPTENTRION GROUP
      </div>

      {/* Headline */}
      <div
        ref={headlineRef}
        className="absolute left-1/2 top-[52vh] -translate-x-1/2 -translate-y-1/2 w-[62vw] text-center z-10"
      >
        <h1 className="headline-xl text-navy">
          <span className="block">Your Gateway to</span>
          <span className="block">World-Class Medical</span>
          <span className="block">Care in Albania</span>
        </h1>
      </div>

      {/* Subheadline */}
      <div
        ref={subheadlineRef}
        className="absolute left-1/2 top-[66vh] -translate-x-1/2 w-[44vw] text-center z-10"
      >
        <p className="body-text text-slate-custom">
          End-to-end medical tourism, BPO, and digital solutions—built for modern healthcare and hospitality brands.
        </p>
      </div>

      {/* CTA Buttons */}
      <div
        ref={ctaRef}
        className="absolute left-1/2 top-[76vh] -translate-x-1/2 flex flex-wrap justify-center gap-4 z-10"
      >
        <Link
          to="/quote"
          className="btn-primary min-h-[56px] flex items-center"
        >
          Get a Free Quote
        </Link>
        <button
          onClick={() => scrollToSection('#medical-tourism')}
          className="btn-secondary min-h-[56px] flex items-center"
        >
          Explore Medical Tourism
        </button>
      </div>
    </section>
  );
};

export default HeroSection;
