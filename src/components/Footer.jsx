import React from 'react';
import { FaFacebookF, FaInstagram, FaTwitter, FaLinkedinIn } from 'react-icons/fa';

const FooterSection = () => {
  return (
    <footer className="relative bg-black text-gray-400 pt-24 pb-12 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-16">
        
        {/* Logo + About */}
        <div>
          <img 
            src="/logo.png" 
            alt="3D Mock Test Logo" 
            className="h-14 mb-6 max-w-full object-contain" 
          />
          <p className="text-base leading-relaxed">
            Empowering students to excel in competitive exams through comprehensive mock tests and NCERT practice with detailed analytics.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-6">Features</h4>
          <ul className="space-y-3 text-base">
            <li><a href="/mock-tests" className="hover:text-yellow-400 transition">Mock Tests</a></li>
            <li><a href="/materials" className="hover:text-yellow-400 transition">Study Materials</a></li>
            <li><a href="/contact" className="hover:text-yellow-400 transition">Contact</a></li>
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-6">Contact</h4>
          <ul className="space-y-3 text-base">
            <li>Email: <a href="mailto:3d.isc.uklana@gmail.com" className="hover:text-yellow-400">3d.isc.uklana@gmail.com</a></li>
            <li>Phone: <a href="tel:+919813477797" className="hover:text-yellow-400">+91 98134-77797</a></li>
            <li>Phone: <a href="tel:+919813577797" className="hover:text-yellow-400">+91 98135-77797</a></li>
            <li>Address: 3D Institute of Science, 24-C Uklana, Haryana, India 125113</li>
          </ul>
        </div>
      </div>

      {/* Social Icons */}
      <div className="mt-12 flex flex-wrap justify-center gap-6">
        <a href="#" className="p-3 rounded-full bg-white/10 hover:bg-yellow-400/20 transition">
          <FaFacebookF className="h-5 w-5" />
        </a>
        <a href="#" className="p-3 rounded-full bg-white/10 hover:bg-yellow-400/20 transition">
          <FaInstagram className="h-5 w-5" />
        </a>
        <a href="#" className="p-3 rounded-full bg-white/10 hover:bg-yellow-400/20 transition">
          <FaTwitter className="h-5 w-5" />
        </a>
        <a href="#" className="p-3 rounded-full bg-white/10 hover:bg-yellow-400/20 transition">
          <FaLinkedinIn className="h-5 w-5" />
        </a>
      </div>

      {/* Divider */}
      <div className="mt-16 border-t border-gray-700 pt-6 text-center text-sm text-gray-500 font-semibold ">
        © 2026 3D Mock Test Platform. All rights reserved.
      </div>
    </footer>
  );
};

export default FooterSection;