import React, { useState } from 'react';

const Join: React.FC = () => {
  const [step, setStep] = useState(1);

  return (
    <div className="pt-20 min-h-screen bg-brand-dark flex items-center justify-center px-4 py-12">
      <div className="w-full max-w-2xl bg-neutral-900 border border-white/10 p-8 md:p-12 rounded-2xl shadow-2xl">
        <div className="text-center mb-10">
          <h1 className="text-3xl md:text-4xl font-heading font-bold text-white uppercase mb-2">Become A Member</h1>
          <p className="text-gray-400">Step {step} of 2</p>
          <div className="w-full h-1 bg-gray-800 mt-4 rounded-full overflow-hidden">
            <div className={`h-full bg-brand-red transition-all duration-500 ${step === 1 ? 'w-1/2' : 'w-full'}`} />
          </div>
        </div>

        {step === 1 ? (
          <form onSubmit={(e) => { e.preventDefault(); setStep(2); }}>
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 uppercase">First Name</label>
                  <input type="text" required className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none transition-colors" placeholder="John" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2 uppercase">Last Name</label>
                  <input type="text" required className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none transition-colors" placeholder="Doe" />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 uppercase">Email Address</label>
                <input type="email" required className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none transition-colors" placeholder="john@example.com" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 uppercase">Phone Number</label>
                <input type="tel" required className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none transition-colors" placeholder="(555) 123-4567" />
              </div>
              
              <button type="submit" className="w-full bg-brand-red hover:bg-red-700 text-white font-heading font-bold uppercase py-4 tracking-wider transition-colors">
                Next Step
              </button>
            </div>
          </form>
        ) : (
          <form onSubmit={(e) => { e.preventDefault(); alert("Welcome to the family!"); }}>
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2 uppercase">Select Plan</label>
                <select className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none transition-colors">
                  <option>Monthly Pro - $89/mo</option>
                  <option>Annual Elite - $899/yr</option>
                  <option>Day Pass - $25</option>
                </select>
              </div>
              <div>
                 <label className="block text-sm font-medium text-gray-400 mb-2 uppercase">Card Number</label>
                 <input type="text" placeholder="0000 0000 0000 0000" className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none transition-colors" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                 <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2 uppercase">Expiry</label>
                    <input type="text" placeholder="MM/YY" className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none transition-colors" />
                 </div>
                 <div>
                    <label className="block text-sm font-medium text-gray-400 mb-2 uppercase">CVC</label>
                    <input type="text" placeholder="123" className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none transition-colors" />
                 </div>
              </div>

              <div className="flex gap-4">
                <button type="button" onClick={() => setStep(1)} className="w-1/3 bg-transparent border border-white/20 hover:bg-white/5 text-white font-heading font-bold uppercase py-4 tracking-wider transition-colors">
                  Back
                </button>
                <button type="submit" className="w-2/3 bg-brand-red hover:bg-red-700 text-white font-heading font-bold uppercase py-4 tracking-wider transition-colors">
                  Confirm Payment
                </button>
              </div>
            </div>
          </form>
        )}
      </div>
    </div>
  );
};

export default Join;