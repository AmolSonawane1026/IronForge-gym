import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, Calendar, CheckCircle, Flame, Clock, BarChart } from 'lucide-react';
import { programs } from '../data';

const ProgramDetails: React.FC = () => {
  const { id } = useParams();
  const program = programs.find(p => p.id === Number(id));

  if (!program) {
    return <div className="pt-32 text-center text-white">Program not found. <Link to="/programs" className="text-brand-red">Back to Programs</Link></div>;
  }

  return (
    <div className="pt-20 min-h-screen bg-brand-dark">
      {/* Hero Section */}
      <div className="relative h-[60vh] overflow-hidden">
        <img src={program.image} alt={program.title} className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-brand-dark/60 to-transparent" />
        <div className="absolute bottom-0 left-0 w-full p-8 md:p-16 max-w-7xl mx-auto">
          <Link to="/programs" className="inline-flex items-center text-gray-300 hover:text-white mb-6 transition-colors font-bold uppercase tracking-wide text-sm">
            <ArrowLeft size={16} className="mr-2" /> Back to Programs
          </Link>
          <div className="flex items-center space-x-4 mb-4">
             <span className={`px-3 py-1 text-xs font-bold uppercase tracking-wide rounded ${
                program.difficulty === 'Advanced' ? 'bg-red-600 text-white' : 
                program.difficulty === 'Intermediate' ? 'bg-orange-500 text-black' : 
                'bg-green-500 text-black'
             }`}>
              {program.difficulty}
            </span>
            <span className="text-brand-red font-bold uppercase tracking-widest text-sm flex items-center">
              <Flame size={16} className="mr-1" /> Intensity: {program.intensity}
            </span>
          </div>
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white uppercase mb-4">{program.title}</h1>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 lg:grid-cols-3 gap-12">
        {/* Main Content */}
        <div className="lg:col-span-2">
          <h2 className="text-3xl font-heading font-bold text-white uppercase mb-6">Program Overview</h2>
          <p className="text-gray-300 text-lg leading-relaxed mb-10">
            {program.fullDescription}
          </p>

          <h3 className="text-2xl font-heading font-bold text-white uppercase mb-6">What You'll Master</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-12">
            {program.features.map((feature, index) => (
              <div key={index} className="flex items-center bg-neutral-900 p-4 rounded-lg border border-white/5">
                <CheckCircle className="text-brand-red mr-3" size={20} />
                <span className="text-white font-medium">{feature}</span>
              </div>
            ))}
          </div>

          <div className="bg-neutral-900 rounded-xl p-8 border border-white/5">
            <h3 className="text-2xl font-heading font-bold text-white uppercase mb-6 flex items-center">
               <Calendar className="mr-3 text-brand-red" /> Weekly Schedule
            </h3>
            <div className="space-y-3">
              {program.schedule.map((time, idx) => (
                <div key={idx} className="flex items-center justify-between border-b border-white/5 pb-3 last:border-0">
                  <span className="text-gray-300">{time.split(' ')[0]}</span>
                  <span className="text-white font-bold">{time.split(' ').slice(1).join(' ')}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-8">
           <div className="bg-neutral-900 p-8 rounded-xl border border-white/10 sticky top-24">
             <h3 className="text-xl font-heading font-bold text-white uppercase mb-6">Ready to Sweat?</h3>
             <ul className="space-y-4 mb-8 text-sm text-gray-400">
               <li className="flex items-start"><CheckCircle className="text-brand-red mr-2 mt-0.5 flex-shrink-0" size={16}/> Expert Coaching</li>
               <li className="flex items-start"><CheckCircle className="text-brand-red mr-2 mt-0.5 flex-shrink-0" size={16}/> Proven Results</li>
               <li className="flex items-start"><CheckCircle className="text-brand-red mr-2 mt-0.5 flex-shrink-0" size={16}/> Community Support</li>
             </ul>
             <Link to="/join" className="block w-full py-4 bg-brand-red hover:bg-red-700 text-white text-center font-heading font-bold uppercase tracking-wider transition-colors">
               Join This Class
             </Link>
             <p className="text-center text-xs text-gray-500 mt-4">Included in all Premium memberships</p>
           </div>
           
           <div className="bg-black p-6 rounded-xl border border-white/10">
              <h4 className="text-white font-heading font-bold uppercase mb-2">Need Gear?</h4>
              <p className="text-gray-400 text-sm mb-4">Visit our pro shop for wraps, belts, and apparel.</p>
              <button className="text-brand-red text-sm font-bold uppercase hover:text-white transition-colors">Visit Shop &rarr;</button>
           </div>
        </div>
      </div>
    </div>
  );
};

export default ProgramDetails;