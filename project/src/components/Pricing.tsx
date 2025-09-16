import React from 'react';
import { Check, Star, ArrowRight } from 'lucide-react';

const Pricing = () => {
  const tiers = [
    {
      name: 'Bronze',
      price: 0,
      popular: false,
      description: 'Perfect pentru întreținerea regulată și curățenia de bază',
      features: [
        'Spălare exterioară cu șampon profesional',
        'Aspirare și dezinfectare interior',
        'Curățare geamuri interior și exterior',
        'Curățare și tratare anvelope',
        'Ștergere de bază interior',
        'Aplicare odorizant'
      ],
      color: 'from-amber-600 to-amber-800',
      borderColor: 'border-amber-500/30',
      hoverBorderColor: 'hover:border-amber-500/60'
    },
    {
      name: 'Gold',
      price: 0,
      popular: true,
      description: 'Cea mai populară alegere pentru detailing complet',
      features: [
        'Tot din pachetul Bronze',
        'Curățare și îngrijire tapițerie/piele',
        'Hidratare bord și plastice',
        'Curățare profundă covorașe',
        'Curățare praguri uși',
        'Decontaminare vopsea',
        'Curățare carcasa roților',
        'Polisare crom și ornamente'
      ],
      color: 'from-yellow-500 to-yellow-600',
      borderColor: 'border-brand-yellow/50',
      hoverBorderColor: 'hover:border-brand-yellow'
    },
    {
      name: 'Platinum',
      price: 0,
      popular: false,
      description: 'Protecție supremă și finisaj de showroom',
      features: [
        'Tot din pachetul Gold',
        'Ceară solidă sau protecție ceramică',
        'Acoperire ceramică piele și plastic',
        'Curățare și tratare compartiment motor',
        'Restaurare faruri',
        'Corecție vopsea (zgârieturi minore)',
        'Protecție UV interior',
        'Garanție protecție 3 luni'
      ],
      color: 'from-slate-400 to-slate-600',
      borderColor: 'border-slate-400/30',
      hoverBorderColor: 'hover:border-slate-400/60'
    }
  ];

  return (
    <section id="pricing" className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-black via-medium-charcoal to-black overflow-hidden">
      {/* Enhanced background effects */}
      <div className="absolute inset-0 bg-gradient-soft"></div>
      <div className="absolute inset-0 bg-pattern-subtle"></div>
      <div className="absolute top-20 left-1/4 w-32 h-32 sm:w-64 sm:h-64 bg-brand-yellow/4 rounded-full blur-3xl animate-gentle-pulse"></div>
      <div className="absolute bottom-20 right-1/4 w-40 h-40 sm:w-80 sm:h-80 bg-brand-yellow/3 rounded-full blur-3xl animate-subtle-drift"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold text-white mb-4 sm:mb-6">
            Prețurile Noastre
          </h2>
          <p className="text-base sm:text-lg lg:text-xl xl:text-2xl text-gray-300 max-w-4xl mx-auto mb-3 sm:mb-4 px-4">
            Alege pachetul perfect pentru nevoile vehiculului tău
          </p>
          <p className="text-sm sm:text-base lg:text-lg text-gray-400 max-w-3xl mx-auto px-4">
            Toate pachetele includ garanția noastră de satisfacție 100% și produse de calitate profesională
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-6">
          {tiers.map((tier, index) => (
            <div key={index} className="relative group">
              {/* Popular Badge */}
              {tier.popular && (
                <div className="absolute -top-3 sm:-top-4 left-1/2 transform -translate-x-1/2 z-10 group-hover:-translate-y-1 sm:group-hover:-translate-y-2 transition-all duration-500">
                  <div className="bg-brand-yellow text-black px-4 sm:px-6 py-1.5 sm:py-2 rounded-full text-xs sm:text-sm font-bold shadow-lg">
                    Cel Mai Popular
                  </div>
                </div>
              )}
              
              <div
                className={`relative bg-gradient-to-br from-dark-charcoal to-medium-charcoal rounded-3xl shadow-2xl border-2 overflow-hidden transition-all duration-500 hover:shadow-3xl hover:-translate-y-2 ${
                  tier.popular 
                    ? 'border-brand-yellow/60 ring-2 ring-brand-yellow/30 sm:scale-105' 
                    : `${tier.borderColor} ${tier.hoverBorderColor}`
                }`}
              >
              {/* Gradient accent */}
              <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${tier.color}`}></div>
              
              <div className={`p-6 sm:p-8 ${tier.popular ? 'pt-10 sm:pt-12' : 'pt-6 sm:pt-8'}`}>
                {/* Package name and description */}
                <div className="text-center mb-6 sm:mb-8">
                  <h3 className="text-2xl sm:text-3xl font-bold text-white mb-2 sm:mb-3">
                    {tier.name}
                  </h3>
                  <p className="text-gray-300 text-sm leading-relaxed mb-4 sm:mb-6 px-2">
                    {tier.description}
                  </p>
                  
                  {/* Price */}
                  <div className="mb-4 sm:mb-6">
                    <div className="flex items-baseline justify-center">
                      <span className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
                        {tier.price} LEI
                      </span>
                      <span className="text-gray-400 ml-2 text-xs sm:text-sm">începând de la</span>
                    </div>
                    <p className="text-xs sm:text-sm text-gray-400 mt-2 px-2">
                      *Prețul poate varia în funcție de mărimea și starea vehiculului
                    </p>
                  </div>
                </div>
                
                {/* Features list */}
                <div className="space-y-3 sm:space-y-4 mb-6 sm:mb-8">
                  {tier.features.map((feature, fIndex) => (
                    <div key={fIndex} className="flex items-start space-x-3">
                      <div className="flex-shrink-0 mt-0.5">
                        <div className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full bg-gradient-to-r ${tier.color} flex items-center justify-center`}>
                          <Check size={10} className="sm:w-3 sm:h-3 text-white" />
                        </div>
                      </div>
                      <span className="text-gray-300 text-xs sm:text-sm leading-relaxed">
                        {feature}
                      </span>
                    </div>
                  ))}
                </div>
                
                {/* CTA Button */}
                <button className={`w-full py-3 sm:py-4 font-bold rounded-lg sm:rounded-xl transition-all duration-300 flex items-center justify-center space-x-2 text-sm sm:text-base ${
                  tier.popular
                    ? 'bg-brand-yellow text-black hover:bg-yellow-400 hover:shadow-lg'
                    : 'bg-transparent border-2 border-white/20 text-white hover:bg-white hover:text-black hover:shadow-lg'
                }`}>
                  <span>Alege {tier.name}</span>
                  <ArrowRight size={14} className="sm:w-4 sm:h-4" />
                </button>
              </div>

              {/* Hover effect overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-brand-yellow/5 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>
        
        {/* Bottom CTA section */}
        <div className="text-center mt-12 sm:mt-16 p-6 sm:p-8 bg-gradient-to-r from-dark-charcoal to-medium-charcoal rounded-xl sm:rounded-2xl border border-brand-yellow/20">
          <h3 className="text-xl sm:text-2xl font-bold text-white mb-3 sm:mb-4">
            Ai nevoie de ceva personalizat?
          </h3>
          <p className="text-sm sm:text-base text-gray-300 mb-4 sm:mb-6 max-w-2xl mx-auto px-4">
            Oferim servicii pentru flote, pachete personalizate și tratamente specializate. 
            Contactează-ne pentru o ofertă personalizată adaptată nevoilor tale specifice.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button className="px-8 py-3 bg-brand-yellow text-black font-bold rounded-xl hover:bg-yellow-400 transition-all duration-200 shadow-lg">
              <span className="hidden sm:inline">Obține Ofertă Personalizată</span>
              <span className="sm:hidden">Ofertă Personalizată</span>
            </button>
            <button className="px-8 py-3 border-2 border-brand-yellow text-brand-yellow font-bold rounded-xl hover:bg-brand-yellow hover:text-black transition-all duration-200">
              <span className="hidden sm:inline">Sună pentru Prețuri Flotă</span>
              <span className="sm:hidden">Prețuri Flotă</span>
            </button>
          </div>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/20 to-transparent"></div>
    </section>
  );
};

export default Pricing;