import { useEffect } from 'react';
import { Cookie, HelpCircle, BarChart3, Target, Settings } from 'lucide-react';

const CookiesPage = () => {
  // Scroll to top on mount
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const cookieTypes = [
    {
      icon: Settings,
      title: 'Strictly Necessary Cookies',
      description: 'Essential for the website to function. These cookies enable core functionality such as security, page load times, and remembering your cookie consent preferences. The website cannot function properly without these cookies.',
      required: true,
    },
    {
      icon: BarChart3,
      title: 'Analytical / Performance Cookies',
      description: 'These allow us to recognize and count the number of visitors and see how visitors move around our website (e.g., Google Analytics). This helps us improve the way our website works by understanding which pages are most popular and how users navigate the site.',
      required: false,
    },
    {
      icon: Target,
      title: 'Marketing Cookies',
      description: 'Used to track visitors across websites to display relevant advertisements. These cookies help us deliver more personalized advertising content based on your interests and browsing behavior.',
      required: false,
    },
  ];

  return (
    <div className="min-h-screen bg-offwhite pt-20 sm:pt-24 pb-16">
      {/* Header Section */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12 mb-8 sm:mb-12">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-sand mb-4 sm:mb-6">
            <Cookie size={28} className="text-navy sm:w-8 sm:h-8" />
          </div>
          <h1 className="headline-lg text-navy mb-4">
            Cookie Policy
          </h1>
          <p className="body-text text-slate-custom max-w-2xl mx-auto">
            Our website uses cookies to distinguish you from other users, providing a better experience 
            and allowing us to improve our site. This policy explains what cookies are and how we use them.
          </p>
        </div>
      </div>

      {/* Content Section */}
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="bg-white rounded-xl shadow-card p-6 sm:p-8 lg:p-12">
          
          {/* What are Cookies */}
          <div className="mb-8 sm:mb-10 pb-6 sm:pb-8 border-b border-navy/10">
            <div className="flex items-start gap-3 sm:gap-4 mb-3 sm:mb-4">
              <div className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-sand/20 flex items-center justify-center flex-shrink-0">
                <HelpCircle size={18} className="text-navy sm:w-5 sm:h-5" />
              </div>
              <h2 className="font-display font-bold text-lg sm:text-xl text-navy pt-1 sm:pt-2">
                What are Cookies?
              </h2>
            </div>
            <div className="pl-13 sm:pl-16">
              <p className="body-text text-slate-custom text-sm sm:text-base">
                Cookies are small text files placed on your browser or device when you visit our website. 
                They are widely used to make websites work more efficiently and provide information to 
                the website owners. Cookies can be "persistent" (remain on your device until they expire 
                or are deleted) or "session" cookies (deleted when you close your browser).
              </p>
            </div>
          </div>

          {/* Types of Cookies */}
          <div className="mb-8 sm:mb-10">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-navy mb-4 sm:mb-6">
              Types of Cookies We Use
            </h2>
            <div className="space-y-4 sm:space-y-6">
              {cookieTypes.map((type, index) => {
                const Icon = type.icon;
                return (
                  <div key={index} className="group p-4 sm:p-6 rounded-lg bg-offwhite/50 hover:bg-offwhite transition-colors">
                    <div className="flex items-start gap-3 sm:gap-4">
                      <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-sand/30 flex items-center justify-center flex-shrink-0">
                        <Icon size={18} className="text-navy sm:w-5 sm:h-5" />
                      </div>
                      <div className="flex-1">
                        <div className="flex flex-wrap items-center gap-2 mb-2">
                          <h3 className="font-display font-bold text-base sm:text-lg text-navy">
                            {type.title}
                          </h3>
                          {type.required && (
                            <span className="px-2 py-1 bg-navy text-offwhite text-xs font-semibold rounded">
                              Required
                            </span>
                          )}
                        </div>
                        <p className="body-text text-slate-custom text-sm sm:text-base">
                          {type.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Managing Cookies */}
          <div className="mb-8 sm:mb-10 pb-6 sm:pb-8 border-b border-navy/10">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-navy mb-3 sm:mb-4">
              Managing Cookies
            </h2>
            <p className="body-text text-slate-custom mb-3 sm:mb-4 text-sm sm:text-base">
              You can set your browser to refuse all or some browser cookies, or to alert you when 
              websites set or access cookies. If you disable cookies, some parts of this website 
              may become inaccessible or not function properly.
            </p>
            <p className="body-text text-slate-custom text-sm sm:text-base">
              Most web browsers allow some control of most cookies through the browser settings. 
              To find out more about cookies, including how to see what cookies have been set and 
              how to manage and delete them, visit{' '}
              <a 
                href="https://www.allaboutcookies.org" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-sand font-semibold hover:text-sand-dark transition-colors"
              >
                www.allaboutcookies.org
              </a>.
            </p>
          </div>

          {/* Third-Party Cookies */}
          <div className="mb-8 sm:mb-10">
            <h2 className="font-display font-bold text-xl sm:text-2xl text-navy mb-3 sm:mb-4">
              Third-Party Cookies
            </h2>
            <p className="body-text text-slate-custom text-sm sm:text-base">
              We may use third-party service providers, such as Google Analytics, to help us 
              understand how visitors interact with our website. These third parties may use 
              cookies to collect information about your online activities over time and across 
              different websites. We do not control these third-party cookies.
            </p>
          </div>

          {/* Changes to Cookie Policy */}
          <div className="pt-6 sm:pt-8 border-t border-navy/10">
            <h2 className="font-display font-bold text-lg sm:text-xl text-navy mb-3 sm:mb-4">
              Changes to This Cookie Policy
            </h2>
            <p className="body-text text-slate-custom text-sm sm:text-base">
              We may update this Cookie Policy from time to time to reflect changes in technology, 
              legislation, or our data practices. Any changes will be posted on this page with an 
              updated revision date.
            </p>
          </div>

          {/* Last Updated */}
          <div className="mt-6 sm:mt-8 text-center">
            <p className="text-xs sm:text-sm text-slate-custom">
              Last updated: {new Date().toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' })}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CookiesPage;
