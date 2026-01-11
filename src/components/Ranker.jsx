import React from 'react';

const rankers = [
  {
    name: 'Amit Gupta',
    exam: 'NEET 2025',
    rank: 'AIR 12',
    image: '/Aman.webp',
  },
  {
    name: 'Rohit Kumar',
    exam: 'JEE Advanced 2025',
    rank: 'AIR 25',
    image: '/amit.webp',
  },
  {
    name: 'Meera Singh',
    exam: 'NEET 2025',
    rank: 'AIR 48',
    image: '/Ananya.webp',
  },
];

const TopRankersSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-700 py-24 px-6 md:px-12 lg:px-24 text-white overflow-hidden">
      {/* Glow accents */}
      <div className="absolute -top-32 -left-32 h-72 w-72 bg-pink-500/20 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute -bottom-32 -right-32 h-72 w-72 bg-yellow-400/20 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto text-center mb-20 relative z-10">
        {/* Heading */}
        <h2 className="text-5xl md:text-6xl font-extrabold leading-tight break-words">
          Our <span className="bg-gradient-to-r from-yellow-400 via-orange-500 to-pink-500 bg-clip-text text-transparent">Top Rankers</span>
        </h2>

        {/* Decorative underline */}
        <div className="mt-4 flex justify-center">
          <span className="inline-block w-24 h-1 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"></span>
        </div>

        {/* Subtext */}
        <p className="text-lg md:text-xl text-indigo-100 mt-6 max-w-2xl mx-auto leading-relaxed">
          Trusted by <span className="font-semibold text-yellow-300">10,000+ aspirants</span> across India.  
          Here are some of our achievers who made their dreams a reality.
        </p>
      </div>

      {/* Ranker Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-10 relative z-10 max-w-6xl mx-auto">
        {rankers.map((ranker, index) => (
          <div
            key={index}
            className="bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-8 text-center transform transition hover:-translate-y-2 hover:shadow-2xl"
          >
            {/* Circle Image */}
            <div className="flex justify-center mb-6">
              <img
                src={ranker.image}
                alt={ranker.name}
                className="h-24 w-24 rounded-full object-cover border-4 border-yellow-400 shadow-lg max-w-full"
              />
            </div>

            {/* Rank Info */}
            <h4 className="text-xl font-bold text-white">{ranker.name}</h4>
            <p className="text-sm text-indigo-200">{ranker.exam}</p>
            <div className="mt-4 inline-block bg-gradient-to-r from-yellow-400 to-pink-500 text-indigo-900 font-semibold px-5 py-2 rounded-full shadow-lg">
              {ranker.rank}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default TopRankersSection;