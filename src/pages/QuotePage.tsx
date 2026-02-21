import { useState, useRef, useLayoutEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Send, User, Phone, Calendar, DollarSign, MessageSquare } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const QuotePage = () => {
  const pageRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const formRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    goal: '',
    otherGoal: '',
    description: '',
    timeline: '',
    budget: '',
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  useLayoutEffect(() => {
    const page = pageRef.current;
    if (!page) return;

    const ctx = gsap.context(() => {
      gsap.fromTo(headerRef.current,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: headerRef.current,
            start: 'top 80%',
            end: 'top 55%',
            scrub: 1,
          }
        }
      );

      gsap.fromTo(formRef.current,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: formRef.current,
            start: 'top 85%',
            end: 'top 60%',
            scrub: 1,
          }
        }
      );
    }, page);

    return () => ctx.revert();
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const generateWhatsAppMessage = () => {
    const goalText = formData.goal === 'other' && formData.otherGoal 
      ? formData.otherGoal 
      : formData.goal;

    return `Hi Septentrion Group! I am interested in traveling to Albania for dental treatment and would like a free consultation.

Name: ${formData.fullName}
Phone: ${formData.phone}
Goal: ${goalText}
Estimated Budget: ${formData.budget}
Timeline: ${formData.timeline}

I look forward to speaking with your team!`;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    // Generate WhatsApp message
    const message = encodeURIComponent(generateWhatsAppMessage());
    const whatsappNumber = '442045772065';
    const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

    // Open WhatsApp
    window.open(whatsappUrl, '_blank');

    setIsSubmitting(false);
  };

  const treatmentGoals = [
    { value: '', label: 'Select your primary goal' },
    { value: 'I need Dental Implants (missing teeth)', label: 'I need Dental Implants (missing teeth)' },
    { value: 'I want a Smile Makeover (Veneers / Crowns)', label: 'I want a Smile Makeover (Veneers / Crowns)' },
    { value: 'I need a Full-Mouth Restoration (All-on-4 / All-on-6)', label: 'I need a Full-Mouth Restoration (All-on-4 / All-on-6)' },
    { value: 'I need bone grafting / sinus lifting', label: 'I need bone grafting / sinus lifting' },
    { value: 'other', label: 'Other (Please specify)' },
  ];

  const timelines = [
    { value: '', label: 'Select your preferred timeline' },
    { value: 'As soon as possible', label: 'As soon as possible' },
    { value: 'Within 1-3 months', label: 'Within 1-3 months' },
    { value: 'Within 3-6 months', label: 'Within 3-6 months' },
    { value: 'Just researching for now', label: 'Just researching for now' },
  ];

  const budgets = [
    { value: '', label: 'Select your estimated budget' },
    { value: 'Under €3,000', label: 'Under €3,000' },
    { value: '€3,000 - €6,000', label: '€3,000 - €6,000' },
    { value: '€6,000 - €10,000', label: '€6,000 - €10,000' },
    { value: '€10,000+', label: '€10,000+' },
  ];

  return (
    <div ref={pageRef} className="min-h-screen bg-offwhite pt-24 pb-16">
      {/* Header Section */}
      <div ref={headerRef} className="max-w-4xl mx-auto px-6 lg:px-12 mb-12">
        <div className="text-center">
          <h1 className="headline-lg text-navy mb-4">
            GET A FREE MEDICAL QUOTE
          </h1>
          <p className="body-text text-slate-custom max-w-2xl mx-auto">
            Start your journey to a new smile. Please fill out the form below with as much detail as possible. 
            Our partner clinics need this information to provide you with an accurate treatment plan and 
            price quote within 24 hours.
          </p>
        </div>
      </div>

      {/* Form Section */}
      <div ref={formRef} className="max-w-3xl mx-auto px-6 lg:px-12">
        <form onSubmit={handleSubmit} className="bg-white rounded-xl shadow-card p-8 lg:p-12">
          
          {/* Section 1: Patient Information */}
          <div className="mb-10">
            <h2 className="font-display font-bold text-xl text-navy mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sand flex items-center justify-center flex-shrink-0">
                <User size={20} className="text-navy" />
              </div>
              Section 1: Patient Information
            </h2>
            
            <div className="space-y-5">
              <div>
                <label htmlFor="fullName" className="text-label text-slate-custom block mb-2">
                  Full Name *
                </label>
                <input
                  type="text"
                  id="fullName"
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleInputChange}
                  className="w-full min-h-[44px] px-4 py-3 bg-offwhite border border-navy/10 rounded-md text-navy text-base placeholder-slate-custom/50 focus:outline-none focus:border-sand focus:ring-2 focus:ring-sand/20 transition-all"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="text-label text-slate-custom block mb-2">
                  Email Address *
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full min-h-[44px] px-4 py-3 bg-offwhite border border-navy/10 rounded-md text-navy text-base placeholder-slate-custom/50 focus:outline-none focus:border-sand focus:ring-2 focus:ring-sand/20 transition-all"
                  placeholder="your@email.com"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="text-label text-slate-custom block mb-2">
                  Phone / WhatsApp Number *
                </label>
                <div className="relative">
                  <Phone size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-custom" />
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleInputChange}
                    className="w-full min-h-[44px] pl-12 pr-4 py-3 bg-offwhite border border-navy/10 rounded-md text-navy text-base placeholder-slate-custom/50 focus:outline-none focus:border-sand focus:ring-2 focus:ring-sand/20 transition-all"
                    placeholder="+44 20 4577 2065"
                    required
                  />
                </div>
                <p className="text-xs text-slate-custom mt-1">
                  Important: Include country code (e.g., +44 for UK)
                </p>
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-navy/10 mb-10" />

          {/* Section 2: Dental Needs & Chief Complaint */}
          <div className="mb-10">
            <h2 className="font-display font-bold text-xl text-navy mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sand flex items-center justify-center flex-shrink-0">
                <MessageSquare size={20} className="text-navy" />
              </div>
              Section 2: Dental Needs & Chief Complaint
            </h2>
            
            <div className="space-y-5">
              <div>
                <label htmlFor="goal" className="text-label text-slate-custom block mb-2">
                  What is your primary goal for this treatment? *
                </label>
                <select
                  id="goal"
                  name="goal"
                  value={formData.goal}
                  onChange={handleInputChange}
                  className="w-full min-h-[44px] px-4 py-3 bg-offwhite border border-navy/10 rounded-md text-navy text-base focus:outline-none focus:border-sand focus:ring-2 focus:ring-sand/20 transition-all appearance-none cursor-pointer"
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%236D7A84' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                  required
                >
                  {treatmentGoals.map(goal => (
                    <option key={goal.value} value={goal.value}>{goal.label}</option>
                  ))}
                </select>
              </div>

              {formData.goal === 'other' && (
                <div>
                  <label htmlFor="otherGoal" className="text-label text-slate-custom block mb-2">
                    Please specify your treatment goal *
                  </label>
                  <input
                    type="text"
                    id="otherGoal"
                    name="otherGoal"
                    value={formData.otherGoal}
                    onChange={handleInputChange}
                    className="w-full min-h-[44px] px-4 py-3 bg-offwhite border border-navy/10 rounded-md text-navy text-base placeholder-slate-custom/50 focus:outline-none focus:border-sand focus:ring-2 focus:ring-sand/20 transition-all"
                    placeholder="Describe your specific needs"
                    required={formData.goal === 'other'}
                  />
                </div>
              )}

              <div>
                <label htmlFor="description" className="text-label text-slate-custom block mb-2">
                  Please describe your current dental problem or what you wish to achieve:
                </label>
                <textarea
                  id="description"
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  rows={4}
                  className="w-full px-4 py-3 bg-offwhite border border-navy/10 rounded-md text-navy text-base placeholder-slate-custom/50 focus:outline-none focus:border-sand focus:ring-2 focus:ring-sand/20 transition-all resize-none"
                  placeholder="e.g., I have missing teeth in the upper jaw and would like to get implants..."
                />
              </div>
            </div>
          </div>

          {/* Divider */}
          <div className="w-full h-px bg-navy/10 mb-10" />

          {/* Section 3: Travel & Logistics Preferences */}
          <div className="mb-10">
            <h2 className="font-display font-bold text-xl text-navy mb-6 flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-sand flex items-center justify-center flex-shrink-0">
                <Calendar size={20} className="text-navy" />
              </div>
              Section 3: Travel & Logistics Preferences
            </h2>
            
            <div className="space-y-5">
              <div>
                <label htmlFor="timeline" className="text-label text-slate-custom block mb-2">
                  When would you ideally like to travel to Tirana? *
                </label>
                <select
                  id="timeline"
                  name="timeline"
                  value={formData.timeline}
                  onChange={handleInputChange}
                  className="w-full min-h-[44px] px-4 py-3 bg-offwhite border border-navy/10 rounded-md text-navy text-base focus:outline-none focus:border-sand focus:ring-2 focus:ring-sand/20 transition-all appearance-none cursor-pointer"
                  style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%236D7A84' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                  required
                >
                  {timelines.map(timeline => (
                    <option key={timeline.value} value={timeline.value}>{timeline.label}</option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="budget" className="text-label text-slate-custom block mb-2">
                  What is your estimated budget for this dental journey? *
                </label>
                <div className="relative">
                  <DollarSign size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-custom" />
                  <select
                    id="budget"
                    name="budget"
                    value={formData.budget}
                    onChange={handleInputChange}
                    className="w-full min-h-[44px] pl-12 pr-4 py-3 bg-offwhite border border-navy/10 rounded-md text-navy text-base focus:outline-none focus:border-sand focus:ring-2 focus:ring-sand/20 transition-all appearance-none cursor-pointer"
                    style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24' fill='none' stroke='%236D7A84' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'%3E%3Cpolyline points='6 9 12 15 18 9'%3E%3C/polyline%3E%3C/svg%3E")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 12px center', backgroundSize: '20px' }}
                    required
                  >
                    {budgets.map(budget => (
                      <option key={budget.value} value={budget.value}>{budget.label}</option>
                    ))}
                  </select>
                </div>
              </div>
            </div>
          </div>

          {/* Submit Button */}
          <div className="pt-6">
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full min-h-[56px] btn-primary flex items-center justify-center gap-3 disabled:opacity-70 disabled:cursor-not-allowed"
            >
              {isSubmitting ? (
                <span>Sending...</span>
              ) : (
                <>
                  <Send size={20} />
                  <span>Send via WhatsApp</span>
                </>
              )}
            </button>
            <p className="text-center text-xs text-slate-custom mt-4">
              Clicking submit will open WhatsApp with your pre-filled message ready to send.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default QuotePage;
