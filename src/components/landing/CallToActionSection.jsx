
import React from 'react';
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from 'lucide-react';

const handleGetStarted = () => {
  // Mock authentication flow - in real app this would redirect to actual OAuth
  const mockAuthFlow = () => {
    // Simulate OAuth redirect flow
    alert('🚀 Redirecting to authentication...\n\nChoose your preferred method:\n• Google OAuth\n• X (Twitter) OAuth\n\nThis is a mock flow for testing purposes.');
    
    // Simulate successful auth after delay
    setTimeout(() => {
      alert('✅ Authentication successful!\n\nWelcome to the platform! You would now be redirected to your dashboard.');
    }, 2000);
  };
  
  mockAuthFlow();
};

export default function CallToActionSection({ config, theme }) {
  return (
    <section className="py-24 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="relative max-w-5xl mx-auto bg-white border border-slate-200/80 rounded-3xl">
          
          <div className="absolute top-8 left-8 w-20 h-20 bg-[#ff9a26]/10 rounded-full blur-xl"></div>
          <div className="absolute bottom-8 right-8 w-32 h-32 bg-[#fbc587]/10 rounded-full blur-xl"></div>
          <div className="absolute top-1/2 left-1/4 w-2 h-2 bg-[#ff9a26] rounded-full animate-pulse"></div>
          <div className="absolute top-1/3 right-1/3 w-1 h-1 bg-black/50 rounded-full animate-pulse delay-1000"></div>
          
          <div className="relative text-center py-20 px-8 md:px-16">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-[#fbc587]/20 backdrop-blur-sm border border-[#ff9a26]/30 mb-8">
              <Sparkles className="w-4 h-4 text-[#ff9a26]" />
              <span className="text-sm font-medium text-[#ff9a26]">Ready to get started?</span>
            </div>
            
            <h2 className="text-4xl md:text-6xl font-bold text-slate-900 mb-6 leading-tight">
              Take The Easy Route.
              <br />
              <span className="bg-gradient-to-r from-blue-500 to-purple-500 bg-clip-text text-transparent">
                Grow With {config.site_name}!
              </span>
            </h2>
            
            <p className="text-xl text-slate-600 mb-12 max-w-2xl mx-auto leading-relaxed">
              “Traded my breathwork workshop for a sales script breakdown. Onboarded 2 clients in a week!” — Maya S., Wellness Coach
            </p>
            
            <div className="flex justify-center">
              <Button 
                size="lg" 
                onClick={handleGetStarted}
                className={`px-8 py-4 text-lg font-semibold rounded-xl transition-all duration-300 hover:scale-105 hover:shadow-xl ${theme.primaryButton}`}
              >
                {config.hero_cta_text || "Get Early Access"}
                <ArrowRight className="ml-2 w-5 h-5" />
              </Button>
            </div>
            
            <div className="mt-12 flex items-center justify-center gap-8 text-slate-500">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-sm">No credit card required</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full animate-pulse delay-500"></div>
                <span className="text-sm">Setup in 5 minutes</span>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-purple-400 rounded-full animate-pulse delay-1000"></div>
                <span className="text-sm">No extra charges. Ever.</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
