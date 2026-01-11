import React from 'react';

const testimonials = [
  {
    name: 'Aarav Sharma',
    role: 'NEET Aspirant',
    quote:
      'The 3D Mock Test Platform helped me identify my weak areas and improve drastically. The analytics are spot on!',
    image: '/client1.png',
  },
  {
    name: 'Sneha Verma',
    role: 'JEE Ranker',
    quote:
      'I loved the NCERT question bank and the mock tests. It felt like the real exam. Highly recommended!',
    image: '/girl.png',
  },
  {
    name: 'Rishi Mehta',
    role: 'Parent',
    quote:
      'My son’s confidence improved after using this platform. The feedback system is very helpful.',
    image: '/client3.png',
  },
];

const TestimonialSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-700 py-24 px-6 md:px-12 lg:px-24 text-white overflow-hidden">
      {/* Glow accents */}
      <div className="absolute -top-32 -left-32 h-72 w-72 bg-pink-500/20 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 h-72 w-72 bg-yellow-400/20 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto text-center mb-20 relative z-10">
        <h2 className="text-5xl font-extrabold leading-tight break-words">
          What Our <span className="bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">Users Say</span>
        </h2>
        <p className="text-lg text-indigo-100 mt-4">
          Hear from students and parents who’ve experienced the <span className="text-yellow-300 font-semibold">3D Mock Test</span> difference.
        </p>
      </div>

      {/* Testimonials */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10 max-w-6xl mx-auto">
        {testimonials.map((testimonial, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-10 text-center transform transition hover:-translate-y-2 hover:shadow-2xl"
          >
            {/* Image */}
            <div className="flex justify-center mb-6">
              <img
                src={testimonial.image}
                alt={testimonial.name}
                className="h-24 w-24 rounded-full object-cover border-4 border-yellow-400 shadow-lg max-w-full"
              />
            </div>

            {/* Quote */}
            <div className="relative mb-6">
              <p className="text-indigo-100 text-base italic px-4">
                “{testimonial.quote}”
              </p>
              <div className="absolute inset-x-0 -bottom-2 mx-auto w-24 h-1 bg-gradient-to-r from-yellow-400 to-pink-500 rounded-full"></div>
            </div>

            {/* Name + Role */}
            <h4 className="text-lg font-semibold text-white">{testimonial.name}</h4>
            <p className="text-sm text-indigo-200">{testimonial.role}</p>

            {/* Star Rating */}
            <div className="mt-4 flex justify-center gap-1">
              {[...Array(5)].map((_, i) => (
                <svg
                  key={i}
                  className="h-5 w-5 text-yellow-400"
                  fill="currentColor"
                  viewBox="0 0 20 20"
                >
                  <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.163c.969 0 1.371 1.24.588 1.81l-3.37 2.448a1 1 0 00-.364 1.118l1.286 3.957c.3.921-.755 1.688-1.54 1.118l-3.37-2.448a1 1 0 00-1.175 0l-3.37 2.448c-.784.57-1.838-.197-1.539-1.118l1.286-3.957a1 1 0 00-.364-1.118L2.174 9.384c-.783-.57-.38-1.81.588-1.81h4.163a1 1 0 00.95-.69l1.286-3.957z" />
                </svg>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TestimonialSection;