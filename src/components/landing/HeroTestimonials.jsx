import React, { useState } from 'react';
import { Star } from 'lucide-react';

const testimonials = [
  {
    name: "Sarah Chen",
    role: "Executive Coach & Program Designer",
    comment: "Smart matching and swap credits let me trade my leadership frameworks for sales coaching—and book paid sessions—without awkward DMs.",
    avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b5f1?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Marcus Rodriguez", 
    role: "Head Coach, High-Performance Teams",
    comment: "I swapped my coaching for my sister's, her admin time dropped by about 80%. I coach more and she learns as well.",
    avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Emily Johnson",
    role: "Career Coach & Workshop Facilitator",
    comment: "CoachConnect scales with my cohorts. Quality matches and reviews boosted my booking rate and kept my pipeline full.",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "David Kim",
    role: "Founder & Coach",
    comment: "Outstanding support. They found a perfect match in minutes with great credits and the expertise I desperatly needed.",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Lisa Wang",
    role: "Breathwork & Wellness Coach",
    comment: "Calendar, messaging, and exchanges connected instantly. I run swaps and paid sessions without leaving the app.",
    avatar: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "James Miller",
    role: "Business & Operations Coach",
    comment: "ROI in the first month—more referrals from coach-to-coach swaps and far fewer scheduling hassles.",
    avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Anna Kowalski",
    role: "Mindset Coach",
    comment: "Clean, intuitive interface with real power underneath—matching, clear agreements, and effortless follow-ups.",
    avatar: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face"
  }
];

export default function HeroTestimonials({ theme }) {
  const [hoveredIndex, setHoveredIndex] = useState(null);
  
  return (
    <div className="flex flex-col items-center gap-3">
      <div className="flex items-center gap-3">
        {/* Avatar Stack */}
        <div className="flex -space-x-2">
          {testimonials.slice(0, 5).map((testimonial, index) => (
            <div
              key={index}
              className="relative group cursor-pointer"
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              <img
                src={testimonial.avatar}
                alt={testimonial.name}
                className="w-8 h-8 rounded-full border-2 border-white shadow-md transition-all duration-300 hover:scale-110 hover:z-10 hover:shadow-lg"
              />
              
              {/* Hover Tooltip */}
              {hoveredIndex === index && (
                <div className="absolute bottom-12 left-1/2 -translate-x-1/2 bg-slate-900/95 backdrop-blur-sm text-white p-3 rounded-lg shadow-xl min-w-64 z-50 animate-in fade-in slide-in-from-bottom-2 duration-200">
                  <div className="flex items-start gap-2">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-8 h-8 rounded-full flex-shrink-0"
                    />
                    <div>
                      <div className="font-semibold text-white text-sm mb-1">{testimonial.name}</div>
                      <div className="text-slate-400 text-xs mb-2">{testimonial.role}</div>
                      <p className="text-slate-200 text-xs leading-relaxed">"{testimonial.comment}"</p>
                    </div>
                  </div>
                  
                  {/* Arrow */}
                  <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-6 border-r-6 border-t-6 border-transparent border-t-slate-900/95"></div>
                </div>
              )}
            </div>
          ))}
          
          {/* More indicator */}
          <div className="w-8 h-8 rounded-full bg-slate-200 border-2 border-white shadow-md flex items-center justify-center">
            <span className="text-xs font-semibold text-slate-600">+{testimonials.length - 5}</span>
          </div>
        </div>
        
        {/* Rating and Text */}
        <div className="flex items-center gap-2">
          <div className="flex gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-yellow-400 text-yellow-400" />
            ))}
          </div>
          <span className={`text-sm font-medium ${theme.textSecondary}`}>
            Loved by 147+ creators
          </span>
        </div>
      </div>
    </div>
  );
}