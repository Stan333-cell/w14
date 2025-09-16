import React from 'react';
import { ArrowRight, Phone, Calendar } from 'lucide-react';

interface CTABlockProps {
  id: string;
  headline: string;
  subheadline?: string;
  buttonText: string;
}

const CTABlock: React.FC<CTABlockProps> = ({ 
  id, 
  headline, 
  subheadline, 
  buttonText
}) => {
  return (
    <section 
      id={id}
      className="py-10 sm:py-12 lg:py-16 xl:py-20 bg-black relative overflow-hidden"
    >
      {/* Background Elements */}
      <div className="absolute inset-0">
        {/* Large visible side orb */}
        <div className="absolute top-1/2 -translate-y-1/2 -right-8 sm:-right-16 lg:-right-32 w-20 h-20 sm:w-40 sm:h-40 lg:w-80 lg:h-80 bg-gradient-to-l from-yellow-400/15 via-yellow-500/8 to-transparent rounded-full blur-2xl animate-pulse"></div>
        
        {/* Large animated orbs */}
        <div className="absolute top-3 left-3 sm:top-5 sm:left-5 lg:top-10 lg:left-10 w-8 h-8 sm:w-16 sm:h-16 lg:w-32 lg:h-32 bg-yellow-400/10 rounded-full blur-2xl animate-pulse"></div>
        <div className="absolute top-1/4 right-5 sm:right-10 lg:right-20 w-12 h-12 sm:w-24 sm:h-24 lg:w-48 lg:h-48 bg-yellow-500/5 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute bottom-5 left-1/4 sm:bottom-10 lg:bottom-20 w-16 h-16 sm:w-32 sm:h-32 lg:w-64 lg:h-64 bg-yellow-400/8 rounded-full blur-3xl animate-pulse delay-500"></div>
        <div className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 lg:bottom-10 lg:right-10 w-10 h-10 sm:w-20 sm:h-20 lg:w-40 lg:h-40 bg-yellow-300/6 rounded-full blur-2xl animate-pulse delay-700"></div>
        
        {/* Medium orbs */}
        <div className="absolute top-1/3 left-1/2 w-6 h-6 sm:w-12 sm:h-12 lg:w-24 lg:h-24 bg-gray-400/5 rounded-full blur-xl animate-pulse delay-300"></div>
        <div className="absolute bottom-1/3 right-1/3 w-7 h-7 sm:w-14 sm:h-14 lg:w-28 lg:h-28 bg-yellow-400/7 rounded-full blur-xl animate-pulse delay-1200"></div>
        <div className="absolute top-2/3 left-1/3 w-5 h-5 sm:w-10 sm:h-10 lg:w-20 lg:h-20 bg-gray-300/4 rounded-full blur-lg animate-pulse delay-800"></div>
        
        {/* Small floating orbs */}
        <div className="hidden lg:block absolute top-16 right-1/4 w-3 h-3 bg-yellow-400/40 rounded-full animate-pulse delay-200"></div>
        <div className="hidden lg:block absolute top-1/2 left-16 w-2 h-2 bg-yellow-300/50 rounded-full animate-pulse delay-600"></div>
        <div className="hidden lg:block absolute bottom-1/4 left-1/2 w-4 h-4 bg-yellow-500/30 rounded-full animate-pulse delay-900"></div>
        <div className="hidden lg:block absolute bottom-16 right-16 w-2 h-2 bg-gray-400/40 rounded-full animate-pulse delay-400"></div>
        <div className="hidden lg:block absolute top-1/3 right-1/2 w-3 h-3 bg-yellow-400/35 rounded-full animate-pulse delay-1100"></div>
        
        {/* Tiny scattered dots */}
        <div className="hidden xl:block absolute top-24 left-1/3 w-1 h-1 bg-yellow-400/60 rounded-full animate-pulse delay-100"></div>
        <div className="hidden xl:block absolute top-3/4 right-1/4 w-1 h-1 bg-gray-300/50 rounded-full animate-pulse delay-1300"></div>
        <div className="hidden xl:block absolute bottom-32 left-2/3 w-1 h-1 bg-yellow-300/70 rounded-full animate-pulse delay-500"></div>
        <div className="hidden xl:block absolute top-40 right-1/3 w-1 h-1 bg-yellow-500/50 rounded-full animate-pulse delay-800"></div>
      </div>

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <div className="mb-6 sm:mb-8 lg:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-3 sm:mb-4 lg:mb-6 leading-tight px-2">
              {id === 'cta-mid' ? (
                <>
                  Ești pregătit să-ți transformi
                  <span className="block text-yellow-400">mașina?</span>
                </>
              ) : (
                <>
                  Mașina ta merită
                  <span className="block text-yellow-400">cel mai bun tratament</span>
                </>
              )}
            </h2>
            {subheadline && (
              <p className="text-sm sm:text-base md:text-lg lg:text-xl xl:text-2xl text-gray-300 mb-4 sm:mb-6 lg:mb-8 max-w-2xl mx-auto leading-relaxed px-4">
                {subheadline}
              </p>
            )}
            {id === 'cta-mid' && (
              <p className="text-gray-300 max-w-2xl mx-auto mb-6 sm:mb-8 lg:mb-12 text-sm sm:text-base md:text-lg lg:text-xl px-4 leading-relaxed">
                Programează-ți acum o vizită și experimentează diferența pe care o face detailing-ul profesional.
              </p>
            )}
          </div>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 lg:gap-6 justify-center items-center mb-8 sm:mb-12 lg:mb-16 px-4">
            <a
              href="#booking"
              className="group bg-yellow-500 hover:bg-yellow-400 text-black px-5 sm:px-6 lg:px-8 xl:px-10 py-3 sm:py-3.5 lg:py-4 xl:py-5 rounded-lg font-bold text-sm sm:text-base lg:text-lg xl:text-xl transition-all duration-300 hover:shadow-2xl hover:shadow-yellow-500/25 hover:scale-105 flex items-center space-x-2 w-full sm:w-auto justify-center"
            >
              <Calendar className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
              <span>Programează-te</span>
              <ArrowRight className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="tel:+1234567890"
              className="group border-2 border-yellow-500 text-yellow-500 hover:bg-yellow-500 hover:text-black px-5 sm:px-6 lg:px-8 xl:px-10 py-3 sm:py-3.5 lg:py-4 xl:py-5 rounded-lg font-bold text-sm sm:text-base lg:text-lg xl:text-xl transition-all duration-300 flex items-center space-x-2 w-full sm:w-auto justify-center"
            >
              <Phone className="w-4 h-4 sm:w-5 sm:h-5 lg:w-6 lg:h-6" />
              <span>Sună acum</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTABlock;