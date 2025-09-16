import React from 'react';
import { Sparkles, Shield, Droplets, Palette, Car, Zap } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: Sparkles,
      title: 'DETAILING COMPLET',
      description: 'Servicii complete de detailing exterior și interior',
      image: 'images/detailing.jpg'
    },
    {
      icon: Shield,
      title: 'PROTECȚIE CERAMICĂ',
      description: 'Protecție profesională cu acoperire ceramică',
      image: 'images/ceramic.jpg'
    },
    {
      icon: Droplets,
      title: 'RECONDIȚIONARE FARURI',
      description: 'Recondiționam farurile și le facem să arate ca în prima zi',
      image: 'images/faruri.jpg'
    },
    {
      icon: Palette,
      title: 'FOLIE PROTECȚIE VOPSEA',
      description: 'Instalare folie protectoare transparentă',
      image: 'images/folie.jpg'
    },
    {
      icon: Car,
      title: 'POLISH',
      description: 'Eliminam zgârieturile și alte imperfecțiuni',
      image: 'images/polish.jpg'
    },
    {
      icon: Zap,
      title: 'OZONIFICARE',
      description: 'Elimină bacteriile și mirosurile neplăcute, rapid și eficient.',
      image: 'images/ozonificare.jpg'
    }
  ];

  return (
    <section id="services" className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-b from-black via-dark-charcoal to-black overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 bg-gradient-soft"></div>
      <div className="absolute top-20 right-4 sm:right-10 w-32 h-32 sm:w-64 sm:h-64 bg-brand-yellow/4 rounded-full blur-3xl animate-gentle-pulse"></div>
      <div className="absolute bottom-20 left-4 sm:left-10 w-24 h-24 sm:w-48 sm:h-48 bg-brand-yellow/6 rounded-full blur-2xl animate-subtle-drift"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Serviciile Noastre
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto px-4">
            Servicii profesionale de detailing auto concepute pentru a menține vehiculul tău în cea mai bună formă
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {services.map((service, index) => {
            const Icon = service.icon;
            
            return (
              <div
                key={index}
                className="group relative overflow-hidden rounded-xl sm:rounded-2xl shadow-2xl transition-all duration-500 hover:shadow-3xl hover:-translate-y-1 sm:hover:-translate-y-2 cursor-pointer h-56 sm:h-64 lg:h-80"
              >
                {/* Background Image */}
                <div className="absolute inset-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-gradient-to-br from-black/60 via-black/40 to-black/70 group-hover:from-black/70 group-hover:via-black/50 group-hover:to-black/80 transition-all duration-500"></div>
                  {/* Brand color overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-yellow/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                </div>

                {/* Content */}
                <div className="relative z-10 h-full flex flex-col justify-between p-4 sm:p-6 lg:p-8">
                  {/* Icon */}
                  <div className="flex justify-start">
                    <div className="p-2 sm:p-3 bg-black/50 backdrop-blur-sm rounded-lg sm:rounded-xl border border-brand-yellow/30 group-hover:bg-brand-yellow/20 group-hover:border-brand-yellow/60 transition-all duration-300">
                      <Icon size={20} className="sm:w-6 sm:h-6 text-brand-yellow" />
                    </div>
                  </div>

                  {/* Title and Description */}
                  <div className="space-y-2 sm:space-y-3">
                    <h3 className="text-lg sm:text-xl lg:text-2xl xl:text-3xl font-bold text-white leading-tight tracking-wide">
                      {service.title}
                    </h3>
                    <p className="text-gray-200 text-xs sm:text-sm lg:text-base leading-relaxed opacity-90 group-hover:opacity-100 transition-opacity duration-300">
                      {service.description}
                    </p>
                    
                    {/* Learn More Button */}
                    <div className="pt-1 sm:pt-2 opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300">
                      <div className="inline-flex items-center space-x-2 text-brand-yellow font-semibold text-xs sm:text-sm lg:text-base hover:text-yellow-300 transition-colors duration-300">
                        <span>Află Mai Mult</span>
                        <div className="w-4 sm:w-6 h-0.5 bg-brand-yellow hover:w-6 sm:hover:w-8 hover:bg-yellow-300 transition-all duration-300"></div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Hover Border Effect */}
                <div className="absolute inset-0 border-2 border-transparent group-hover:border-brand-yellow/50 rounded-xl sm:rounded-2xl transition-all duration-300"></div>
              </div>
            );
          })}
        </div>

        {/* Call to Action */}
        <div className="text-center mt-12 sm:mt-16">
          <button className="px-6 sm:px-8 py-3 sm:py-4 bg-brand-yellow text-black font-bold rounded-lg sm:rounded-xl hover:bg-yellow-400 transition-all duration-200 shadow-lg hover:shadow-xl text-sm sm:text-base">
            Vezi Toate Serviciile
          </button>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/20 to-transparent"></div>
    </section>
  );
};

export default Services;