import React from 'react';
import { User, Calendar, Settings, LogOut, Activity } from 'lucide-react';

const Profile: React.FC = () => {
  return (
    <div className="pt-24 min-h-screen bg-brand-dark px-4 pb-12">
      <div className="max-w-4xl mx-auto">
        <div className="bg-neutral-900 rounded-xl p-8 border border-white/10 mb-8 flex flex-col md:flex-row items-center md:items-start gap-6">
          <div className="w-24 h-24 rounded-full bg-brand-red flex items-center justify-center text-3xl font-bold text-white">
            JD
          </div>
          <div className="text-center md:text-left flex-grow">
            <h1 className="text-3xl font-heading font-bold text-white uppercase">John Doe</h1>
            <p className="text-gray-400">Member since Jan 2024</p>
            <div className="mt-4 inline-flex items-center px-3 py-1 rounded bg-green-500/20 text-green-500 text-sm font-bold uppercase">
              Active Member - Monthly Pro
            </div>
          </div>
          <button className="bg-black hover:bg-white/10 text-white p-2 rounded-full border border-white/20 transition-colors">
            <Settings size={20} />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-neutral-900 rounded-xl p-6 border border-white/10">
            <h2 className="text-xl font-heading font-bold text-white uppercase mb-6 flex items-center">
              <Calendar className="mr-2 text-brand-red" /> Upcoming Classes
            </h2>
            <div className="space-y-4">
              <div className="bg-black p-4 rounded border-l-4 border-brand-red">
                <div className="text-white font-bold">HIIT Blast</div>
                <div className="text-gray-400 text-sm">Today, 5:00 PM</div>
              </div>
              <div className="bg-black p-4 rounded border-l-4 border-gray-600">
                <div className="text-white font-bold">Yoga Flow</div>
                <div className="text-gray-400 text-sm">Tomorrow, 9:00 AM</div>
              </div>
            </div>
          </div>

          <div className="bg-neutral-900 rounded-xl p-6 border border-white/10">
            <h2 className="text-xl font-heading font-bold text-white uppercase mb-6 flex items-center">
              <Activity className="mr-2 text-brand-red" /> Recent Activity
            </h2>
            <div className="space-y-4">
              <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                <span className="text-gray-300">Check-in</span>
                <span className="text-gray-500">Oct 14, 6:00 PM</span>
              </div>
               <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                <span className="text-gray-300">Check-in</span>
                <span className="text-gray-500">Oct 12, 5:30 PM</span>
              </div>
               <div className="flex justify-between items-center text-sm border-b border-white/5 pb-2">
                <span className="text-gray-300">Subscription Renewal</span>
                <span className="text-gray-500">Oct 01</span>
              </div>
            </div>
            
            <button className="mt-8 flex items-center text-red-500 hover:text-red-400 transition-colors">
                <LogOut size={16} className="mr-2" /> Sign Out
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;