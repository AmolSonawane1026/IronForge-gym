import React from 'react';
import { Link } from 'react-router-dom';

const Login: React.FC = () => {
  return (
    <div className="min-h-screen bg-brand-dark flex items-center justify-center px-4 pt-20">
      <div className="w-full max-w-md bg-neutral-900 p-8 rounded-xl border border-white/10 shadow-2xl">
        <h2 className="text-3xl font-heading font-bold text-white uppercase text-center mb-8">Member Login</h2>
        <form className="space-y-6">
          <div>
            <label className="block text-gray-400 text-sm font-bold mb-2 uppercase">Email</label>
            <input type="email" className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none" />
          </div>
          <div>
            <label className="block text-gray-400 text-sm font-bold mb-2 uppercase">Password</label>
            <input type="password" className="w-full bg-black border border-white/20 rounded p-3 text-white focus:border-brand-red focus:outline-none" />
          </div>
          <div className="flex items-center justify-between text-sm">
            <label className="flex items-center text-gray-400">
              <input type="checkbox" className="mr-2" /> Remember me
            </label>
            <a href="#" className="text-brand-red hover:underline">Forgot Password?</a>
          </div>
          <Link to="/profile" className="block w-full text-center bg-brand-red hover:bg-red-700 text-white font-heading font-bold uppercase py-3 tracking-wider transition-colors">
            Sign In
          </Link>
        </form>
        <div className="mt-6 text-center text-gray-500 text-sm">
          Don't have an account? <Link to="/join" className="text-white hover:text-brand-red">Join Now</Link>
        </div>
      </div>
    </div>
  );
};

export default Login;