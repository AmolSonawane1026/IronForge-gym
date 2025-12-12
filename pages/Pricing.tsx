import React, { useState } from 'react';
import { Check, X, HelpCircle, ChevronDown, ChevronUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import { pricingPlans } from '../data';

const Pricing: React.FC = () => {
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setOpenFaq(openFaq === idx ? null : idx);
  };

  const faqs = [
    { q: "Can I freeze my membership?", a: "Yes, Annual Elite members can freeze their membership for up to 3 months per year for medical or travel reasons." },
    { q: "Is there a cancellation fee?", a: "Monthly Pro plans require a 30-day notice. Annual plans have a cancellation fee equivalent to 2 months of membership if cancelled early." },
    { q: "Can I bring a guest?", a: "Annual Elite members receive unlimited guest passes. Monthly Pro members get 1 guest pass per month. Day pass users cannot bring guests." },
    { q: "Do you offer student discounts?", a: "Yes, we offer a 15% discount for students with a valid ID. Please visit the front desk to apply this discount." },
  ];

  return (
    <div className="pt-20 min-h-screen bg-brand-dark">
       <div className="bg-neutral-900 py-20 mb-12 border-b border-white/5 relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1554284126-aa88f22d8b74?q=80&w=1988&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white uppercase mb-4">Membership Plans</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">Invest in yourself. Choose the plan that fits your ambition and unlock exclusive access to the best equipment in the city.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-24">
        {/* Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start mb-24">
          {pricingPlans.map((plan) => (
            <div 
              key={plan.id} 
              className={`relative p-8 rounded-2xl border flex flex-col h-full ${
                plan.highlight 
                  ? 'bg-neutral-900 border-brand-red scale-105 shadow-2xl shadow-red-900/20 z-10' 
                  : 'bg-black border-white/10 hover:border-white/30'
              } transition-all duration-300`}
            >
              {plan.highlight && (
                <div className="absolute top-0 right-0 bg-brand-red text-white text-xs font-bold px-3 py-1 uppercase tracking-wider rounded-bl-lg rounded-tr-lg">
                  Most Popular
                </div>
              )}
              <h3 className="text-2xl font-heading font-bold text-white uppercase mb-2">{plan.name}</h3>
              <p className="text-gray-500 text-sm mb-6">{plan.description}</p>
              
              <div className="flex items-end mb-6">
                <span className="text-4xl font-bold text-brand-red">$</span>
                <span className="text-6xl font-heading font-bold text-white leading-none">{plan.price}</span>
                <span className="text-gray-500 ml-2 mb-1">{plan.period}</span>
              </div>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, i) => (
                  <li key={i} className="flex items-start text-gray-300">
                    <Check className="h-5 w-5 text-brand-red mr-3 flex-shrink-0" />
                    <span className="text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              <Link 
                to="/join"
                className={`block w-full py-4 text-center font-heading font-bold uppercase tracking-wider transition-all ${
                  plan.highlight 
                    ? 'bg-brand-red text-white hover:bg-red-700' 
                    : 'bg-white text-black hover:bg-gray-200'
                }`}
              >
                Choose Plan
              </Link>
            </div>
          ))}
        </div>

        {/* Comparison Table */}
        <div className="mb-24 overflow-x-auto">
          <h2 className="text-3xl font-heading font-bold text-white uppercase mb-8 text-center">Plan Comparison</h2>
          <table className="w-full text-left border-collapse min-w-[600px]">
            <thead>
              <tr className="border-b border-white/10">
                <th className="p-4 text-gray-400 font-normal uppercase text-sm">Features</th>
                <th className="p-4 text-white font-bold uppercase text-center">Day Pass</th>
                <th className="p-4 text-brand-red font-bold uppercase text-center">Monthly Pro</th>
                <th className="p-4 text-white font-bold uppercase text-center">Annual Elite</th>
              </tr>
            </thead>
            <tbody>
              {[
                { feature: "Gym Floor Access", day: true, pro: true, elite: true },
                { feature: "Locker Rooms", day: true, pro: true, elite: true },
                { feature: "Group Classes", day: "1 Class", pro: "Unlimited", elite: "Unlimited" },
                { feature: "24/7 Access", day: false, pro: true, elite: true },
                { feature: "Sauna & Steam", day: false, pro: true, elite: true },
                { feature: "Guest Passes", day: false, pro: "1/Month", elite: "Unlimited" },
                { feature: "Free Merch", day: false, pro: false, elite: true },
                { feature: "Personal Training", day: false, pro: "1 Session", elite: "3 Sessions" },
              ].map((row, i) => (
                <tr key={i} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                  <td className="p-4 text-gray-300 font-medium">{row.feature}</td>
                  <td className="p-4 text-center">
                    {row.day === true ? <Check className="inline text-green-500" size={18} /> : 
                     row.day === false ? <X className="inline text-gray-600" size={18} /> : 
                     <span className="text-sm text-gray-400">{row.day}</span>}
                  </td>
                  <td className="p-4 text-center">
                    {row.pro === true ? <Check className="inline text-green-500" size={18} /> : 
                     row.pro === false ? <X className="inline text-gray-600" size={18} /> : 
                     <span className="text-sm text-gray-400">{row.pro}</span>}
                  </td>
                  <td className="p-4 text-center">
                    {row.elite === true ? <Check className="inline text-green-500" size={18} /> : 
                     row.elite === false ? <X className="inline text-gray-600" size={18} /> : 
                     <span className="text-sm text-gray-400">{row.elite}</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto">
           <h2 className="text-3xl font-heading font-bold text-white uppercase mb-8 text-center">Frequently Asked Questions</h2>
           <div className="space-y-4">
             {faqs.map((faq, idx) => (
               <div key={idx} className="bg-neutral-900 border border-white/10 rounded-lg overflow-hidden">
                 <button 
                   onClick={() => toggleFaq(idx)}
                   className="w-full flex items-center justify-between p-6 text-left hover:bg-white/5 transition-colors"
                 >
                   <span className="font-bold text-white uppercase tracking-wide flex items-center">
                     <HelpCircle className="mr-3 text-brand-red" size={20}/>
                     {faq.q}
                   </span>
                   {openFaq === idx ? <ChevronUp size={20} className="text-gray-400"/> : <ChevronDown size={20} className="text-gray-400"/>}
                 </button>
                 {openFaq === idx && (
                   <div className="p-6 pt-0 text-gray-400 leading-relaxed border-t border-white/5 bg-black/20">
                     {faq.a}
                   </div>
                 )}
               </div>
             ))}
           </div>
        </div>

      </div>
    </div>
  );
};

export default Pricing;