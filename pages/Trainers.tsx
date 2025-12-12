import React from 'react';
import { Link } from 'react-router-dom';
import TrainerCard from '../components/TrainerCard';
import { trainers } from '../data';

const Trainers: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-brand-dark">
      <div className="bg-neutral-900 py-20 mb-12 border-b border-white/5 relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1599058945522-28d584b6f0ff?q=80&w=1469&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white uppercase mb-4">Elite Coaches</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">
            Train with the industry's best. Our coaches are not just instructors; they are mentors dedicated to pushing your limits and unlocking your true potential.
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {trainers.map(trainer => (
            <TrainerCard key={trainer.id} trainer={trainer} />
          ))}
        </div>

        {/* Join the Team Section */}
        <div className="mt-24 bg-neutral-900 rounded-2xl p-12 border border-white/5 text-center relative overflow-hidden">
             <div className="absolute top-0 right-0 w-64 h-64 bg-brand-red blur-[100px] opacity-20 rounded-full" />
             <h2 className="text-3xl font-heading font-bold text-white uppercase mb-4 relative z-10">Are You An Elite Coach?</h2>
             <p className="text-gray-400 max-w-2xl mx-auto mb-8 relative z-10">
               We are always looking for world-class talent to join our roster. If you have the passion, experience, and drive to forge champions, we want to hear from you.
             </p>
             <Link to="/contact" className="relative z-10 inline-block bg-white text-black hover:bg-gray-200 font-heading font-bold uppercase px-8 py-3 tracking-wider transition-colors">
               Apply Now
             </Link>
        </div>
      </div>
    </div>
  );
};

export default Trainers;