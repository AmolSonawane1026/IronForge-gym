import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Program } from '../types';

interface ProgramCardProps {
  program: Program;
}

const ProgramCard: React.FC<ProgramCardProps> = ({ program }) => {
  return (
    <div className="group relative overflow-hidden rounded-xl bg-neutral-900 border border-white/5 flex flex-col h-full">
      <div className="aspect-[4/5] md:aspect-[3/4] overflow-hidden relative">
        <img 
          src={program.image} 
          alt={program.title} 
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-90" />
        
        {/* Difficulty Badge */}
        <div className="absolute top-4 right-4">
             <span className={`inline-block px-3 py-1 text-xs font-bold uppercase tracking-wide rounded ${
                program.difficulty === 'Advanced' ? 'bg-red-600 text-white' : 
                program.difficulty === 'Intermediate' ? 'bg-orange-500 text-black' : 
                'bg-green-500 text-black'
             }`}>
              {program.difficulty}
            </span>
        </div>
      </div>
      
      <div className="absolute bottom-0 left-0 w-full p-6 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
        <h3 className="text-2xl font-heading font-bold text-white mb-2 uppercase">{program.title}</h3>
        <p className="text-gray-300 text-sm mb-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 line-clamp-2">
          {program.shortDescription}
        </p>
        <Link to={`/programs/${program.id}`} className="flex items-center space-x-2 text-brand-red font-bold uppercase text-sm tracking-wide group-hover:text-white transition-colors">
          <span>View Details</span>
          <ArrowRight size={16} />
        </Link>
      </div>
    </div>
  );
};

export default ProgramCard;