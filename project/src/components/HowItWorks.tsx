import React from 'react';
import { Calendar, MapPin, CheckCircle } from 'lucide-react';

const HowItWorks = () => {
  const steps = [
    {
      icon: Calendar,
      number: '01',
      title: 'Alege pachetul și rezervă online',
      description: 'Selectează pachetul perfect și rezervă programarea în mai puțin de 60 de secunde prin sistemul nostru online simplu.',
      color: 'bg-blue-500'
    },
    {
      icon: MapPin,
      number: '02',
      title: 'Aduci mașina la atelierul nostru',
      description: 'Vizitează atelierul nostru profesional echipat cu toate instrumentele și produsele necesare pentru cel mai bun rezultat.',
      color: 'bg-purple-500'
    },
    {
      icon: CheckCircle,
      number: '03',
      title: 'Pleci mulțumit cu garanție',
      description: 'Bucură-te de vehiculul tău proaspăt detaliat cu garanția noastră de satisfacție și suportul continuu pentru clienți.',
      color: 'bg-green-500'
    }
  ];

  return (
    <section id="how-it-works" className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-r from-black via-dark-charcoal to-black overflow-hidden">
      {/* Flowing background */}
      <div className="absolute inset-0 bg-gradient-to-br from-brand-yellow/4 via-transparent to-brand-yellow/2"></div>
      <div className="absolute top-1/3 right-4 sm:right-10 lg:right-20 w-22 h-22 sm:w-32 sm:h-32 lg:w-44 lg:h-44 bg-brand-yellow/6 rounded-full blur-2xl animate-gentle-pulse"></div>
      <div className="absolute bottom-1/3 left-4 sm:left-10 lg:left-20 w-18 h-18 sm:w-24 sm:h-24 lg:w-36 lg:h-36 bg-brand-yellow/8 rounded-full blur-xl animate-subtle-drift"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Cum Funcționează
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto px-4">
            Să-ți faci mașina detaliată nu a fost niciodată mai ușor. Procesul nostru simplificat te pune înapoi pe drum cu o strălucire de calitate showroom.
          </p>
        </div>

        <div className="relative">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 sm:gap-10 lg:gap-12">
            {steps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="relative text-center">
                  {/* Step Circle */}
                  <div className="relative mx-auto mb-6 sm:mb-8">
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-medium-charcoal rounded-full shadow-2xl flex items-center justify-center mx-auto border-3 sm:border-4 border-brand-yellow/30 relative z-10">
                      <Icon size={28} className="sm:w-8 sm:h-8 text-brand-yellow" />
                    </div>
                    <div className="absolute -top-1.5 sm:-top-2 -right-1.5 sm:-right-2 w-6 h-6 sm:w-8 sm:h-8 bg-brand-yellow text-black rounded-full flex items-center justify-center text-xs sm:text-sm font-bold">
                      {step.number}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="space-y-3 sm:space-y-4 px-4">
                    <h3 className="text-xl sm:text-2xl font-bold text-white leading-tight">
                      {step.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
                      {step.description}
                    </p>
                  </div>

                  {/* Mobile Connection */}
                  {index < steps.length - 1 && (
                    <div className="lg:hidden flex justify-center mt-6 sm:mt-8">
                      <div className="w-0.5 sm:w-1 h-8 sm:h-12 bg-medium-charcoal rounded-full"></div>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/20 to-transparent"></div>
    </section>
  );
};

export default HowItWorks;