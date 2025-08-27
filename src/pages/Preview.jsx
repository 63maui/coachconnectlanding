
import React, { useState, useEffect } from "react";
import { LandingPageConfig } from "@/api/entities";
import { Link } from "react-router-dom";
import { createPageUrl } from "@/utils";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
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
import CallToActionSection from "../components/landing/CallToActionSection"; // Added import
import { getTheme } from "../components/themes/ThemeProvider";
import { Calendar, BarChart2 } from "lucide-react";

export default function Preview() {
  const [config, setConfig] = useState(null);
  const [theme, setTheme] = useState(null);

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
        theme_style: "modern"
      };
      
      setConfig(currentConfig);
      setTheme(getTheme(currentConfig.theme_style, currentConfig));
    } catch (error) {
      console.error("Error loading config:", error);
    }
  };

  if (!config || !theme) {
    return <div className="min-h-screen bg-slate-50 flex items-center justify-center">Loading...</div>;
  }
  
  const schedulerInfo = {
    badge: { text: 'Next-Gen Scheduler', icon: <Calendar className="w-4 h-4" /> },
    title: 'Post at the perfect time. Every time.',
    description: 'Our platform doesn\'t just let you schedule posts, it knows when to post them. Smart, data-backed timing for maximum reach.',
    subFeatures: [
      { title: 'Audience Insights', description: 'Learns when your followers are most active.' },
      { title: 'Consistency, Unlocked', description: 'Build a posting habit without the grind.' },
      { title: 'Content Calendar', description: 'See your week at a glance.' },
    ],
  };

  const analyticsInfo = {
    badge: { text: 'Advanced Analytics', icon: <BarChart2 className="w-4 h-4" /> },
    title: 'Understand your growth. Instantly.',
    description: 'Get deep insights into your performance with a comprehensive suite of analytics tools. Track what matters, and make data-driven decisions.',
    subFeatures: [
      { title: 'Performance Tracking', description: 'Monitor key metrics in real-time.' },
      { title: 'Audience Demographics', description: 'Know your audience better than ever.' },
      { title: 'Custom Reports', description: 'Generate beautiful, shareable reports.' },
    ],
  };

  return (
    <div className="min-h-screen relative">
      {/* Back to Dashboard Button */}
      <div className="fixed top-4 left-4 z-50">
        <Link to={createPageUrl("Dashboard")}>
          <Button variant="outline" className="bg-white/80 backdrop-blur-sm shadow-lg">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
        </Link>
      </div>

      {/* Glassmorphism Background */}
      <div className="fixed inset-0 bg-gradient-to-br from-indigo-50 via-white to-cyan-50">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-100/20 via-purple-50/10 to-cyan-100/30"></div>
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-200/20 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/4 w-80 h-80 bg-purple-200/15 rounded-full blur-3xl"></div>
        <div className="absolute bottom-1/4 left-1/3 w-64 h-64 bg-cyan-200/20 rounded-full blur-3xl"></div>
      </div>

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
