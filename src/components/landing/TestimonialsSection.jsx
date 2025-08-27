
import React from 'react';
import { Star } from 'lucide-react';

const defaultTestimonials = [
  {
    name: "Sarah Chen",
    role: "Executive Coach & Program Designer",
    content: "Smart matching and swap credits let me trade my leadership frameworks for sales coaching—and book paid sessions—without awkward DMs.",
    avatar_url: "https://images.unsplash.com/photo-1494790108755-2616b612b5f1?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Marcus Rodriguez", 
    role: "Head Coach, High-Performance Teams",
    content: "I swapped my coaching for my sister's, her admin time dropped by about 80%. I coach more and she learns as well.",
    avatar_url: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Emily Johnson",
    role: "Career Coach & Workshop Facilitator",
    content: "CoachConnect scales with my cohorts. Quality matches and reviews boosted my booking rate and kept my pipeline full.",
    avatar_url: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "David Kim",
    role: "Founder & Coach",
    content: "Outstanding support. They found a perfect match in minutes with great credits and the expertise I desperatly needed.",
    avatar_url: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Lisa Wang",
    role: "Breathwork & Wellness Coach",
    content: "Calendar, messaging, and exchanges connected instantly. I run swaps and paid sessions without leaving the app.",
    avatar_url: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "James Miller",
    role: "Business & Operations Coach",
    content: "ROI in the first month—more referrals from coach-to-coach swaps and far fewer scheduling hassles.",
    avatar_url: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Anna Kowalski",
    role: "Mindset Coach",
    content: "Clean, intuitive interface with real power underneath—matching, clear agreements, and effortless follow-ups.",
    avatar_url: "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Tom Anderson",
    role: "Startup Coach & Co-founder",
    content: "As a small team, we needed leverage. CoachConnect gave us a bench of specialists and partners we trust.",
    avatar_url: "https://images.unsplash.com/photo-1560250097-0b93528c311a?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Rachel Torres",
    role: "Program Director, Coach Ops",
    content: "Privacy, verification, and clear agreements are built in. I finally sleep at night.",
    avatar_url: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=150&h=150&fit=crop&crop=face"
  },
  {
    name: "Michael Brown",
    role: "Systems & Productivity Coach",
    content: "Expectations are crystal clear and sessions are smooth—my workflows clicked on day one.",
    avatar_url: "https://images.unsplash.com/photo-1519244703995-f4e0f30006d5?w=150&h=150&fit=crop&crop=face"
  }
];

export default function TestimonialsSection({ config, theme }) {
  const testimonials = config.testimonials?.length > 0 ? config.testimonials : defaultTestimonials;
  
  // Create many duplicates to ensure seamless loop and full screen coverage
  const duplicatedTestimonials = [
    ...testimonials, 
    ...testimonials, 
    ...testimonials, 
    ...testimonials,
    ...testimonials
  ];
  
  return (
    <section className="py-24 overflow-hidden bg-slate-50">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-20">
          <h2 className={`text-4xl md:text-5xl font-bold mb-6 ${theme.textPrimary}`}>
            Loved by Professionals Worldwide
          </h2>
          <p className={`text-xl leading-relaxed ${theme.textSecondary}`}>
            Join 147+ specialists that trust us with their success.
          </p>
        </div>
        
        {/* Scrolling Carousel */}
        <div className="relative">
          <div 
            className="flex gap-6"
            style={{
              animation: 'scroll-left 100s linear infinite',
              width: 'max-content'
            }}
          >
            {duplicatedTestimonials.map((testimonial, index) => (
              <div key={index} className="flex-shrink-0 w-96">
                <div className="bg-white p-8 rounded-2xl shadow-sm hover:shadow-xl transition-all duration-300 border border-slate-100 h-full">
                  <div className="flex gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  
                  <blockquote className={`text-lg mb-8 leading-relaxed ${theme.textSecondary}`}>
                    "{testimonial.content}"
                  </blockquote>
                  
                  <div className="flex items-center gap-4">
                    <img 
                      src={testimonial.avatar_url}
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <div className={`font-semibold ${theme.textPrimary}`}>
                        {testimonial.name}
                      </div>
                      <div className={`text-sm ${theme.textSecondary}`}>
                        {testimonial.role}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style jsx>{`
        @keyframes scroll-left {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-20%);
          }
        }
      `}</style>
    </section>
  );
}
