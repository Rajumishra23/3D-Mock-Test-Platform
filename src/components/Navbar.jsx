import { useState } from 'react';
import { FaBell } from 'react-icons/fa';
import { MdDarkMode } from 'react-icons/md';
import { HiMenu } from 'react-icons/hi';
import { HiXMark } from 'react-icons/hi2'; // Close icon

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navItems = [
    { name: 'Home', href: '#' },
    { name: 'Mock Tests', href: '#', dropdown: ['NEET', 'JEE', 'NCERT Bank'] },
    { name: 'About', href: '#' },
    { name: 'Contact', href: '#' },
  ];

  return (
    <nav className="fixed top-0 w-full z-50 bg-white shadow-md border-b border-gray-200 overflow-x-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 flex justify-between items-center h-20">
        
        {/* Logo */}
        <div className="flex items-center space-x-3">
          <img 
            src="/logo.png" 
            alt="3D Institute Logo" 
            className="h-14 w-auto object-contain drop-shadow-md"
          />
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center space-x-6">
          {navItems.map((item) => (
            <div key={item.name} className="relative group">
              <a
                href={item.href}
                className="px-4 py-2 rounded-md border border-gray-300 text-gray-800 font-semibold 
                           hover:bg-gradient-to-r hover:from-white hover:to-yellow-100 
                           hover:border-yellow-400 hover:text-yellow-700 transition duration-300 shadow-sm"
              >
                {item.name}
              </a>
              {/* Dropdown */}
              {item.dropdown && (
                <div className="absolute hidden group-hover:block bg-white text-gray-800 rounded-lg shadow-lg mt-2 py-2 w-40">
                  {item.dropdown.map((sub) => (
                    <a
                      key={sub}
                      href="#"
                      className="block px-4 py-2 hover:bg-yellow-50 transition"
                    >
                      {sub}
                    </a>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Talent Search - Highlighted */}
          <div className="relative group">
            <a
              href="#"
              className="px-4 py-2 rounded-md bg-gradient-to-r from-yellow-500 to-yellow-600 text-white font-semibold 
                         hover:from-yellow-600 hover:to-yellow-700 transition duration-300 flex items-center shadow-md border border-yellow-600"
            >
              Talent Search <FaBell className="ml-2 text-sm" />
            </a>
            <span className="absolute top-1 right-1 h-2 w-2 bg-red-500 rounded-full animate-pulse"></span>
          </div>

          {/* CTA Buttons aligned right */}
          <div className="flex items-center space-x-4 ml-6">
            <a
              href="#"
              className="px-4 py-2 rounded-md border border-gray-300 text-gray-800 font-semibold 
                         hover:bg-gradient-to-r hover:from-white hover:to-yellow-100 
                         hover:border-yellow-400 hover:text-yellow-700 transition duration-300 shadow-sm"
            >
              Login
            </a>

            <a
              href="/auth/register"
              className="px-5 py-2 rounded-md font-bold text-white 
                         bg-gradient-to-r from-yellow-500 to-yellow-600 
                         hover:from-yellow-600 hover:to-yellow-700 
                         shadow-md transition duration-300"
            >
              Get Started
            </a>

            {/* Dark Mode Toggle */}
            <button className="ml-2 text-gray-700 hover:text-yellow-500 transition">
              <MdDarkMode size={22} />
            </button>
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden text-gray-700 focus:outline-none"
        >
          {isOpen ? <HiXMark size={32} /> : <HiMenu size={32} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-white shadow-lg px-6 py-4 space-y-3">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.href}
              className="block px-4 py-2 rounded-md border border-gray-300 text-gray-800 font-semibold 
                         hover:bg-gradient-to-r hover:from-white hover:to-yellow-100 
                         hover:border-yellow-400 hover:text-yellow-700 transition duration-300 shadow-sm"
            >
              {item.name}
            </a>
          ))}
          <a
            href="#"
            className="block px-4 py-2 rounded-md border border-gray-300 text-gray-800 font-semibold 
                       hover:bg-gradient-to-r hover:from-white hover:to-yellow-100 
                       hover:border-yellow-400 hover:text-yellow-700 transition duration-300 shadow-sm"
          >
            Login
          </a>
          <a
            href="/auth/register"
            className="block px-5 py-2 rounded-md font-bold text-white 
                       bg-gradient-to-r from-yellow-500 to-yellow-600 
                       hover:from-yellow-600 hover:to-yellow-700 
                       shadow-md transition duration-300"
          >
            Get Started
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;