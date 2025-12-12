import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Instagram, Twitter, Youtube, Dumbbell, MapPin, Phone, Mail } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-neutral-900 border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <Dumbbell className="h-8 w-8 text-brand-red" />
              <span className="font-heading text-2xl font-bold uppercase tracking-wider text-white">
                Iron<span className="text-brand-red">Forge</span>
              </span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">
              Forging elite bodies and minds through premium fitness experiences. Join the revolution today.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="text-gray-400 hover:text-brand-red transition-colors"><Facebook size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-brand-red transition-colors"><Instagram size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-brand-red transition-colors"><Twitter size={20} /></a>
              <a href="#" className="text-gray-400 hover:text-brand-red transition-colors"><Youtube size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-heading font-bold text-lg mb-6 uppercase tracking-wide">Quick Links</h3>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-gray-400 hover:text-brand-red transition-colors">About Us</Link></li>
              <li><Link to="/programs" className="text-gray-400 hover:text-brand-red transition-colors">Programs</Link></li>
              <li><Link to="/trainers" className="text-gray-400 hover:text-brand-red transition-colors">Trainers</Link></li>
              <li><Link to="/gallery" className="text-gray-400 hover:text-brand-red transition-colors">Gallery</Link></li>
              <li><Link to="/blog" className="text-gray-400 hover:text-brand-red transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-white font-heading font-bold text-lg mb-6 uppercase tracking-wide">Support</h3>
            <ul className="space-y-3">
              <li><Link to="/login" className="text-gray-400 hover:text-brand-red transition-colors">Login</Link></li>
              <li><Link to="/contact" className="text-gray-400 hover:text-brand-red transition-colors">Contact Us</Link></li>
              <li><Link to="/profile" className="text-gray-400 hover:text-brand-red transition-colors">My Account</Link></li>
              <li><Link to="/bmi-calculator" className="text-gray-400 hover:text-brand-red transition-colors">BMI Calculator</Link></li>
              <li><Link to="/pricing" className="text-gray-400 hover:text-brand-red transition-colors">Membership</Link></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-white font-heading font-bold text-lg mb-6 uppercase tracking-wide">Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-start space-x-3 text-gray-400">
                <MapPin className="h-5 w-5 text-brand-red flex-shrink-0" />
                <span>123 Iron Street, Muscle Beach<br />Venice, CA 90210</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Phone className="h-5 w-5 text-brand-red flex-shrink-0" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center space-x-3 text-gray-400">
                <Mail className="h-5 w-5 text-brand-red flex-shrink-0" />
                <span>info@ironforge.com</span>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-white/5 pt-8 text-center">
          <p className="text-gray-500 text-sm">&copy; {new Date().getFullYear()} IronForge Gym. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;