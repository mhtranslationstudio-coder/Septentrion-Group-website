import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Mail, MapPin, ArrowRight } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

interface ContactSectionProps {
  className?: string;
}

const ContactSection = ({ className = '' }: ContactSectionProps) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const ctaBarRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      // Heading animation
      gsap.fromTo(headingRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headingRef.current,
            start: 'top 80%',
            end: 'top 55%',
            scrub: 1,
          }
        }
      );

      // Grid animation
      gsap.fromTo(gridRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: gridRef.current,
            start: 'top 85%',
            end: 'top 60%',
            scrub: 1,
          }
        }
      );

      // CTA bar animation
      gsap.fromTo(ctaBarRef.current,
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: ctaBarRef.current,
            start: 'top 90%',
            end: 'top 70%',
            scrub: 1,
          }
        }
      );
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="contact"
      className={`relative bg-navy py-20 lg:py-28 ${className}`}
    >
      {/* Heading */}
      <div ref={headingRef} className="text-center px-6 mb-16">
        <h2 className="headline-lg text-offwhite mb-4">
          Contact Septentrion Group
        </h2>
        <p className="body-text text-offwhite/70 max-w-xl mx-auto">
          Ready to build a partnership or plan a medical journey? Reach out—we respond fast.
        </p>
      </div>

      {/* Contact Grid */}
      <div ref={gridRef} className="max-w-4xl mx-auto px-6 lg:px-12 mb-16">
        <div className="grid md:grid-cols-2 gap-12">
          {/* Contact Details */}
          <div>
            <h3 className="font-display font-semibold text-lg text-sand mb-6 uppercase tracking-widest">
              Get in Touch
            </h3>
            <div className="space-y-4">
              <a
                href="mailto:patients@septentrion.group"
                className="flex items-center gap-4 text-offwhite hover:text-sand transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-offwhite/10 flex items-center justify-center group-hover:bg-sand/20 transition-colors">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-sm text-offwhite/60">For Patients</p>
                  <p className="font-medium">patients@septentrion.group</p>
                </div>
              </a>
              <a
                href="mailto:partners@septentrion.group"
                className="flex items-center gap-4 text-offwhite hover:text-sand transition-colors group"
              >
                <div className="w-10 h-10 rounded-full bg-offwhite/10 flex items-center justify-center group-hover:bg-sand/20 transition-colors">
                  <Mail size={18} />
                </div>
                <div>
                  <p className="text-sm text-offwhite/60">For Partners</p>
                  <p className="font-medium">partners@septentrion.group</p>
                </div>
              </a>
            </div>
          </div>

          {/* Offices */}
          <div>
            <h3 className="font-display font-semibold text-lg text-sand mb-6 uppercase tracking-widest">
              Our Offices
            </h3>
            <div className="space-y-4">
              <div className="flex items-start gap-4 text-offwhite">
                <div className="w-10 h-10 rounded-full bg-offwhite/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="font-medium">Tirana, Albania</p>
                  <p className="text-sm text-offwhite/60">Headquarters</p>
                </div>
              </div>
              <div className="flex items-start gap-4 text-offwhite">
                <div className="w-10 h-10 rounded-full bg-offwhite/10 flex items-center justify-center flex-shrink-0">
                  <MapPin size={18} />
                </div>
                <div>
                  <p className="font-medium">London, UK</p>
                  <p className="text-sm text-offwhite/60">Business Development</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* CTA Bar */}
      <div ref={ctaBarRef} className="bg-sand py-10">
        <div className="max-w-4xl mx-auto px-6 lg:px-12 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-navy font-display font-medium text-center md:text-left">
            Prefer to email? Send your brief and we'll schedule a call.
          </p>
          <a
            href="mailto:hello@septentrion.group"
            className="group inline-flex items-center gap-3 px-6 py-3 bg-navy text-offwhite font-display font-semibold text-sm uppercase tracking-widest rounded-md hover:bg-navy-light transition-colors"
          >
            Email us
            <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;
