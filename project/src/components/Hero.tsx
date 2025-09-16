import React from 'react';
import { ArrowRight, Play } from 'lucide-react';

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-black pt-16 sm:pt-20">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <video
          src="videos/hero.mp4" // replace with your video link
          autoPlay
          loop
          muted
          playsInline
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-black/85 via-black/70 to-black/90"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-black/50"></div>
        
        {/* Animated background elements */}
        <div className="absolute top-20 left-4 sm:left-10 w-16 h-16 sm:w-32 sm:h-32 bg-brand-yellow/8 rounded-full blur-xl animate-gentle-pulse"></div>
        <div className="absolute bottom-32 right-4 sm:right-20 w-24 h-24 sm:w-48 sm:h-48 bg-brand-yellow/4 rounded-full blur-2xl animate-subtle-drift"></div>
        <div className="absolute top-1/2 left-1/4 w-12 h-12 sm:w-24 sm:h-24 bg-brand-yellow/6 rounded-full blur-lg animate-float"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <div className="max-w-5xl mx-auto space-y-6 sm:space-y-8">
            <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold text-white leading-tight text-center">
              Perfecțiune în detalii.
              <span className="block text-brand-yellow">Strălucire care durează.</span>
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-gray-200 max-w-3xl mx-auto text-center px-2">
              Tratamente avansate, finisaj impecabil și protecție de durată, pentru ca mașina ta să arate mereu ca în prima zi.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4 lg:space-x-6 px-4">
              <a
                href="#booking"
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 bg-brand-yellow text-black text-base sm:text-lg font-bold rounded-lg sm:rounded-xl hover:bg-yellow-400 hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Ofertă Gratuită</span>
                <ArrowRight size={18} className="sm:w-5 sm:h-5" />
              </a>
              
              <a
                href="#pricing"
                className="w-full sm:w-auto px-6 sm:px-8 py-3 sm:py-4 border-2 border-brand-yellow text-brand-yellow text-base sm:text-lg font-bold rounded-lg sm:rounded-xl hover:bg-brand-yellow hover:text-black transition-all duration-300 flex items-center justify-center space-x-2"
              >
                <span>Vezi Servicii</span>
                <Play size={14} className="sm:w-4 sm:h-4" />
              </a>
            </div>

        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 sm:bottom-8 left-1/2 transform -translate-x-1/2">
        <div className="w-5 h-8 sm:w-6 sm:h-10 border-2 border-brand-yellow/50 rounded-full flex justify-center">
          <div className="w-0.5 sm:w-1 h-2 sm:h-3 bg-brand-yellow rounded-full mt-1.5 sm:mt-2 animate-bounce"></div>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/30 to-transparent"></div>
    </section>
  );
};

export default Hero;