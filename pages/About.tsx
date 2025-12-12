import React from 'react';

const About: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-brand-dark">
      <div className="relative py-24 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src="https://images.unsplash.com/photo-1517963879433-6ad2b056d712?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover opacity-20" alt="Gym Interior" />
          <div className="absolute inset-0 bg-gradient-to-b from-brand-dark/50 to-brand-dark" />
        </div>
        <div className="relative z-10 text-center px-4">
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white uppercase mb-6">About IronForge</h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto font-light">
            More than a gym. We are a sanctuary for those who refuse to be average.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-heading font-bold text-white uppercase mb-6">Our Story</h2>
          <div className="space-y-4 text-gray-400">
            <p>
              Founded in 2024, IronForge was built on a simple principle: Quality over quantity. We tired of overcrowding, broken equipment, and lack of guidance in commercial gyms.
            </p>
            <p>
              We built a facility where serious athletes and dedicated beginners alike could find the tools, coaching, and environment needed to transcend their limits.
            </p>
            <p>
              Our facility spans 20,000 sq ft, equipped with elite-tier racks, platforms, machines, and a recovery zone that rivals professional sports teams.
            </p>
          </div>
        </div>
        <div className="relative h-96 rounded-xl overflow-hidden border border-white/10">
          <img src="https://images.unsplash.com/photo-1570829460005-c840387bb1ca?q=80&w=2070&auto=format&fit=crop" className="w-full h-full object-cover" alt="Gym Floor" />
        </div>
      </div>

       <div className="bg-neutral-900 py-16">
        <div className="max-w-7xl mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
                {[
                    { number: "20K+", label: "Sq Ft Facility" },
                    { number: "50+", label: "Expert Trainers" },
                    { number: "100+", label: "Weekly Classes" },
                    { number: "2K+", label: "Happy Members" }
                ].map((stat, i) => (
                    <div key={i} className="p-4">
                        <div className="text-4xl md:text-5xl font-heading font-bold text-brand-red mb-2">{stat.number}</div>
                        <div className="text-white uppercase tracking-wider text-sm">{stat.label}</div>
                    </div>
                ))}
            </div>
        </div>
      </div>
    </div>
  );
};

export default About;