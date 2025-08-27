
import React from 'react';
import { ArrowRight, Play } from 'lucide-react';
import { Button } from "@/components/ui/button";
import HeroTestimonials from './HeroTestimonials';

const handleGetStarted = () => {
  // Mock authentication flow
  const mockAuthFlow = () => {
    alert('🚀 Starting authentication flow...\n\nChoose your sign-up method:\n• Continue with Google\n• Continue with X (Twitter)\n\nThis is a mock demonstration.');
    
    setTimeout(() => {
      alert('✅ Account created successfully!\n\nWelcome aboard! Redirecting to your new dashboard...');
    }, 2000);
  };
  
  mockAuthFlow();
};

const handleWatchDemo = () => {
  alert('🎥 Demo video would play here!\n\nThis would show a product walkthrough highlighting key features and benefits.');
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

const processHeroTitle = (title) => {
  if (title.toLowerCase().includes('not next monday, today')) {
    return title.replace(
      /today/gi,
      '<span class="font-handwriting"><span style="color: black;">T</span><span style="color: red;">o</span><span style="color: #fbbf24;">d</span><span style="color: green;">a</span><span style="color: blue;">y</span></span>'
    );
  }
  return title;
};

export default function HeroSection({ config, theme }) {
  return (
    <section className="relative overflow-hidden bg-transparent">
      {/* Whiteboard Kanban Background */}
      <div className="absolute inset-0 whiteboard-kanban-bg" />
      
      <div className="container mx-auto px-6 py-24 relative">
        <div className="max-w-4xl mx-auto text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fbc587]/20 backdrop-blur-sm border border-[#ff9a26]/30 mb-8">
            <div className="w-2 h-2 bg-[#ff9a26] rounded-full animate-pulse" />
            <span className="text-sm font-medium text-[#ff9a26]">Now in Beta</span>
          </div>
          
          <h1 
            className={`text-6xl md:text-7xl font-bold mb-8 leading-tight ${theme.textPrimary}`}
            dangerouslySetInnerHTML={{ __html: processHeroTitle(config.hero_title) }}
          />
          
          <p className={`text-xl md:text-2xl mb-12 leading-relaxed max-w-3xl mx-auto ${theme.textSecondary}`}>
            {config.hero_subtitle}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-8">
            <Button 
              size="lg" 
              onClick={handleGetStarted}
              className={`px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl ${theme.primaryButton}`}
            >
              {config.hero_cta_text}
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            
            <Button 
              variant="outline" 
              size="lg"
              onClick={handleWatchDemo}
              className="px-8 py-4 text-lg font-semibold rounded-xl border-2 hover:bg-slate-50 transition-all duration-300"
            >
              <Play className="mr-2 w-5 h-5" />
              Watch Demo
            </Button>
          </div>
          
          <div className="mb-16">
            <HeroTestimonials theme={theme} />
          </div>
          
          <div className="relative max-w-5xl mx-auto">
            <div className="absolute inset-0 bg-gradient-to-t from-slate-50 to-transparent z-10 h-32 bottom-0" />
            <img 
              src="https://tcmkyzcbndmaqxfjvpfs.supabase.co/storage/v1/object/public/images/coachconnect%20dashboard.png"
              alt="Dashboard Preview"
              className="w-full rounded-2xl shadow-2xl border border-slate-200"
            />
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .font-handwriting {
          font-family: 'Kalam', 'Comic Sans MS', cursive;
          font-weight: 600;
          letter-spacing: 0.5px;
        }
        @import url('https://fonts.googleapis.com/css2?family=Kalam:wght@300;400;700&display=swap');

        .whiteboard-kanban-bg {
          background-color: #fdfdfd; /* Very subtle off-white for the board */
          background-image:
            linear-gradient(to right, rgba(0, 0, 0, 0.015) 1px, transparent 1px), /* Faint vertical lines */
            linear-gradient(to bottom, rgba(0, 0, 0, 0.015) 1px, transparent 1px); /* Faint horizontal lines */
          background-size: 25px 25px; /* Size of the grid cells, adjust for density */
        }
      `}</style>
    </section>
  );
}
