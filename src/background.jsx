import React, {useState} from 'react';
import { motion } from 'framer-motion';
import Logo from './assets/xo-logo.png';
import BackgroundImage from './assets/background.png';


const HeroSection = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <div className="relative w-full min-h-screen bg-gradient-to-b from-green-100 via-white to-green-50 flex flex-col overflow-hidden">
      {/* Transparent Navbar */}
      <nav className="w-full bg-transparent z-50">
        <div className="container mx-auto flex justify-between items-center py-4 px-6 md:px-12">
          {/* Logo and Title */}
          <div className="flex items-center space-x-2 relative">
            <div className="relative">
              <div className="absolute inset-0 rounded-full bg-white/60 blur-lg"></div>
              <img 
                src={Logo}
                alt="Xogrammer Logo" 
                className="relative w-12 h-12 sm:w-14 sm:h-14 md:w-16 md:h-16 drop-shadow-xl transition-all duration-300"
              />
            </div>
            <h1 className="text-[10px] sm:text-xs md:text-sm font-bold text-green-600 whitespace-nowrap transition-all duration-300">
            Xogrammer
            </h1>
          </div>

          {/* Desktop Menu */}
          <ul className="hidden md:flex space-x-8 text-gray-900 font-medium">
            <li><a href="#home" className="hover:text-green-600 transition">Home</a></li>
            <li><a href="#about" className="hover:text-green-600 transition">About</a></li>
            <li><a href="#services" className="hover:text-green-600 transition">Services</a></li>
            <li><a href="#testimonials" className="hover:text-green-600 transition">Testimonials</a></li>
            <li><a href="#contact" className="hover:text-green-600 transition">Contact</a></li>
          </ul>

          {/* Hamburger Menu */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-green-600 focus:outline-none"
          >
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-8 h-8">
              {menuOpen ? (
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              ) : (
                <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>

        {/* Mobile Dropdown Menu */}
        {menuOpen && (
          <div className="md:hidden bg-white/90 backdrop-blur-md shadow-lg text-center py-4 space-y-4 animate-fadeIn">
            <a href="#home" className="block text-gray-900 hover:text-green-600">Home</a>
            <a href="#about" className="block text-gray-900 hover:text-green-600">About</a>
            <a href="#services" className="block text-gray-900 hover:text-green-600">Services</a>
            <a href="#testimonials" className="block text-gray-900 hover:text-green-600">Testimonials</a>
            <a href="#contact" className="block text-gray-900 hover:text-green-600">Contact</a>
            <a href="#contact" className="inline-block bg-gradient-to-r from-green-600 to-green-400 text-white px-6 py-2 rounded-full font-semibold hover:from-green-700 hover:to-green-500 transition">Get Started</a>
          </div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="flex flex-col md:flex-row justify-between items-center w-full mt-8 md:mt-20 px-6 md:px-16 lg:px-24 py-8 md:py-20 overflow-hidden">
        {/* Text Content */}
        <motion.div 
          className="flex-1 max-w-lg md:max-w-xl text-center md:text-left"
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
        >
          <h1 className="text-2xl sm:text-3xl md:text-5xl font-extrabold text-green-600 mb-4 leading-tight">
            Empower Your Vision with <span className="text-black">Xogrammer</span>
          </h1>
          <p className="text-gray-700 text-base sm:text-lg md:text-xl mb-8">
            Websites • Mobile Apps • Custom Software Solutions
          </p>
          <a href="#services" className="bg-gradient-to-r from-green-600 to-green-400 hover:from-green-700 hover:to-green-500 text-white font-semibold px-6 py-2 sm:px-8 sm:py-3 rounded-full transition-colors inline-block shadow-md text-sm sm:text-base">
            Learn More
          </a>
        </motion.div>

        {/* Hero Image */}
        <motion.div 
          className="flex-1 mt-12 md:mt-0 flex justify-center w-full"
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
        >
          <img
            src={BackgroundImage}
            alt="Software Development Illustration"
            className="w-full h-auto object-cover lg:object-contain drop-shadow-lg"
            style={{ maxWidth: '100%', borderRadius: '8px' }}
          />
        </motion.div>
      </section>
    </div>
  );
};

export default HeroSection;
