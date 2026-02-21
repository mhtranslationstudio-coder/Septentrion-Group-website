import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { MessageSquare, FileText, Plane, Stethoscope, HeartPulse } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ProcessSectionProps {
  className?: string;
}

const ProcessSection = ({ className = '' }: ProcessSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const topBandRef = useRef<HTMLDivElement>(null);
  const middleBandRef = useRef<HTMLDivElement>(null);
  const bottomBandRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const stepsRef = useRef<HTMLDivElement>(null);

  const steps = [
    { icon: MessageSquare, label: 'Consultation' },
    { icon: FileText, label: 'Plan & Quote' },
    { icon: Plane, label: 'Travel Setup' },
    { icon: Stethoscope, label: 'Treatment' },
    { icon: HeartPulse, label: 'Follow-up' },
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
        .fromTo(topBandRef.current, 
          { y: '-40vh' }, 
          { y: 0, ease: 'none' }, 
          0
        )
        .fromTo(bottomBandRef.current, 
          { y: '40vh' }, 
          { y: 0, ease: 'none' }, 
          0
        )
        .fromTo(middleBandRef.current, 
          { scaleX: 0 }, 
          { scaleX: 1, ease: 'none' }, 
          0.05
        )
        .fromTo(titleRef.current, 
          { y: 30, opacity: 0 }, 
          { y: 0, opacity: 1, ease: 'none' }, 
          0.15
        );

      // Steps stagger
      const stepItems = stepsRef.current?.children || [];
      scrollTl.fromTo(stepItems, 
        { y: 20, opacity: 0 }, 
        { y: 0, opacity: 1, stagger: 0.02, ease: 'none' }, 
        0.2
      );

      // SETTLE (30% - 70%) - elements hold position

      // EXIT (70% - 100%)
      scrollTl
        .fromTo(middleBandRef.current, 
          { scaleX: 1, opacity: 1 }, 
          { scaleX: 0, opacity: 0, ease: 'power2.in' }, 
          0.7
        )
        .fromTo([topBandRef.current, bottomBandRef.current], 
          { opacity: 1 }, 
          { opacity: 0, ease: 'power2.in' }, 
          0.72
        )
        .fromTo([titleRef.current, stepsRef.current], 
          { y: 0, opacity: 1 }, 
          { y: '-10vh', opacity: 0, ease: 'power2.in' }, 
          0.75
        );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="process"
      className={`section-pinned bg-offwhite ${className}`}
    >
      {/* Top Image Band */}
      <div
        ref={topBandRef}
        className="absolute left-0 top-0 w-full h-[30vh] sm:h-[32vh] lg:h-[34vh]"
      >
        <img
          src="/process_team_meeting.jpg"
          alt="Team meeting"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Middle Navy Band */}
      <div
        ref={middleBandRef}
        className="absolute left-0 top-[30vh] sm:top-[32vh] lg:top-[34vh] w-full h-[40vh] sm:h-[36vh] lg:h-[33vh] bg-navy origin-center flex flex-col items-center justify-center px-4"
      >
        <h2
          ref={titleRef}
          className="headline-md text-offwhite mb-6 sm:mb-8 text-center"
        >
          Our Process
        </h2>
        <div
          ref={stepsRef}
          className="flex items-center justify-center gap-3 sm:gap-6 lg:gap-10 w-full max-w-4xl mx-auto px-2"
        >
          {steps.map((step, index) => {
            const Icon = step.icon;
            return (
              <div key={index} className="flex flex-col items-center gap-2 sm:gap-3 flex-1 min-w-0">
                <div className="w-10 h-10 sm:w-12 sm:h-12 lg:w-14 lg:h-14 rounded-full bg-sand flex items-center justify-center flex-shrink-0">
                  <Icon size={18} className="text-navy sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
                </div>
                <span className="text-label text-offwhite/90 text-center text-[10px] sm:text-xs lg:text-sm whitespace-nowrap">
                  {step.label}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Image Band */}
      <div
        ref={bottomBandRef}
        className="absolute left-0 top-[70vh] sm:top-[68vh] lg:top-[67vh] w-full h-[30vh] sm:h-[32vh] lg:h-[33vh]"
      >
        <img
          src="/process_medical_team.jpg"
          alt="Medical team"
          className="w-full h-full object-cover"
        />
      </div>
    </section>
  );
};

export default ProcessSection;
