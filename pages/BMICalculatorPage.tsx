import React, { useState } from 'react';

const BMICalculatorPage: React.FC = () => {
  const [height, setHeight] = useState('');
  const [weight, setWeight] = useState('');
  const [bmi, setBmi] = useState<string | null>(null);
  const [status, setStatus] = useState('');

  const calculateBMI = (e: React.FormEvent) => {
    e.preventDefault();
    const h = parseFloat(height) / 100; // cm to m
    const w = parseFloat(weight);
    
    if (h > 0 && w > 0) {
      const val = w / (h * h);
      setBmi(val.toFixed(1));
      
      if (val < 18.5) setStatus('Underweight');
      else if (val < 25) setStatus('Normal weight');
      else if (val < 30) setStatus('Overweight');
      else setStatus('Obese');
    }
  };

  return (
    <div className="pt-24 min-h-screen bg-brand-dark flex flex-col items-center">
      <div className="max-w-2xl w-full px-4">
        <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-heading font-bold text-white uppercase mb-4">BMI Calculator</h1>
            <p className="text-gray-400">Check your Body Mass Index to find your healthy weight range.</p>
        </div>

        <div className="bg-neutral-900 p-8 rounded-xl border border-white/10 shadow-2xl">
          <form onSubmit={calculateBMI} className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
            <div>
              <label className="block text-gray-400 text-sm font-bold mb-2 uppercase">Height (cm)</label>
              <input 
                type="number" 
                value={height}
                onChange={(e) => setHeight(e.target.value)}
                className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none" 
                placeholder="180"
                required
              />
            </div>
            <div>
              <label className="block text-gray-400 text-sm font-bold mb-2 uppercase">Weight (kg)</label>
              <input 
                type="number" 
                value={weight}
                onChange={(e) => setWeight(e.target.value)}
                className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none" 
                placeholder="75"
                required
              />
            </div>
            <button type="submit" className="md:col-span-2 w-full bg-brand-red hover:bg-red-700 text-white font-heading font-bold uppercase py-4 tracking-wider transition-colors">
              Calculate Now
            </button>
          </form>

          {bmi && (
            <div className="text-center border-t border-white/10 pt-8 animate-fade-in">
              <p className="text-gray-400 text-sm uppercase mb-2">Your BMI Is</p>
              <div className="text-6xl font-heading font-bold text-white mb-2">{bmi}</div>
              <div className={`text-xl font-bold uppercase ${
                status === 'Normal weight' ? 'text-green-500' : 'text-brand-red'
              }`}>
                {status}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default BMICalculatorPage;