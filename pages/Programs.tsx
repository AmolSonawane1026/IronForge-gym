import React from 'react';
import ProgramCard from '../components/ProgramCard';
import { programs } from '../data';

const Programs: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-brand-dark">
      <div className="bg-neutral-900 py-20 mb-12 border-b border-white/5 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1470&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white uppercase mb-4">Our Programs</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            From raw strength to fluid mobility, we offer a diverse range of training modalities designed to shatter your plateaus.
            Choose your path and dominate your goals.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-24">
        {/* Optional: Categories Filter could go here */}
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {programs.map(program => (
            <ProgramCard key={program.id} program={program} />
          ))}
        </div>
      </div>
    </div>
  );
};

export default Programs;