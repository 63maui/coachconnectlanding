
import React, { useState, useEffect } from "react";
import { LandingPageConfig } from "@/api/entities";
import NavigationBar from "../components/landing/NavigationBar";
import HeroSection from "../components/landing/HeroSection";
import TestimonialsSection from "../components/landing/TestimonialsSection";
import FeaturesSection from "../components/landing/FeaturesSection";
import PricingSection from "../components/landing/PricingSection";
import FooterSection from "../components/landing/FooterSection";
import InfoSection from "../components/landing/InfoSection";
import SchedulerMockup from "../components/landing/SchedulerMockup";
import AnalyticsMockup from "../components/landing/AnalyticsMockup";
import CreatorsSection from "../components/landing/CreatorsSection";
import CallToActionSection from "../components/landing/CallToActionSection";
import { getTheme } from "../components/themes/ThemeProvider";
import { Calendar, BarChart2 } from "lucide-react";

export default function LandingPage() {
  const [config, setConfig] = useState(null);
  const [theme, setTheme] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    loadConfig();
  }, []);

  const loadConfig = async () => {
    try {
      const configs = await LandingPageConfig.list();
      const currentConfig = configs[0] || {
        site_name: "SuperX",
        hero_title: "Build Something Amazing", 
        hero_subtitle: "The most powerful platform to create and scale your business with cutting-edge technology.",
        hero_cta_text: "Get Started Free",
        theme_style: "modern",
        primary_color: "#1e40af",
        secondary_color: "#3b82f6",
        features: [],
        testimonials: [],
        pricing_plans: []
      };
      
      setConfig(currentConfig);
      setTheme(getTheme(currentConfig.theme_style, currentConfig));
      setError(null);
    } catch (error) {
      console.error("Error loading config:", error);
      // Fallback config
      const fallbackConfig = {
        site_name: "SuperX",
        hero_title: "Build Something Amazing",
        hero_subtitle: "The most powerful platform to create and scale your business with cutting-edge technology.",
        hero_cta_text: "Get Started Free",
        theme_style: "modern",
        features: [],
        testimonials: [],
        pricing_plans: []
      };
      setConfig(fallbackConfig);
      setTheme(getTheme("modern"));
      setError("Using default configuration due to loading error.");
    }
  };

  if (!config || !theme) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-cyan-50 flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-blue-600 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-slate-600">Loading your beautiful landing page...</p>
        </div>
      </div>
    );
  }

  const schedulerInfo = {
    badge: { text: 'Next-Gen Networking', icon: <Calendar className="w-4 h-4" /> },
    title: 'Find the perfect match. For yourself, or your loved ones.',
    description: 'The first of it`s kind, our platform let you exchange expertise to help you or your spouse, your mum, your sibling or your best friend!',
    subFeatures: [
      { title: 'Audience Insights', description: 'Learns what your peers can offer and need.' },
      { title: 'Elite Support, Unlocked', description: 'Build a supporting system, without the grind.' },
      { title: 'Smart matching across niches', description: 'Declare your Offerings & Seeking; our engine suggests high-fit peers and collabs.' },
    ],
  };

  const analyticsInfo = {
    badge: { text: 'Advanced Tools', icon: <BarChart2 className="w-4 h-4" /> },
    title: 'Boost your growth. Instantly.',
    description: 'Get deep insights into your performance with a comprehensive suite of analytics data. See what`s working, and make data-driven decisions.',
    subFeatures: [
      { title: 'Performance Tracking', description: 'Monitor key metrics in real-time.' },
      { title: 'Built-in networking & chat', description: 'Know your peers better than ever.' },
      { title: 'Trust & quality signals', description: 'Verified profiles, endorsements, reviews.' },
    ],
  };

  return (
    <div className="min-h-screen relative bg-white">
      {error && (
        <div className="fixed top-4 right-4 bg-yellow-50 border border-yellow-200 rounded-lg p-3 z-50">
          <p className="text-yellow-700 text-sm">{error}</p>
        </div>
      )}
      
      {/* Content */}
      <div className="relative z-10">
        <NavigationBar config={config} theme={theme} />
        <HeroSection config={config} theme={theme} />
        <TestimonialsSection config={config} theme={theme} />
        <FeaturesSection config={config} theme={theme} />
        <InfoSection {...schedulerInfo} theme={theme} direction="right">
          <SchedulerMockup />
        </InfoSection>
        <InfoSection {...analyticsInfo} theme={theme} direction="left">
          <AnalyticsMockup />
        </InfoSection>
        <PricingSection config={config} theme={theme} />
        <CreatorsSection />
        <CallToActionSection config={config} theme={theme} />
        <FooterSection config={config} theme={theme} />
      </div>
    </div>
  );
}
