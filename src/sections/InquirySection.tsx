import { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface InquirySectionProps {
  className?: string;
}

const InquirySection = ({ className = '' }: InquirySectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);
  const disclaimerRef = useRef<HTMLParagraphElement>(null);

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
          { y: 40, opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.1
        )
        .fromTo(bodyRef.current, 
          { y: 30, opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.15
        )
        .fromTo(ctaRef.current, 
          { y: 24, opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.2
        )
        .fromTo(disclaimerRef.current, 
          { y: 16, opacity: 0 }, 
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
      id="inquiry"
      className={`section-pinned bg-offwhite ${className}`}
    >
      {/* Left Navy Panel */}
      <div
        ref={panelRef}
        className="absolute left-0 top-0 w-[45vw] h-full bg-navy flex items-center"
      >
        <div className="pl-[6vw] pr-[4vw] max-w-[500px]">
          <h2
            ref={headlineRef}
            className="headline-lg text-offwhite mb-6"
          >
            Start Your Inquiry
          </h2>
          <p
            ref={bodyRef}
            className="body-text text-offwhite/80 mb-8"
          >
            Tell us what you need. We'll reply within one business day with a 
            clear plan, timeline, and quote.
          </p>

          <div ref={ctaRef}>
            <Link
              to="/quote"
              className="btn-primary w-full mb-4 inline-flex items-center justify-center gap-3 min-h-[56px]"
            >
              Get a Free Quote
              <ArrowRight size={18} />
            </Link>
          </div>

          <p
            ref={disclaimerRef}
            className="text-xs text-offwhite/50 text-center"
          >
            No medical advice provided. We facilitate travel and logistics only.
          </p>
        </div>
      </div>

      {/* Right Image */}
      <div
        ref={imageRef}
        className="absolute right-0 top-0 w-[55vw] h-full"
      >
        <img
          src="/inquiry_patient.jpg"
          alt="Smiling patient"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default InquirySection;
