import React from 'react';
import LegalModal from './LegalModal';

export default function FooterSection({ config, theme }) {
  const [legalModal, setLegalModal] = React.useState({ isOpen: false, type: null });

  const openLegalModal = (type) => {
    setLegalModal({ isOpen: true, type });
  };

  const closeLegalModal = () => {
    setLegalModal({ isOpen: false, type: null });
  };

  const scrollToSection = (sectionId) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <footer className="py-16 bg-slate-50 border-t border-slate-200">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center gap-3 mb-6">
                {config.logo_url ? (
                  <img src={config.logo_url} alt="Logo" className="w-8 h-8" />
                ) : (
                  <div className={`w-8 h-8 rounded-lg ${theme.logoBackground}`} />
                )}
                <span className={`text-xl font-bold ${theme.textPrimary}`}>
                  {config.site_name}
                </span>
              </div>
              <p className={`text-lg mb-6 max-w-md leading-relaxed ${theme.textSecondary}`}>
                Building the future of networking, one exchange at a time.
              </p>
              <div className="mb-4">
                <p className={`text-sm ${theme.textSecondary}`}>
                  Made with 💛 by <a 
                    href="https://x.com/coachfabs" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="text-[#ff9a26] hover:text-[#fbc587] transition-colors duration-200 font-medium"
                  >
                    Fabs
                  </a>
                </p>
              </div>
              <p className={`text-sm ${theme.textSecondary}`}>
                &copy; 2025 {config.site_name}. All rights reserved.
              </p>
            </div>
            
            <div>
              <h4 className={`font-semibold mb-6 ${theme.textPrimary}`}>Product</h4>
              <ul className="space-y-3">
                <li>
                  <button 
                    onClick={() => scrollToSection('features-section')}
                    className={`hover:${theme.linkHover} transition-colors duration-200 ${theme.textSecondary} text-left`}
                  >
                    Features
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => scrollToSection('pricing-section')}
                    className={`hover:${theme.linkHover} transition-colors duration-200 ${theme.textSecondary} text-left`}
                  >
                    Pricing
                  </button>
                </li>
              </ul>
            </div>
            
            <div>
              <h4 className={`font-semibold mb-6 ${theme.textPrimary}`}>Legal</h4>
              <ul className="space-y-3">
                <li>
                  <button 
                    onClick={() => openLegalModal('terms')}
                    className={`hover:${theme.linkHover} transition-colors duration-200 ${theme.textSecondary} text-left`}
                  >
                    Terms of Service
                  </button>
                </li>
                <li>
                  <button 
                    onClick={() => openLegalModal('privacy')}
                    className={`hover:${theme.linkHover} transition-colors duration-200 ${theme.textSecondary} text-left`}
                  >
                    Privacy Policy
                  </button>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </footer>

      <LegalModal 
        isOpen={legalModal.isOpen} 
        onClose={closeLegalModal} 
        type={legalModal.type} 
      />
    </>
  );
}