import React from 'react';

export default function InfoSection({ badge, title, description, subFeatures, children, direction = 'right', theme }) {
  const layoutClasses = direction === 'right' ? 'lg:flex-row' : 'lg:flex-row-reverse';
  
  return (
    <section className="py-24 bg-transparent">
      <div className="container mx-auto px-6">
        <div className={`flex flex-col ${layoutClasses} items-center gap-16 mb-20`}>
          <div className="lg:w-1/2 text-center lg:text-left">
            <div className={`inline-flex items-center gap-2 px-4 py-2 rounded-full mb-8 bg-[#fbc587]/20 border border-[#ff9a26]/30`}>
              <span className="text-[#ff9a26]">{badge.icon}</span>
              <span className={`text-sm font-semibold text-[#ff9a26]`}>{badge.text}</span>
            </div>
            <h2 className={`text-4xl md:text-5xl font-bold mb-6 leading-tight ${theme.textPrimary}`}>
              {title}
            </h2>
            <p className={`text-xl leading-relaxed max-w-lg ${theme.textSecondary} mx-auto lg:mx-0`}>
              {description}
            </p>
          </div>
          <div className="lg:w-1/2">
            {children}
          </div>
        </div>
        
        <div className="grid md:grid-cols-3 gap-8 pt-12 border-t border-slate-200">
          {subFeatures.map((feature, index) => (
            <div key={index}>
              <h4 className={`font-semibold mb-2 text-lg ${theme.textPrimary}`}>{feature.title}</h4>
              <p className={theme.textSecondary}>{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}