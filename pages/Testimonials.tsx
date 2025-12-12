import React from 'react';
import { Quote, Star } from 'lucide-react';
import { Testimonial } from '../types';

const testimonials: Testimonial[] = [
  { id: 1, name: "Marcus Johnson", role: "Member since 2023", content: "IronForge changed my life. The equipment is top-tier, but the community is what keeps me coming back every single day.", rating: 5 },
  { id: 2, name: "Emily Blunt", role: "Yoga Enthusiast", content: "I've been to many gyms, but none compare to the atmosphere here. It's raw, it's real, and it pushes you to be better.", rating: 5 },
  { id: 3, name: "John Doe", role: "Bodybuilder", content: "Best free weights section in the city. Plenty of racks, no waiting, just serious lifting.", rating: 4 },
];

const Testimonials: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-brand-dark">
      <div className="bg-neutral-900 py-16 mb-12 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-white uppercase mb-4">Success Stories</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {testimonials.map(t => (
          <div key={t.id} className="bg-neutral-900 p-8 rounded-xl border border-white/5 relative">
            <Quote className="absolute top-8 right-8 text-brand-red opacity-20 h-12 w-12" />
            <div className="flex space-x-1 mb-6 text-brand-red">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={20} fill={i < t.rating ? "currentColor" : "none"} className={i < t.rating ? "" : "text-gray-700"} />
              ))}
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed italic">"{t.content}"</p>
            <div>
              <h4 className="font-heading font-bold text-white uppercase tracking-wide">{t.name}</h4>
              <span className="text-gray-500 text-sm">{t.role}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Testimonials;