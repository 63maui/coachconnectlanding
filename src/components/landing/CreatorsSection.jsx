
import React from 'react';
import { X } from 'lucide-react';

const creators = [
    { name: 'Jorge Shah', avatar: 'https://i.pravatar.cc/40?u=1', comment: 'Booked targeted sessions in areas I`m not expert in (sales scripts, pricing). One swap saved me weeks.' },
    { name: 'Gaurang Rausell', avatar: 'https://i.pravatar.cc/40?u=2', comment: 'Started with pro bono—two clients referred paying friends within 2 weeks.' },
    { name: 'Daveyon Garg', avatar: 'https://i.pravatar.cc/40?u=3', comment: 'Best marketing tactic I`ve tried. Warm intros and reviews beat ads every time.' },
    { name: 'Cristina Bari', avatar: 'https://i.pravatar.cc/40?u=4', comment: 'Swapped my business coaching for a coding mentorship—my husband shipped her first React app.' },
    { name: 'Chien Palacious', avatar: 'https://i.pravatar.cc/40?u=5', comment: 'Exchanged biz coaching for life coaching that supported my mum through a tough depressive patch. Grateful.' },
    { name: 'Harish Mayne', avatar: 'https://i.pravatar.cc/40?u=6', comment: 'My network 10x in a month—collabs, podcast invites, and speaking gigs rolled in.' },
    { name: 'Sarah Hamm', avatar: 'https://i.pravatar.cc/40?u=7', comment: 'Closed skill gaps fast—brand messaging and offer design done in one week of swaps.' },
    { name: 'Jon Gorg', avatar: 'https://i.pravatar.cc/40?u=8', comment: 'Swap credits remove awkward money talks—clear scope, fair value, zero admin headaches.' },
    { name: 'Thibault Louis', avatar: 'https://i.pravatar.cc/40?u=9', comment: 'Found an accountability partner here and doubled my session completion rate.' },
    { name: 'Fernando Tran', avatar: 'https://i.pravatar.cc/40?u=15', comment: 'Built a micro-mastermind—shared templates, passed clients, steady pipeline at last.' },
    { name: 'Tony Fisher', avatar: 'https://i.pravatar.cc/40?u=11', comment: 'Stacked testimonials from fellow coaches I helped and confidently raised my rates.' },
    { name: 'Dev Liston ✨', avatar: 'https://i.pravatar.cc/40?u=12', comment: 'Cross-timezone bookings were seamless—calendar, video, and payments just worked.' },
];

const CreatorCard = ({ creator }) => (
    <div className="bg-white border border-slate-200 rounded-2xl p-4 w-80 flex-shrink-0 shadow-lg">
        <div className="flex justify-between items-center mb-3">
            <div className="flex items-center gap-3">
                <img src={creator.avatar} alt={creator.name} className="w-8 h-8 rounded-full" />
                <span className="font-semibold text-slate-800">{creator.name}</span>
            </div>
            <X className="w-5 h-5 text-slate-500" />
        </div>
        <p className="text-slate-600 leading-snug">{creator.comment}</p>
    </div>
);

const Marquee = ({ children, direction = 'left', speed = 'fast' }) => {
    const duration = speed === 'fast' ? '30s' : '60s';
    const animationClass = direction === 'left' ? 'animate-scroll-left' : 'animate-scroll-right';
    return (
        <div className={`flex gap-6 ${animationClass}`} style={{ animationDuration: duration }}>
            {children}
        </div>
    );
};

export default function CreatorsSection() {
    return (
        <section className="py-24 bg-transparent overflow-hidden">
             <style jsx>{`
                @keyframes scroll-left {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                @keyframes scroll-right {
                    0% { transform: translateX(-50%); }
                    100% { transform: translateX(0); }
                }
                .animate-scroll-left {
                    animation: scroll-left linear infinite;
                }
                .animate-scroll-right {
                    animation: scroll-right linear infinite;
                }
            `}</style>
            <div className="container mx-auto px-6">
                <div className="text-center max-w-2xl mx-auto mb-16">
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        Trusted by the Experts You Follow
                    </h2>
                    <p className="text-xl leading-relaxed text-slate-600">
                        We've helped over 147 professionals connect and grrow together. CoachConnect is the most advanced service-exchange platform yet.
                    </p>
                </div>
                <div className="space-y-6">
                    {/* Row 1: Right to Left */}
                    <div className="w-full overflow-hidden">
                        <Marquee direction="left" speed="fast">
                            {[...creators, ...creators].map((creator, index) => (
                                <CreatorCard key={`r1-${index}`} creator={creator} />
                            ))}
                        </Marquee>
                    </div>
                    {/* Row 2: Left to Right */}
                    <div className="w-full overflow-hidden">
                        <Marquee direction="right" speed="fast">
                            {[...creators.slice().reverse(), ...creators.slice().reverse()].map((creator, index) => (
                                <CreatorCard key={`r2-${index}`} creator={creator} />
                            ))}
                        </Marquee>
                    </div>
                    {/* Row 3: Right to Left */}
                    <div className="w-full overflow-hidden">
                         <Marquee direction="left" speed="fast">
                            {[...creators.slice(4), ...creators.slice(0,4), ...creators.slice(4), ...creators.slice(0,4)].map((creator, index) => (
                                <CreatorCard key={`r3-${index}`} creator={creator} />
                            ))}
                        </Marquee>
                    </div>
                </div>
            </div>
        </section>
    );
}
