import React, { useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

const plansData = [
  {
    name: "Starter",
    yearlyPrice: 99,
    lifetimePrice: 199,
    features: ["Create profile", "Basic matching", "2 swaps/month", "Standard analytics"],
    popular: false,
    freeTrial: true
  },
  {
    name: "Professional", 
    yearlyPrice: 199,
    lifetimePrice: 399,
    features: ["All in Starter", "Unlimited swaps", "Advanced matching", "Premium analytics", "Priority listing", "Priority support"],
    popular: true,
    freeTrial: true
  }
];

export default function PricingSection({ config, theme }) {
  const [isLifetime, setIsLifetime] = useState(false);
  // Simplified to use local data structure to accommodate yearly/lifetime model
  const plans = plansData;

  const getPrice = (plan) => {
    return isLifetime ? `$${plan.lifetimePrice}` : `$${plan.yearlyPrice}`;
  };

  const handleGetStarted = (planName) => {
    const mockPlanSelection = () => {
      alert(`🎯 Starting with ${planName} plan!\n\nChoose authentication method:\n• Google OAuth\n• X (Twitter) OAuth\n\nAfter sign-up, you'll be set up with the ${planName} plan.`);
      
      setTimeout(() => {
        alert(`🚀 Welcome to ${planName}!\n\nYour account is ready. You now have access to all ${planName} features.`);
      }, 2000);
    };
    
    mockPlanSelection();
  };
  
  return (
    <section id="pricing-section" className="py-24 bg-transparent">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${theme.textPrimary}`}>
            Simple, Transparent Pricing
          </h2>
          <p className={`text-xl leading-relaxed mb-8 ${theme.textSecondary}`}>
            Choose the plan that's right for your needs. All plans include our core features.
          </p>
          
          {/* Billing Toggle */}
          <div className="flex items-center justify-center gap-4 mb-12">
            <Label htmlFor="billing-toggle" className={`text-lg ${!isLifetime ? theme.textPrimary : theme.textSecondary}`}>
              Yearly
            </Label>
            <div className="relative">
              <Switch
                id="billing-toggle"
                checked={isLifetime}
                onCheckedChange={setIsLifetime}
                className="data-[state=checked]:bg-[#ff9a26]"
              />
            </div>
            <Label htmlFor="billing-toggle" className={`text-lg ${isLifetime ? theme.textPrimary : theme.textSecondary}`}>
              Lifetime
            </Label>
          </div>
        </div>
        
        <div className="flex justify-center">
          <div className="flex flex-wrap justify-center gap-8 w-full max-w-6xl">
            {plans.map((plan, index) => {
              return (
                <div key={index} className={`relative group w-full max-w-sm ${plan.popular ? 'scale-105' : ''}`}>
                  {plan.popular && (
                    <Badge className="absolute -top-4 left-1/2 -translate-x-1/2 bg-[#ff9a26] text-white px-4 py-1">
                      Most Popular
                    </Badge>
                  )}
                  
                  <div className={`bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border h-full flex flex-col ${
                    plan.popular ? 'border-2 border-[#ff9a26]' : 'border-slate-100'
                  }`}>
                    <div className="text-center mb-8">
                      <h3 className={`text-2xl font-bold mb-4 ${theme.textPrimary}`}>
                        {plan.name}
                      </h3>
                      <div className="mb-6">
                        <span className={`text-5xl font-bold ${theme.textPrimary}`}>
                          {getPrice(plan)}
                        </span>
                        <span className={`text-lg ${theme.textSecondary}`}>
                          {isLifetime ? '/one-time' : '/year'}
                        </span>
                      </div>
                      
                      {plan.freeTrial && (
                        <div className="relative mb-4">
                          <div className="inline-block bg-[#fbc587]/20 text-[#ff9a26] px-2 py-1 rounded-md text-xs font-handwriting transform -rotate-2 border border-[#ff9a26]/30 shadow-sm">
                            2 weeks free trial ✨
                          </div>
                        </div>
                      )}
                    </div>
                    
                    <ul className="space-y-4 mb-8">
                      {plan.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-start gap-3">
                          <Check className={`w-5 h-5 mt-0.5 text-[#ff9a26] flex-shrink-0`} />
                          <span className={theme.textSecondary}>{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <div className="mt-auto">
                      <Button 
                        onClick={() => handleGetStarted(plan.name)}
                        className={`w-full py-3 rounded-xl font-semibold transition-all duration-300 hover:scale-105 ${
                          plan.popular ? 'bg-[#ff9a26] hover:bg-[#fbc587] text-white' : 'bg-white text-slate-900 border-2 border-slate-200 hover:bg-slate-50'
                        }`}
                      >
                        {plan.freeTrial ? 'Start Free Trial' : 'Get Started'}
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <style jsx>{`
        .font-handwriting {
          font-family: 'Kalam', 'Comic Sans MS', cursive;
          font-weight: 400;
          letter-spacing: 0.5px;
        }
        @import url('https://fonts.googleapis.com/css2?family=Kalam:wght@300;400;700&display=swap');
      `}</style>
    </section>
  );
}