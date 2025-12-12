import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { ArrowLeft, User, Calendar, Tag } from 'lucide-react';
import { blogPosts } from '../data';

const BlogDetails: React.FC = () => {
  const { id } = useParams();
  const post = blogPosts.find(p => p.id === Number(id));

  if (!post) {
    return <div className="pt-32 text-center text-white">Article not found. <Link to="/blog" className="text-brand-red">Back to Blog</Link></div>;
  }
  
  return (
    <div className="pt-24 min-h-screen bg-brand-dark">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <Link to="/blog" className="inline-flex items-center text-gray-400 hover:text-white mb-8 transition-colors">
          <ArrowLeft size={20} className="mr-2" /> Back to Blog
        </Link>
        
        <div className="relative h-64 md:h-96 rounded-xl overflow-hidden mb-8">
           <img 
            src={post.image} 
            alt={post.title} 
            className="w-full h-full object-cover"
           />
           <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-60"></div>
        </div>
        
        <div className="flex flex-wrap items-center gap-6 mb-6 text-sm text-gray-400 border-b border-white/10 pb-6">
          <span className="flex items-center"><Tag size={16} className="mr-2 text-brand-red" /> {post.category}</span>
          <span className="flex items-center"><Calendar size={16} className="mr-2 text-brand-red" /> {post.date}</span>
          <span className="flex items-center"><User size={16} className="mr-2 text-brand-red" /> {post.author}</span>
        </div>

        <h1 className="text-4xl md:text-5xl font-heading font-bold text-white mb-8 leading-tight">{post.title}</h1>
        
        <div className="prose prose-invert prose-lg max-w-none text-gray-300">
           {/* In a real app, this would be rich text. We are using the snippet and some fake content */}
          <p className="lead text-xl text-white font-light mb-8 border-l-4 border-brand-red pl-4">
            {post.excerpt}
          </p>
          <p className="mb-6">{post.content}</p>
          <p className="mb-6">
             Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.
          </p>
          <h2 className="text-2xl font-bold text-white mt-8 mb-4">Key Takeaways</h2>
           <ul className="list-disc pl-5 space-y-2 mb-6">
             <li>Consistency is more important than intensity in the long run.</li>
             <li>Proper nutrition fuels recovery and growth.</li>
             <li>Listen to your body to prevent injury.</li>
           </ul>
          <p>
             Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.
          </p>
        </div>
        
        {/* Author Box */}
        <div className="mt-12 p-8 bg-neutral-900 rounded-xl border border-white/5 flex items-center space-x-6">
           <div className="w-16 h-16 rounded-full bg-brand-red flex items-center justify-center text-white font-heading font-bold text-2xl">
             {post.author.charAt(0)}
           </div>
           <div>
             <h4 className="text-white font-bold uppercase mb-1">About the Author</h4>
             <p className="text-gray-400 text-sm">Expert contributor to the IronForge Journal, dedicated to spreading evidence-based fitness knowledge.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default BlogDetails;