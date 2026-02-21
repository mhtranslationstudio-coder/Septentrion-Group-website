import { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface BridgeSectionProps {
  className?: string;
}

const BridgeSection = ({ className = '' }: BridgeSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textPanelRef = useRef<HTMLDivElement>(null);
  const accentRuleRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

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
          { x: '-60vw' }, 
          { x: 0, ease: 'none' }, 
          0
        )
        .fromTo(textPanelRef.current, 
          { x: '60vw' }, 
          { x: 0, ease: 'none' }, 
          0
        )
        .fromTo(accentRuleRef.current, 
          { scaleY: 0 }, 
          { scaleY: 1, ease: 'none' }, 
          0.05
        )
        .fromTo(headlineRef.current, 
          { y: 40, opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.1
        )
        .fromTo(bodyRef.current, 
          { y: 24, opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.15
        )
        .fromTo(ctaRef.current, 
          { y: 24, opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.2
        );

      // SETTLE (30% - 70%) - elements hold position

      // EXIT (70% - 100%)
      scrollTl
        .fromTo([headlineRef.current, bodyRef.current, ctaRef.current], 
          { x: 0, opacity: 1 }, 
          { x: '-12vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(imageRef.current, 
          { x: 0, opacity: 1 }, 
          { x: '12vw', opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(accentRuleRef.current, 
          { scaleY: 1 }, 
          { scaleY: 0, transformOrigin: 'bottom', ease: 'power2.in' }, 
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className={`section-pinned bg-offwhite ${className}`}
    >
      {/* Left Image Panel */}
      <div
        ref={imageRef}
        className="absolute left-0 top-0 w-1/2 h-full"
      >
        <img
          src="/dental_consultation.jpg"
          alt="Doctor consulting with patient"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Right Text Panel */}
      <div
        ref={textPanelRef}
        className="absolute right-0 top-0 w-1/2 h-full bg-offwhite flex items-center"
      >
        <div className="pl-[6vw] pr-[4vw] max-w-[600px]">
          <h2
            ref={headlineRef}
            className="headline-lg text-navy mb-6 sm:mb-8"
          >
            We Bridge Healthcare & Hospitality
          </h2>
          <p
            ref={bodyRef}
            className="body-text text-slate-custom mb-8 sm:mb-10"
          >
            Septentrion Group is a hybrid service conglomerate: medical tourism facilitation, 
            BPO, and digital infrastructure—designed to remove friction for patients and providers.
          </p>
          <div ref={ctaRef}>
            <Link
              to="/team"
              className="group inline-flex items-center gap-2 sm:gap-3 font-display font-semibold text-sm uppercase tracking-widest text-navy hover:text-sand transition-all duration-300 min-h-[44px] hover:scale-105"
            >
              Meet the team
              <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform duration-300" />
            </Link>
          </div>
        </div>
      </div>

      {/* Vertical Accent Rule */}
      <div
        ref={accentRuleRef}
        className="absolute left-1/2 top-[18vh] w-[2px] h-[64vh] bg-sand origin-top"
      />
    </section>
  );
};

export default BridgeSection;
