
import React from 'react';
import { Zap, Shield, Rocket, Users, BarChart, Puzzle } from 'lucide-react';

const defaultFeatures = [
  {
    icon: "Zap",
    title: "Lightning Fast",
    description: "Built for speed with clear scope, deliverables, and cancellation terms."
  },
  {
    icon: "Shield", 
    title: "Secure by Default",
    description: "Enterprise-grade security with end-to-end encryption and compliance."
  },
  {
    icon: "Rocket",
    title: "Scale Infinitely", 
    description: "Connect with likeminded people and grow exponentially faster."
  },
  {
    icon: "Users",
    title: "Trusted Reviews",
    description: "Signal quality, build reputation."
  },
  {
    icon: "BarChart",
    title: "Advanced Analytics",
    description: "Deep insights with comprehensive analytics."
  },
  {
    icon: "Puzzle",
    title: "Payments & credits",
    description: "Swap credits or stripe-powered payments."
  }
];

const iconMap = {
  Zap, Shield, Rocket, Users, BarChart, Puzzle
};

export default function FeaturesSection({ config, theme }) {
  const features = config.features?.length > 0 ? config.features : defaultFeatures;
  
  return (
    <section id="features-section" className="py-24 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${theme.textPrimary}`}>
            Powerful Features
          </h2>
          <p className={`text-xl leading-relaxed ${theme.textSecondary}`}>
            Everything you need to build, scale, and succeed in business and life.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon] || Zap;
            return (
              <div key={index} className="group">
                <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-slate-100">
                  <div className={`w-14 h-14 rounded-xl flex items-center justify-center mb-6 ${theme.featureIconBg}`}>
                    <Icon className={`w-7 h-7 ${theme.featureIcon}`} />
                  </div>
                  <h3 className={`text-xl font-bold mb-4 ${theme.textPrimary}`}>
                    {feature.title}
                  </h3>
                  <p className={`leading-relaxed ${theme.textSecondary}`}>
                    {feature.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
