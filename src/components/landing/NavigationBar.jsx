
import React from 'react';
import { Button } from "@/components/ui/button";
import { Menu, X } from 'lucide-react';
import ContactModal from './ContactModal';

const handleGetStarted = () => {
  const mockAuthFlow = () => {
    alert('🔐 Authentication Options:\n\n• Sign up with Google\n• Sign up with X (Twitter)\n\nChoose your preferred method to create your account.');
    
    setTimeout(() => {
      alert('🎉 Registration complete!\n\nAccount created successfully. Welcome to the platform!');
    }, 1500);
  };
  
  mockAuthFlow();
};

const handleSignIn = () => {
  const mockSignIn = () => {
    alert('🔑 Sign In Options:\n\n• Continue with Google\n• Continue with X (Twitter)\n\nSelect your login method.');
    
    setTimeout(() => {
      alert('✅ Signed in successfully!\n\nWelcome back! Redirecting to your dashboard...');
    }, 1500);
  };
  
  mockSignIn();
};

const scrollToSection = (sectionId) => {
  const element = document.getElementById(sectionId);
  if (element) {
    element.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
};

const ColorfulToday = () => (
  <span className="font-handwriting">
    <span style={{ color: 'black' }}>T</span>
    <span style={{ color: 'red' }}>o</span>
    <span style={{ color: '#fbbf24' }}>d</span>
    <span style={{ color: 'green' }}>a</span>
    <span style={{ color: 'blue' }}>y</span>
  </span>
);

export default function NavigationBar({ config, theme }) {
  const [isOpen, setIsOpen] = React.useState(false);
  const [isContactOpen, setIsContactOpen] = React.useState(false);

  const navigationItems = [
    { label: 'Features', action: () => scrollToSection('features-section') },
    { label: 'Pricing', action: () => scrollToSection('pricing-section') },
    { label: 'Contact', action: () => setIsContactOpen(true) }
  ];
  
  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-lg border-b border-slate-200/50">
        <div className="container mx-auto px-6">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center gap-3">
              {config.logo_url ? (
                <img src={config.logo_url} alt="Logo" className="w-8 h-8" />
              ) : (
                <div className={`w-8 h-8 rounded-lg ${theme.logoBackground}`} />
              )}
              <span className={`text-xl font-bold ${theme.textPrimary}`}>
                {config.site_name === "Today CRM" ? (
                  <>
                    <ColorfulToday /> CRM
                  </>
                ) : (
                  config.site_name
                )}
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-8">
              {navigationItems.map((item) => (
                <button 
                  key={item.label} 
                  onClick={item.action}
                  className={`font-medium hover:${theme.linkHover} transition-colors duration-200 ${theme.textSecondary}`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            
            <div className="hidden md:flex items-center gap-4">
              <Button variant="ghost" className="font-medium" onClick={handleSignIn}>
                Sign In
              </Button>
              <Button className={`font-semibold px-6 rounded-lg ${theme.primaryButton}`} onClick={handleGetStarted}>
                Get Started
              </Button>
            </div>
            
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden p-2 rounded-lg hover:bg-slate-100 transition-colors duration-200"
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
          
          {isOpen && (
            <div className="md:hidden py-4 border-t border-slate-200">
              <div className="flex flex-col gap-4">
                {navigationItems.map((item) => (
                  <button 
                    key={item.label} 
                    onClick={() => {
                      item.action();
                      setIsOpen(false);
                    }}
                    className={`font-medium text-left ${theme.textSecondary}`}
                  >
                    {item.label}
                  </button>
                ))}
                <div className="flex flex-col gap-2 pt-4 border-t border-slate-200">
                  <Button variant="ghost" className="justify-start" onClick={handleSignIn}>Sign In</Button>
                  <Button className={theme.primaryButton} onClick={handleGetStarted}>Get Started</Button>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      <ContactModal isOpen={isContactOpen} onClose={() => setIsContactOpen(false)} />
      
      <style jsx>{`
        .font-handwriting {
          font-family: 'Kalam', 'Comic Sans MS', cursive;
          font-weight: 600;
          letter-spacing: 0.5px;
        }
        @import url('https://fonts.googleapis.com/css2?family=Kalam:wght@300;400;700&display=swap');
      `}</style>
    </>
  );
}
