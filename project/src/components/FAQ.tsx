import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';

const FAQ = () => {
  const [openItems, setOpenItems] = useState<number[]>([0]);

  const faqs = [
    {
      question: 'Cât durează un detailing?',
      answer: 'De obicei 2-5 ore în funcție de pachet și mărimea vehiculului. Pachetele Bronze durează de obicei 2-3 ore, pachetele Gold 3-4 ore, iar serviciul nostru Platinum poate dura 4-5 ore pentru cele mai amănunțite rezultate.'
    },
    {
      question: 'Ce produse folosiți?',
      answer: 'Folosim produse de detailing ecologice, de calitate profesională de la branduri de încredere precum Chemical Guys, Meguiar\'s și Adam\'s. Toate produsele sunt sigure pentru suprafețele vehiculului tău și responsabile din punct de vedere ecologic.'
    },
    {
      question: 'Garantați munca voastră?',
      answer: 'Absolut! Oferim o garanție de satisfacție 100%. Dacă nu ești complet mulțumit de serviciul nostru, vom reveni în 48 de ore pentru a remedia situația fără costuri suplimentare.'
    },
    {
      question: 'Ce metode de plată acceptați?',
      answer: 'Acceptăm toate cardurile de credit majore, cardurile de debit, numerar și plăți digitale incluzând Apple Pay și Google Pay. Plata se face la finalizarea serviciului.'
    }
  ];

  const toggleItem = (index: number) => {
    setOpenItems(prevOpen => 
      prevOpen.includes(index)
        ? prevOpen.filter(item => item !== index)
        : [...prevOpen, index]
    );
  };

  return (
    <section id="faq" className="relative py-20 bg-gradient-to-br from-black via-dark-charcoal to-black overflow-hidden">
      {/* Subtle animated background */}
      <div className="absolute inset-0 bg-gradient-soft -z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-brand-yellow/3 via-transparent to-brand-yellow/4 -z-10"></div>
      <div className="absolute top-20 right-1/4 w-48 h-48 bg-brand-yellow/5 rounded-full blur-2xl animate-gentle-pulse -z-10"></div>
      <div className="absolute bottom-20 left-1/4 w-56 h-56 bg-brand-yellow/3 rounded-full blur-3xl animate-subtle-drift -z-10"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Întrebări Frecvente
          </h2>
          <p className="text-xl text-gray-300">
            Tot ce trebuie să știi despre serviciile noastre de detailing auto
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-medium-charcoal rounded-xl shadow-2xl border border-brand-yellow/20 overflow-hidden hover:border-brand-yellow/40 transition-all duration-300"
            >
              <button
                onClick={() => toggleItem(index)}
                className="w-full px-6 py-6 text-left flex items-center justify-between hover:bg-light-charcoal transition-colors duration-200"
              >
                <h3 className="text-lg font-bold text-white pr-4">
                  {faq.question}
                </h3>
                <div className="flex-shrink-0">
                  {openItems.includes(index) ? (
                    <Minus size={20} className="text-brand-yellow" />
                  ) : (
                    <Plus size={20} className="text-brand-yellow" />
                  )}
                </div>
              </button>
              
              <div className={`transition-all duration-300 ease-in-out ${
                openItems.includes(index) 
                  ? 'max-h-96 opacity-100' 
                  : 'max-h-0 opacity-0'
              }`}>
                <div className="px-6 pb-6">
                  <div className="border-t border-brand-yellow/20 pt-4">
                    <p className="text-gray-300 leading-relaxed">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-300 mb-6">
            Mai ai întrebări? Suntem aici să te ajutăm!
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <a
              href="tel:+1234567890"
              className="px-6 py-3 bg-brand-yellow text-black font-bold rounded-xl hover:bg-yellow-400 transition-all duration-200 shadow-lg"
            >
              Sună-ne Acum
            </a>
            <a
              href="mailto:info@warehousedetailing.com"
              className="px-6 py-3 border-2 border-brand-yellow text-brand-yellow font-bold rounded-xl hover:bg-brand-yellow hover:text-black transition-colors duration-200"
            >
              Trimite Email
            </a>
          </div>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/20 to-transparent"></div>
    </section>
  );
};

export default FAQ;