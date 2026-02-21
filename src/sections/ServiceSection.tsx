import { useRef, useLayoutEffect } from 'react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ServiceSectionProps {
  className?: string;
  id?: string;
  title: string;
  description: string;
  ctaText: string;
  ctaLink: string;
  imageSrc: string;
  layout: 'image-left' | 'image-right';
  panelColor: 'sand' | 'navy';
}

const ServiceSection = ({
  className = '',
  id,
  title,
  description,
  ctaText,
  ctaLink,
  imageSrc,
  layout,
  panelColor,
}: ServiceSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);
  const bodyRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  const isImageLeft = layout === 'image-left';
  const isSandPanel = panelColor === 'sand';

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
      const imageEnterX = isImageLeft ? '-70vw' : '70vw';
      const panelEnterX = isImageLeft ? '45vw' : '-50vw';

      scrollTl
        .fromTo(imageRef.current, 
          { x: imageEnterX }, 
          { x: 0, ease: 'none' }, 
          0
        )
        .fromTo(panelRef.current, 
          { x: panelEnterX }, 
          { x: 0, ease: 'none' }, 
          0
        )
        .fromTo(headlineRef.current, 
          { y: 60, opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.1
        )
        .fromTo(bodyRef.current, 
          { y: 40, opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.15
        )
        .fromTo(ctaRef.current, 
          { y: 30, opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.2
        );

      // SETTLE (30% - 70%) - elements hold position

      // EXIT (70% - 100%)
      const panelExitX = isImageLeft ? '20vw' : '-18vw';
      const imageExitX = isImageLeft ? '-10vw' : '12vw';

      scrollTl
        .fromTo(panelRef.current, 
          { x: 0, opacity: 1 }, 
          { x: panelExitX, opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo(imageRef.current, 
          { x: 0, opacity: 1 }, 
          { x: imageExitX, opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo([headlineRef.current, bodyRef.current, ctaRef.current], 
          { y: 0, opacity: 1 }, 
          { y: '-10vh', opacity: 0, ease: 'power2.in' }, 
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, [isImageLeft]);

  const imageWidth = isImageLeft ? '62vw' : '60vw';
  const panelWidth = isImageLeft ? '38vw' : '40vw';
  const imagePosition = isImageLeft ? 'left-0' : 'right-0';
  const panelPosition = isImageLeft ? 'right-0' : 'left-0';
  const textPosition = isImageLeft ? 'left-[4vw]' : 'left-[6vw]';
  const textWidth = isImageLeft ? '30vw' : '32vw';

  return (
    <section
      ref={sectionRef}
      id={id}
      className={`section-pinned bg-offwhite ${className}`}
    >
      {/* Image */}
      <div
        ref={imageRef}
        className={`absolute ${imagePosition} top-0 h-full`}
        style={{ width: imageWidth }}
      >
        <img
          src={imageSrc}
          alt={title}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Text Panel */}
      <div
        ref={panelRef}
        className={`absolute ${panelPosition} top-0 h-full ${isSandPanel ? 'bg-sand' : 'bg-navy'}`}
        style={{ width: panelWidth }}
      >
        <div className={`absolute ${textPosition} top-[18vh]`} style={{ width: textWidth }}>
          <h2
            ref={headlineRef}
            className={`headline-md ${isSandPanel ? 'text-navy' : 'text-offwhite'} mb-6 sm:mb-8`}
          >
            {title}
          </h2>
          <p
            ref={bodyRef}
            className={`body-text ${isSandPanel ? 'text-navy/80' : 'text-offwhite/80'} mb-8 sm:mb-10 text-sm sm:text-base`}
          >
            {description}
          </p>
          <div ref={ctaRef}>
            <Link
              to={ctaLink}
              className={`group inline-flex items-center gap-2 sm:gap-3 font-display font-semibold text-sm uppercase tracking-widest transition-all duration-300 min-h-[44px] hover:scale-105 ${
                isSandPanel 
                  ? 'text-navy hover:text-navy/70' 
                  : 'text-sand hover:text-sand/80'
              }`}
            >
              {ctaText}
              <ArrowRight size={16} className="group-hover:translate-x-2 transition-transform duration-300 sm:w-5 sm:h-5" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ServiceSection;
