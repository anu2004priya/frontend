'use client';
import React from 'react';
import {
  HeartHandshake,
  ShieldCheck,
  Users,
  Search,
  Handshake,
  ChevronRight,
  Home,
  Phone,
} from 'lucide-react';

// ✅ Primary Button Component
const PrimaryButton = ({ icon: Icon, text, onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center justify-center space-x-2 px-8 py-4 text-lg font-semibold rounded-full shadow-xl transition-all duration-300 transform hover:scale-[1.02] bg-indigo-600 text-white hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-300"
  >
    <Icon className="w-6 h-6" />
    <span>{text}</span>
  </button>
);

// ✅ Secondary Button Component
const SecondaryButton = ({ icon: Icon, text, onClick }) => (
  <button
    onClick={onClick}
    className="flex items-center justify-center space-x-2 px-8 py-4 text-lg font-semibold rounded-full shadow-lg transition-all duration-300 transform hover:bg-white hover:text-indigo-600 border-2 border-indigo-600 bg-white text-indigo-600 focus:outline-none focus:ring-4 focus:ring-indigo-300"
  >
    <Icon className="w-6 h-6" />
    <span>{text}</span>
  </button>
);

// ✅ Main App Component
const App = () => {
  const currentYear = new Date().getFullYear();

  const features = [
    {
      icon: HeartHandshake,
      title: 'Compassionate Matching',
      description:
        'We connect your loved ones with verified helpers whose skills and personality perfectly match their needs for companionship and support.',
      color: 'text-rose-500',
    },
    {
      icon: ShieldCheck,
      title: 'Trusted & Vetted Helpers',
      description:
        'Every helper undergoes a rigorous background check, detailed interviews, and training to ensure safety and peace of mind for your family.',
      color: 'text-indigo-500',
    },
    {
      icon: Users,
      title: 'Flexible Care Options',
      description:
        'From hourly visits and daily assistance to specialized medical care, easily schedule the support that fits your specific, evolving requirements.',
      color: 'text-teal-500',
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50 font-sans antialiased text-gray-800">
      <main>
        {/* ✅ Hero Section */}
        <section className="bg-gradient-to-br from-indigo-50 to-white py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
              Compassionate Care, Seamlessly Connected
            </h1>
            <p className="text-xl md:text-2xl text-gray-600 max-w-3xl mx-auto mb-10">
              Finding the perfect helper for your elderly loved one has never
              been easier. We connect families with trusted, local caregivers
              who bring peace of mind.
            </p>

            <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-6">
              <PrimaryButton
                icon={Search}
                text="Find a Helper Now"
                onClick={() => console.log('Navigate to Find Helper page')}
              />
              <SecondaryButton
                icon={Handshake}
                text="Join as a Helper"
                onClick={() => console.log('Navigate to Helper Registration page')}
              />
            </div>
          </div>
        </section>

        {/* ✅ Features Section */}
        <section id="features" className="py-16 md:py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-12">
              <h2 className="text-base text-indigo-600 font-semibold tracking-wide uppercase">
                Why Choose Us?
              </h2>
              <p className="mt-2 text-4xl font-extrabold text-gray-900 sm:text-5xl">
                The Care and Trust Your Family Deserves
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-8 rounded-xl shadow-lg hover:shadow-2xl transition duration-300 transform hover:-translate-y-1 border-t-4 border-indigo-500"
                >
                  <div
                    className={`p-3 inline-flex items-center justify-center rounded-full bg-indigo-100 mb-4 ${feature.color}`}
                  >
                    <feature.icon className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-gray-900 mb-3">
                    {feature.title}
                  </h3>
                  <p className="text-gray-600">{feature.description}</p>
                  <a
                    href="#"
                    className="mt-4 flex items-center text-indigo-600 font-medium hover:text-indigo-800 transition"
                  >
                    Learn More <ChevronRight className="w-4 h-4 ml-1" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ✅ Stats Section */}
        <section className="bg-indigo-600 py-16 md:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white text-center">
            <h2 className="text-3xl font-extrabold mb-8">
              Joining Families with Trusted Support
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              <div className="p-4">
                <p className="text-5xl font-bold">15K+</p>
                <p className="mt-2 text-lg">Verified Helpers</p>
              </div>
              <div className="p-4">
                <p className="text-5xl font-bold">98%</p>
                <p className="mt-2 text-lg">Family Satisfaction</p>
              </div>
              <div className="p-4">
                <p className="text-5xl font-bold">50+</p>
                <p className="mt-2 text-lg">Care Specialties</p>
              </div>
              <div className="p-4">
                <p className="text-5xl font-bold">24/7</p>
                <p className="mt-2 text-lg">Support Available</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* ✅ Footer */}
      <footer className="bg-gray-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 border-b border-gray-700 pb-8 mb-8">
            <div>
              <a
                href="#"
                className="flex items-center space-x-2 text-2xl font-bold text-indigo-400 mb-4"
              >
                <HeartHandshake className="w-6 h-6" />
                <span>CareConnect</span>
              </a>
              <p className="text-sm text-gray-400">
                Connecting you with compassionate elderly care.
              </p>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-indigo-400 transition">
                    Home
                  </a>
                </li>
                <li>
                  <a href="#about" className="hover:text-indigo-400 transition">
                    About Us
                  </a>
                </li>
                <li>
                  <a href="#features" className="hover:text-indigo-400 transition">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-indigo-400 transition">
                    FAQ
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400 text-sm">
                <li>
                  <a href="#" className="hover:text-indigo-400 transition">
                    Help Center
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-indigo-400 transition">
                    Privacy Policy
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-indigo-400 transition">
                    Terms of Service
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-indigo-400 transition">
                    Site Map
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <h4 className="text-lg font-semibold mb-4">Get In Touch</h4>
              <p className="flex items-center space-x-2 text-sm text-gray-400">
                <Home className="w-4 h-4" />
                <span>123 Care Street, Anytown, CA 90210</span>
              </p>
              <p className="flex items-center space-x-2 text-sm text-gray-400 mt-2">
                <Phone className="w-4 h-4" />
                <span>(555) 555-CARE</span>
              </p>
            </div>
          </div>

          <div className="text-center text-sm text-gray-500 pt-4">
            &copy; {currentYear} CareConnect. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default App;
