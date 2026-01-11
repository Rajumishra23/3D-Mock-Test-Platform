import React from 'react';
import {
  ClipboardDocumentCheckIcon,
  BookOpenIcon,
  ChartBarIcon,
  UsersIcon,
  EyeIcon,
  ChatBubbleBottomCenterTextIcon,
} from '@heroicons/react/24/outline';

const features = [
  {
    title: 'Mock Tests',
    description: 'Practice NEET & JEE mock tests with timer-based evaluation and real-time rankings.',
    icon: ClipboardDocumentCheckIcon,
  },
  {
    title: 'NCERT Question Bank',
    description: 'Chapter-wise practice covering classes 5-10 with instant evaluation.',
    icon: BookOpenIcon,
  },
  {
    title: 'Smart Analytics',
    description: 'Identify weak areas with AI-driven performance insights and reports.',
    icon: ChartBarIcon,
  },
  {
    title: 'Multi-User Access',
    description: 'Dedicated portals for Students, Teachers, and Admins.',
    icon: UsersIcon,
  },
  {
    title: 'Guest Mode',
    description: 'Try the platform features instantly without signing up.',
    icon: EyeIcon,
  },
  {
    title: 'Feedback System',
    description: 'Rate tests and help the community grow stronger.',
    icon: ChatBubbleBottomCenterTextIcon,
  },
];

const FeaturesSection = () => {
  return (
    <section className="relative bg-gradient-to-br from-indigo-900 via-purple-800 to-indigo-700 py-24 px-6 md:px-12 lg:px-24 text-white overflow-hidden">
      {/* Glow accents */}
      <div className="absolute -top-24 -left-24 h-72 w-72 bg-pink-500/20 blur-3xl rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 h-72 w-72 bg-yellow-400/20 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto text-center mb-20 relative z-10">
        {/* Heading */}
        <h2 className="text-5xl font-extrabold leading-tight break-words">
          Why Choose <span className="bg-gradient-to-r from-yellow-400 to-pink-500 bg-clip-text text-transparent">3D Mock Platform?</span>
        </h2>
        {/* Subtext */}
        <p className="text-lg md:text-xl text-indigo-100 mt-6 max-w-3xl mx-auto">
          Comprehensive features designed to help you excel in competitive exams.
        </p>
      </div>

      {/* Feature Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10 relative z-10">
        {features.map((feature, index) => (
          <div
            key={index}
            className="group bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl shadow-xl p-10 text-left transition transform hover:-translate-y-2 hover:shadow-2xl"
          >
            {/* Icon Badge */}
            <div className="flex items-center justify-center mb-6">
              <div className="h-16 w-16 flex items-center justify-center rounded-full bg-gradient-to-r from-yellow-400 to-pink-500 shadow-lg">
                <feature.icon className="h-8 w-8 text-white" />
              </div>
            </div>
            {/* Title */}
            <h3 className="text-2xl font-semibold text-white mb-3">{feature.title}</h3>
            {/* Description */}
            <p className="text-base text-indigo-100 mb-6">{feature.description}</p>
            {/* Link */}
            <a href="#" className="text-yellow-300 font-medium text-base hover:underline">
              Learn more →
            </a>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FeaturesSection;