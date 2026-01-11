import React, { useEffect, useMemo, useState } from 'react';

const exams = {
  NEET: new Date('2026-05-05T09:00:00'),
  JEE: new Date('2026-04-06T09:00:00'),
};

const CountdownSection = () => {
  const [activeExam, setActiveExam] = useState('NEET');

  const targetDate = useMemo(() => exams[activeExam], [activeExam]);

  const calc = () => {
    const now = new Date();
    const diff = targetDate.getTime() - now.getTime();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };

    return {
      days: Math.floor(diff / (1000 * 60 * 60 * 24)),
      hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((diff / 1000 / 60) % 60),
      seconds: Math.floor((diff / 1000) % 60),
    };
  };

  const [timeLeft, setTimeLeft] = useState(calc());

  useEffect(() => {
    const t = setInterval(() => setTimeLeft(calc()), 1000);
    return () => clearInterval(t);
  }, [activeExam]);

  return (
    <section className="relative bg-gradient-to-r from-indigo-900 via-purple-800 to-indigo-700 text-white py-24 px-6 md:px-12 lg:px-24 overflow-hidden">
      <div className="max-w-6xl mx-auto text-center mb-12">
        {/* Toggle */}
        <div className="inline-flex flex-wrap justify-center rounded-full bg-white/10 backdrop-blur-md p-1 border border-white/20 mb-6">
          {Object.keys(exams).map((exam) => (
            <button
              key={exam}
              onClick={() => setActiveExam(exam)}
              className={`px-6 py-2 text-sm font-semibold rounded-full transition w-full sm:w-auto
                ${activeExam === exam ? 'bg-white text-indigo-900 shadow-md' : 'text-white/80 hover:text-white'}`}
            >
              {exam}
            </button>
          ))}
        </div>

        {/* Heading */}
        <h2 className="text-4xl md:text-5xl font-extrabold leading-tight break-words">
          Countdown to <span className="text-pink-400">{activeExam}</span> Exam
        </h2>
        <p className="text-lg md:text-xl text-indigo-100 mt-4">
          Stay focused, every second counts towards your success.
        </p>
      </div>

      {/* Timer Boxes */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-8 max-w-4xl mx-auto">
        {[
          { label: 'Days', value: timeLeft.days },
          { label: 'Hours', value: timeLeft.hours },
          { label: 'Minutes', value: timeLeft.minutes },
          { label: 'Seconds', value: timeLeft.seconds },
        ].map((item) => (
          <div
            key={item.label}
            className="bg-white text-indigo-900 rounded-2xl shadow-xl py-10 px-6 text-center transform transition hover:scale-105 hover:shadow-2xl"
          >
            <p className="text-5xl font-extrabold bg-gradient-to-r from-pink-500 to-yellow-400 bg-clip-text text-transparent">
              {String(item.value).padStart(2, '0')}
            </p>
            <p className="text-sm font-medium mt-3 uppercase tracking-wider">{item.label}</p>
          </div>
        ))}
      </div>

      {/* CTA */}
      <div className="mt-12 flex flex-col sm:flex-row justify-center items-center gap-6">
        <a
          href="/mock-tests"
          className="px-8 py-4 rounded-xl font-semibold text-indigo-900 bg-white hover:bg-indigo-100 transition shadow-lg text-lg w-full sm:w-auto text-center"
        >
          Start Practicing Now
        </a>
        <a
          href="/schedule"
          className="px-8 py-4 rounded-xl font-semibold text-white/90 border border-white/20 hover:bg-white/10 transition text-lg w-full sm:w-auto text-center"
        >
          Build Study Schedule
        </a>
      </div>
    </section>
  );
};

export default CountdownSection;