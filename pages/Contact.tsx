import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';

const Contact: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-brand-dark">
      <div className="bg-neutral-900 py-16 mb-12 border-b border-white/5">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-heading font-bold text-white uppercase mb-4">Get In Touch</h1>
          <p className="text-gray-400 max-w-2xl mx-auto">Have questions? Ready to start? Reach out to us.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-24 grid grid-cols-1 lg:grid-cols-2 gap-16">
        <div>
          <h2 className="text-3xl font-heading font-bold text-white uppercase mb-8">Contact Info</h2>
          <div className="space-y-6">
            <div className="flex items-start space-x-4">
              <div className="bg-brand-red p-3 rounded text-white"><MapPin size={24} /></div>
              <div>
                <h3 className="text-white font-bold uppercase">Location</h3>
                <p className="text-gray-400">123 Iron Street, Muscle Beach<br />Venice, CA 90210</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-brand-red p-3 rounded text-white"><Phone size={24} /></div>
              <div>
                <h3 className="text-white font-bold uppercase">Phone</h3>
                <p className="text-gray-400">+1 (555) 123-4567</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-brand-red p-3 rounded text-white"><Mail size={24} /></div>
              <div>
                <h3 className="text-white font-bold uppercase">Email</h3>
                <p className="text-gray-400">info@ironforge.com</p>
              </div>
            </div>
            <div className="flex items-start space-x-4">
              <div className="bg-brand-red p-3 rounded text-white"><Clock size={24} /></div>
              <div>
                <h3 className="text-white font-bold uppercase">Hours</h3>
                <p className="text-gray-400">Mon-Fri: 5am - 11pm<br />Sat-Sun: 7am - 9pm</p>
              </div>
            </div>
          </div>
        </div>

        <form className="bg-neutral-900 p-8 rounded-xl border border-white/10">
          <h2 className="text-2xl font-heading font-bold text-white uppercase mb-6">Send a Message</h2>
          <div className="space-y-4">
            <input type="text" placeholder="Name" className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none" />
            <input type="email" placeholder="Email" className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none" />
            <select className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none">
              <option>General Inquiry</option>
              <option>Membership</option>
              <option>Personal Training</option>
            </select>
            <textarea rows={4} placeholder="Message" className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none" />
            <button className="w-full bg-brand-red hover:bg-red-700 text-white font-heading font-bold uppercase py-3 tracking-wider transition-colors">
              Send Message
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Contact;