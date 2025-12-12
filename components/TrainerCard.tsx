import React from 'react';
import { Instagram, Twitter, Linkedin } from 'lucide-react';
import { Trainer } from '../types';

interface TrainerCardProps {
  trainer: Trainer;
}

const TrainerCard: React.FC<TrainerCardProps> = ({ trainer }) => {
  return (
    <div className="group bg-neutral-900 rounded-lg overflow-hidden border border-white/5 hover:border-brand-red/50 transition-colors duration-300">
      <div className="relative aspect-square overflow-hidden">
        <img 
          src={trainer.image} 
          alt={trainer.name} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105 filter grayscale group-hover:grayscale-0"
        />
        {/* Social Overlay */}
        <div className="absolute inset-0 bg-brand-red/80 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-4">
          <a href="#" className="p-2 bg-white text-brand-red rounded-full hover:bg-black hover:text-white transition-colors"><Instagram size={20} /></a>
          <a href="#" className="p-2 bg-white text-brand-red rounded-full hover:bg-black hover:text-white transition-colors"><Twitter size={20} /></a>
          <a href="#" className="p-2 bg-white text-brand-red rounded-full hover:bg-black hover:text-white transition-colors"><Linkedin size={20} /></a>
        </div>
      </div>
      <div className="p-6 text-center">
        <h3 className="text-xl font-heading font-bold text-white uppercase tracking-wide">{trainer.name}</h3>
        <p className="text-brand-red text-sm font-medium mt-1 uppercase">{trainer.specialty}</p>
      </div>
    </div>
  );
};

export default TrainerCard;