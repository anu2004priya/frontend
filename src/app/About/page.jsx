'use client';
import React from 'react';
import { HeartHandshake, ShieldCheck, Users, Lightbulb, Menu, Phone, Home, Scale } from 'lucide-react';

// Team Member Placeholder Data
const teamMembers = [
  {
    name: 'Sarah J. Chen',
    title: 'Founder & CEO',
    bio: 'Sarah founded CareConnect after experiencing the difficulty of finding reliable care for her own mother. Her mission is to connect every family with a trusted helper.',
    img: 'https://placehold.co/400x400/818CF8/FFFFFF?text=Sarah',
  },
  {
    name: 'David R. Lee',
    title: 'Chief Technology Officer (CTO)',
    bio: 'David ensures our platform is secure, intuitive, and efficient, leveraging technology to make the matching process seamless for both families and helpers.',
    img: 'https://placehold.co/400x400/3B82F6/FFFFFF?text=David',
  },
  {
    name: 'Dr. Emily A. Rodriguez',
    title: 'Head of Care Standards',
    bio: 'A former geriatric nurse, Dr. Rodriguez oversees helper vetting and training, guaranteeing all care provided meets the highest medical and ethical standards.',
    img: 'https://placehold.co/400x400/EC4899/FFFFFF?text=Emily',
  },
];

// Core Values Data
const coreValues = [
  { icon: HeartHandshake, title: 'Compassion First', description: 'We approach every interaction with empathy, respecting the dignity and individuality of every elder.' },
  { icon: ShieldCheck, title: 'Unwavering Trust', description: 'Safety and integrity are non-negotiable. We maintain rigorous standards for vetting, screening, and helper verification.' },
  { icon: Lightbulb, title: 'Innovative Matching', description: 'We use smart technology and human insight to create meaningful, long-lasting matches that truly benefit all parties.' },
  { icon: Scale, title: 'Fairness & Equity', description: 'We ensure transparent pricing for families and fair wages for our dedicated helpers, fostering a sustainable care ecosystem.' },
];

// Main App Component (About Us Page)
const App = () => {
  // Simple CTA Button component
  const CTAButton = ({ text, Icon, bgColor }) => (
    <a
      href="#" // Placeholder link
      className={`mt-6 inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-full shadow-lg text-white ${bgColor} hover:opacity-90 transition duration-300 transform hover:scale-[1.02]`}
    >
      <Icon className="w-5 h-5 mr-2" />
      {text}
    </a>
  );

  return (
    <div className="min-h-screen bg-white font-sans antialiased text-gray-800">
      {/* Simplified Header/Navigation for Context */}
      

      <main>
        {/* About Us Hero / Mission Section */}
        <section className="bg-indigo-50 py-16 md:py-24 border-b-4 border-indigo-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-extrabold text-indigo-900 mb-6 leading-tight">
              Our Mission: Care, Connection, Community.
            </h1>
            <p className="text-xl md:text-2xl text-indigo-700 max-w-4xl mx-auto">
              We are dedicated to building a trusted, easy-to-use platform that brings peace of mind to families and empowers compassionate helpers.
            </p>
          </div>
        </section>

        {/* Our Story Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
              <div className="mb-10 lg:mb-0">
                <img
                  className="w-full h-auto object-cover rounded-3xl shadow-2xl transform rotate-1 transition duration-500 hover:rotate-0"
                  src="https://placehold.co/800x600/EDF2F7/3B82F6?text=Family+Care+Moment"
                  alt="An elder person and a caregiver smiling together"
                  onError={(e) => { e.target.onerror = null; e.target.src = "https://placehold.co/800x600/EDF2F7/3B82F6?text=Trusted+Care" }}
                />
              </div>
              <div className="text-left">
                <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">
                  Our Journey
                </h2>
                <h3 className="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl">
                  The Story Behind CareConnect
                </h3>
                <p className="mt-6 text-lg text-gray-600">
                  CareConnect was born from a simple yet profound realization: finding reliable, compassionate, and trustworthy help for a senior loved one shouldn't be a source of stress. Our founder, like many of you, navigated the confusing, fragmented world of elderly care.
                </p>
                <p className="mt-4 text-lg text-gray-600 border-l-4 border-indigo-500 pl-4 italic bg-indigo-50 p-4 rounded-lg">
                  We built this platform to be the solution we wished we had—a single source for fully vetted helpers, transparent matching, and continuous support. We believe connection and quality care are fundamental rights, not luxuries.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Core Values Section */}
        <section className="py-16 md:py-24 bg-gray-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">
                What Guides Us
              </h2>
              <p className="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl">
                The Four Pillars of Care
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {coreValues.map((value, index) => (
                <div key={index} className="flex flex-col items-center text-center p-6 bg-white rounded-xl shadow-lg border-t-4 border-indigo-500 hover:shadow-2xl transition duration-300">
                  <div className="p-4 bg-indigo-100 text-indigo-600 rounded-full mb-4">
                    <value.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Meet the Team Section */}
        <section className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">
                The People Behind the Platform
              </h2>
              <p className="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl">
                Meet Our Leadership
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {teamMembers.map((member, index) => (
                <div key={index} className="text-center p-6 bg-gray-50 rounded-xl shadow-md hover:shadow-xl transition duration-300">
                  <img
                    className="w-32 h-32 rounded-full mx-auto object-cover mb-4 border-4 border-indigo-500"
                    src={member.img}
                    alt={member.name}
                    onError={(e) => { e.target.onerror = null; e.target.src = `https://placehold.co/400x400/818CF8/FFFFFF?text=${member.name.split(' ')[0]}` }}
                  />
                  <h4 className="text-xl font-bold text-gray-900">{member.name}</h4>
                  <p className="text-indigo-600 font-medium mb-3">{member.title}</p>
                  <p className="text-sm text-gray-600">{member.bio}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final Call to Action */}
        <section className="bg-indigo-600 py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-extrabold text-white mb-4">
              Ready to Find Peace of Mind?
            </h2>
            <p className="text-xl text-indigo-100 mb-8">
              Explore our vetted helpers or learn how you can join our compassionate community.
            </p>
            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
                <CTAButton text="Find Care Now" Icon={Users} bgColor="bg-green-500" />
                <CTAButton text="Contact Our Team" Icon={Phone} bgColor="bg-indigo-800" />
            </div>
          </div>
        </section>
      </main>

      {/* Simplified Footer */}
      <footer className="bg-gray-900 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sm text-gray-400">
          &copy; {new Date().getFullYear()} CareConnect. Connecting families with compassion.
        </div>
      </footer>
    </div>
  );
};

export default App;
