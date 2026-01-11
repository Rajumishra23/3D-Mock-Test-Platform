import React from 'react';

const HeroSection = () => {
  return (
    <section className="relative w-full min-h-[100vh] flex items-center justify-center bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-700 px-6 md:px-12 lg:px-24 pt-40 pb-32 text-white overflow-hidden">
      {/* Glow accents */}
      <div className="absolute -top-32 -left-32 h-96 w-96 bg-pink-500/20 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 h-96 w-96 bg-yellow-400/20 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-5xl mx-auto text-center space-y-10 relative z-10">
        {/* Headline */}
        <h1 className="text-5xl md:text-7xl font-extrabold leading-tight break-words">
          Master Your Exams with <br />
          <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 bg-clip-text text-transparent animate-gradient">
            3D Mock Test Platform
          </span>
        </h1>

        {/* Decorative underline */}
        <div className="flex justify-center">
          <span className="inline-block w-32 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></span>
        </div>

        {/* Subtext */}
        <p className="text-xl md:text-2xl text-indigo-100 max-w-3xl mx-auto leading-relaxed">
          Practice <span className="font-semibold text-yellow-300">NEET & JEE mock tests</span> with real-time analytics, 
          solve NCERT questions, and boost your rank with precision.
        </p>

        {/* Trust tagline */}
        <p className="text-base md:text-lg text-indigo-200 italic">
          ⭐ Trusted by <span className="text-yellow-300 font-semibold">10,000+ aspirants</span> across India.  
          Designed for <span className="font-medium text-white">serious rankers</span>.
        </p>

        {/* CTA Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
          <a
            href="/mock-tests"
            className="px-10 py-5 rounded-xl font-semibold text-indigo-900 text-lg bg-gradient-to-r from-yellow-400 to-yellow-500 
                       hover:from-yellow-500 hover:to-yellow-600 shadow-2xl transition duration-300 w-full sm:w-auto text-center"
          >
            Start Mock Test
          </a>
          <a
            href="/materials"
            className="px-10 py-5 rounded-xl font-semibold text-yellow-300 text-lg border border-yellow-300 
                       hover:bg-yellow-50/10 transition duration-300 shadow-lg w-full sm:w-auto text-center"
          >
            Browse Materials
          </a>
        </div>

        {/* Stats Bar */}
        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-8">
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 text-center hover:scale-105 transition">
            <p className="text-5xl font-extrabold text-yellow-300">100k+</p>
            <p className="text-sm text-indigo-100 mt-2">Questions Attempted</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 text-center hover:scale-105 transition">
            <p className="text-5xl font-extrabold text-yellow-300">5k+</p>
            <p className="text-sm text-indigo-100 mt-2">NCERT Solutions</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md rounded-xl p-8 text-center hover:scale-105 transition">
            <p className="text-5xl font-extrabold text-yellow-300">98%</p>
            <p className="text-sm text-indigo-100 mt-2">Success Rate</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;