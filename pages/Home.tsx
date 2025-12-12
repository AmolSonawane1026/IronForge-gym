import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Trophy, Users, Clock, ShieldCheck, Newspaper } from 'lucide-react';
import ParallaxHero from '../components/ParallaxHero';
import ProgramCard from '../components/ProgramCard';
import TrainerCard from '../components/TrainerCard';
import { programs, trainers, blogPosts } from '../data';

const Home: React.FC = () => {
  // Use first 3 items for preview
  const featuredPrograms = programs.slice(0, 3);
  const featuredTrainers = trainers.slice(0, 3);
  const latestNews = blogPosts.slice(0, 3);

  return (
    <div className="bg-brand-dark">
      <ParallaxHero />

      {/* Featured Programs */}
      <section className="py-24 px-4 bg-neutral-950 relative">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div>
              <h2 className="text-brand-red font-bold tracking-widest uppercase mb-2">Our Programs</h2>
              <h3 className="text-4xl md:text-5xl font-heading font-bold text-white uppercase">Push Your Limits</h3>
            </div>
            <Link to="/programs" className="hidden md:flex items-center text-white hover:text-brand-red transition-colors font-bold uppercase tracking-wide">
              View All Programs <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredPrograms.map(program => (
              <ProgramCard key={program.id} program={program} />
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-neutral-900 border-y border-white/5">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-brand-red font-bold tracking-widest uppercase mb-2">Why Choose Us</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold text-white uppercase">Forged In Excellence</h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
            {[
              { icon: <Trophy size={40} />, title: "Expert Trainers", desc: "Train with champions who have walked the path." },
              { icon: <Users size={40} />, title: "Elite Community", desc: "Surround yourself with driven, like-minded athletes." },
              { icon: <Clock size={40} />, title: "24/7 Access", desc: "The grind never stops. We are open when you need us." },
              { icon: <ShieldCheck size={40} />, title: "Premium Gear", desc: "Hammer Strength, Eleiko, and Rogue equipped." }
            ].map((item, idx) => (
              <div key={idx} className="bg-black/20 p-8 rounded-xl border border-white/5 hover:border-brand-red transition-all duration-300 group">
                <div className="mb-6 text-brand-red group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
                <h4 className="text-xl font-heading font-bold text-white uppercase mb-3">{item.title}</h4>
                <p className="text-gray-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trainers Spotlight */}
      <section className="py-24 px-4 bg-neutral-950">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-brand-red font-bold tracking-widest uppercase mb-2">Expert Team</h2>
            <h3 className="text-4xl md:text-5xl font-heading font-bold text-white uppercase">Meet The Coaches</h3>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredTrainers.map(trainer => (
              <TrainerCard key={trainer.id} trainer={trainer} />
            ))}
          </div>
          
          <div className="mt-12 text-center">
             <Link to="/trainers" className="inline-block border border-white hover:bg-white hover:text-black text-white px-8 py-3 font-heading font-bold uppercase tracking-wider transition-colors">
                View All Trainers
             </Link>
          </div>
        </div>
      </section>

      {/* Latest News / Blog Preview */}
      <section className="py-24 px-4 bg-brand-dark">
         <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12">
                <div>
                  <h2 className="text-brand-red font-bold tracking-widest uppercase mb-2">The Iron Journal</h2>
                  <h3 className="text-4xl md:text-5xl font-heading font-bold text-white uppercase">Latest Insights</h3>
                </div>
                <Link to="/blog" className="hidden md:flex items-center text-white hover:text-brand-red transition-colors font-bold uppercase tracking-wide">
                  Read More <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
               {latestNews.map(post => (
                 <Link key={post.id} to={`/blog/${post.id}`} className="group bg-neutral-900 rounded-lg overflow-hidden border border-white/5 hover:border-brand-red/50 transition-all">
                    <div className="h-48 overflow-hidden relative">
                      <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                      <div className="absolute top-4 left-4 bg-brand-red text-white text-xs font-bold uppercase px-2 py-1 rounded">
                         {post.category}
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="text-gray-500 text-xs mb-2">{post.date}</div>
                      <h4 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-brand-red transition-colors">{post.title}</h4>
                      <p className="text-gray-400 text-sm line-clamp-2">{post.excerpt}</p>
                    </div>
                 </Link>
               ))}
            </div>
         </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1549060279-7e168fcee0c2?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center bg-fixed opacity-20" />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-dark via-transparent to-brand-dark" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <h2 className="text-5xl md:text-7xl font-heading font-bold text-white uppercase mb-6 leading-tight">
            Ready To Start <br/><span className="text-brand-red">Your Transformation?</span>
          </h2>
          <p className="text-xl text-gray-300 mb-10">Don't wait for tomorrow. The forge is open. Join now and build the best version of yourself.</p>
          <Link to="/join" className="inline-block bg-brand-red hover:bg-red-700 text-white text-xl font-heading font-bold uppercase px-12 py-5 tracking-widest transition-all skew-x-[-10deg]">
            <span className="block skew-x-[10deg]">Join IronForge Today</span>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;