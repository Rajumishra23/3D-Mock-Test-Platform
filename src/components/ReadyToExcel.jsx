import React from 'react';

const CTASection = () => {
  return (
    <section className="bg-gradient-to-br from-teal-900 via-teal-800 to-teal-700 text-white py-24 px-6 md:px-12 lg:px-24">
      <div className="max-w-4xl mx-auto text-center space-y-8">
        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight">
          Ready to Excel in Your Exams?
        </h2>

        {/* Subtext */}
        <p className="text-lg md:text-xl text-teal-100">
          Join thousands of students improving their scores today.
        </p>

        {/* Buttons */}
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6 pt-4">
          <a
            href="/start-trial"
            className="px-8 py-4 rounded-md font-semibold text-teal-900 bg-white 
                       hover:bg-teal-100 transition duration-300 shadow-lg text-lg"
          >
            Start Free Trial
          </a>
          <button
            disabled
            className="px-8 py-4 rounded-md font-semibold text-white bg-teal-600 
                       opacity-60 cursor-not-allowed text-lg"
          >
            View Demo
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;