import React from 'react';
import { Link } from 'react-router-dom';
import { blogPosts } from '../data';

const Blog: React.FC = () => {
  return (
    <div className="pt-20 min-h-screen bg-brand-dark">
      <div className="bg-neutral-900 py-20 mb-12 border-b border-white/5 relative overflow-hidden">
         <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=1470&auto=format&fit=crop')] bg-cover bg-center opacity-10"></div>
        <div className="max-w-7xl mx-auto px-4 text-center relative z-10">
          <h1 className="text-5xl md:text-7xl font-heading font-bold text-white uppercase mb-4">The Iron Journal</h1>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto">Insights, tips, and science to elevate your training knowledge. Knowledge is the foundation of strength.</p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 pb-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {blogPosts.map(post => (
          <Link key={post.id} to={`/blog/${post.id}`} className="group block bg-neutral-900 rounded-lg overflow-hidden border border-white/5 hover:border-brand-red/50 transition-all flex flex-col h-full">
            <div className="h-56 overflow-hidden relative">
              <img src={post.image} alt={post.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
               <div className="absolute top-4 right-4 bg-brand-dark/80 backdrop-blur-sm text-white text-xs font-bold uppercase px-3 py-1 rounded border border-white/10">
                 {post.category}
               </div>
            </div>
            <div className="p-6 flex-grow flex flex-col">
              <div className="flex justify-between items-center mb-3">
                <span className="text-brand-red text-xs font-bold uppercase tracking-wider">{post.author}</span>
                <span className="text-gray-500 text-xs">{post.date}</span>
              </div>
              <h3 className="text-xl font-heading font-bold text-white mb-3 group-hover:text-brand-red transition-colors">{post.title}</h3>
              <p className="text-gray-400 text-sm line-clamp-3 mb-4 flex-grow">{post.excerpt}</p>
              <span className="text-white text-sm font-bold uppercase tracking-wide group-hover:underline decoration-brand-red underline-offset-4">Read Article &rarr;</span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Blog;