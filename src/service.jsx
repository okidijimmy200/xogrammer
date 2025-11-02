import React from 'react';
import { Code, Smartphone, Globe } from 'lucide-react';

const ServicesSection = () => {
  return (
    <section className="w-full bg-gradient-to-b from-white to-green-50 py-20 px-6 md:px-16 lg:px-24 text-center">
      {/* Heading and Description */}
      <div className="max-w-3xl mx-auto mb-16">
        <h2 className="text-3xl md:text-5xl font-extrabold text-gray-900 mb-4">
          Empower Your Vision with <span className="text-green-600">Xogrammer</span>
        </h2>
        <p className="text-gray-600 text-base md:text-lg leading-relaxed">
          Discover the excellence of Xogrammer, your premier end-to-end software development partner. Elevate your projects and platforms with our dedicated team of full-stack developers, ensuring rapid, cost-effective, and scalable solutions tailored to meet your unique business needs.
        </p>
      </div>

      {/* Services Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Card 1: Custom Software */}
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 transition-all duration-300 flex flex-col items-center text-center">
          <div className="bg-green-100 p-4 rounded-full mb-6">
            <Code className="text-green-600 w-10 h-10" fill="#52E81C" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Custom Software</h3>
          <p className="text-gray-600 text-sm md:text-base mb-6">
            Xogrammer’s custom software team designs, creates, deploys, and maintains solutions for a wide range of users, corporations, and organizations.
          </p>
          <a href="#services" className="bg-gradient-to-r from-green-600 to-green-400 text-white font-semibold px-6 py-2 rounded-full hover:from-green-700 hover:to-green-500 transition">
            Learn More
          </a>
        </div>

        {/* Card 2: Mobile Applications */}
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 transition-all duration-300 flex flex-col items-center text-center">
          <div className="bg-green-100 p-4 rounded-full mb-6">
            <Smartphone className="text-green-600 w-10 h-10" fill="#52E81C" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Mobile Applications</h3>
          <p className="text-gray-600 text-sm md:text-base mb-6">
            Need an app that fits your company’s vision? Xogrammer’s skilled developers build mobile applications that connect creativity with performance.
          </p>
          <a href="#services" className="bg-gradient-to-r from-green-600 to-green-400 text-white font-semibold px-6 py-2 rounded-full hover:from-green-700 hover:to-green-500 transition">
            Learn More
          </a>
        </div>

        {/* Card 3: Websites */}
        <div className="bg-white rounded-2xl shadow-lg hover:shadow-2xl p-8 transition-all duration-300 flex flex-col items-center text-center">
          <div className="bg-green-100 p-4 rounded-full mb-6">
            <Globe className="text-green-600 w-10 h-10" fill="#52E81C" />
          </div>
          <h3 className="text-xl font-bold text-gray-900 mb-3">Websites</h3>
          <p className="text-gray-600 text-sm md:text-base mb-6">
            Xogrammer delivers responsive, secure, and high-performing websites. Whether static or dynamic, we ensure your online presence stands out.
          </p>
          <a href="#services" className="bg-gradient-to-r from-green-600 to-green-400 text-white font-semibold px-6 py-2 rounded-full hover:from-green-700 hover:to-green-500 transition">
            Learn More
          </a>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;