import { useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Link } from 'react-router-dom';

gsap.registerPlugin(ScrollTrigger);

const Footer = () => {
  const footerRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    const footer = footerRef.current;
    if (!footer) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(footer,
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: footer,
            start: 'top 95%',
            end: 'top 80%',
            scrub: 1,
          }
        }
      );
    }, footer);

    return () => ctx.revert();
  }, []);

  const footerLinks = [
    { label: 'Privacy', href: '/privacy' },
    { label: 'Terms', href: '/terms' },
    { label: 'Cookies', href: '/cookies' },
    { label: 'Get Quote', href: '/quote' },
  ];

  return (
    <footer
      ref={footerRef}
      className="bg-offwhite py-12 lg:py-16"
    >
      <div className="max-w-6xl mx-auto px-6 lg:px-12">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2">
            <img src="/logo.png" alt="Septentrion" className="h-8 w-auto" />
            <span className="font-display font-bold text-2xl text-navy">Septentrion</span>
          </Link>
        </div>

        {/* Links */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 lg:gap-10 mb-8">
          {footerLinks.map((link) => (
            <Link
              key={link.label}
              to={link.href}
              className="font-body text-sm text-slate-custom hover:text-navy transition-colors min-h-[44px] flex items-center px-2"
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Divider */}
        <div className="w-full h-px bg-navy/10 mb-8" />

        {/* Legal */}
        <div className="text-center space-y-4">
          <p className="font-body text-sm text-slate-custom">
            © {new Date().getFullYear()} Septentrion Group. All rights reserved.
          </p>
          
          {/* GDPR Notice */}
          <p className="text-xs text-slate-custom/60">
            This website uses cookies to enhance your experience. By continuing to browse, 
            you agree to our use of cookies. All personal data is processed in accordance with GDPR.
          </p>
          
          {/* Medical Disclaimer Link */}
          <p className="text-xs text-slate-custom/60">
            Please review our{' '}
            <Link to="/terms" className="text-sand hover:text-sand-dark transition-colors">
              Terms & Conditions
            </Link>
            {' '}for important medical disclaimers.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
