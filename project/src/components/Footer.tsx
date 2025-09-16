import React from 'react';
import { Phone, MapPin, Clock, Facebook, Instagram } from 'lucide-react';

const Footer = () => {
  const navItems = ['Servicii', 'Pachete & Prețuri', 'Galerie', 'Despre Noi', 'Întrebări'];
  const navLinks = ['servicii', 'pachete-preturi', 'galerie', 'despre-noi', 'intrebari'];

  return (
    <footer className="relative bg-gradient-to-b from-black via-dark-charcoal to-black text-white border-t border-brand-yellow/20 overflow-hidden">
      {/* Footer background effects */}
      <div className="absolute inset-0 bg-gradient-soft opacity-50"></div>
      <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-b from-brand-yellow/5 to-transparent"></div>
      <div className="absolute bottom-0 right-0 w-64 h-64 bg-brand-yellow/3 rounded-full blur-3xl animate-gentle-pulse"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">
          {/* Logo & Tagline */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <div className="flex flex-col items-start mb-6 space-y-1">
                <div className="text-3xl font-bold text-white leading-tight">
                  WAREHOUSE
                </div>
                <div className="text-lg font-bold text-brand-yellow leading-tight">
                  DETAILING
                </div>
              </div>
            </div>
            <p className="text-gray-300 leading-relaxed">
              Servicii premium de detailing auto care aduc calitatea showroom-ului direct la ușa ta. 
              Profesional, de încredere și garantat.
            </p>
          </div>

          {/* Navigation */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-6">Link-uri Rapide</h3>
            <ul className="space-y-4">
              {navItems.map((item, index) => (
                <li key={index}>
                  <a
                    href={`#${navLinks[index]}`}
                    className="text-gray-300 hover:text-brand-yellow transition-colors duration-200"
                  >
                    {item}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="#booking"
                  className="text-brand-yellow font-bold hover:text-yellow-400 transition-colors duration-200"
                >
                  Rezervă Acum
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-6">Informații Contact</h3>
            <ul className="space-y-4">
              <li className="flex items-center space-x-3">
                <Phone size={18} className="text-brand-yellow flex-shrink-0" />
                <div>
                  <a 
                    href="tel:+40123456789"
                    className="text-gray-300 hover:text-brand-yellow transition-colors duration-200"
                  >
                    +40 123 456 789
                  </a>
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <MapPin size={18} className="text-brand-yellow flex-shrink-0 mt-1" />
                <div className="text-gray-300">
                  Strada Principală 123<br />
                  București, Sector 1
                </div>
              </li>
              <li className="flex items-start space-x-3">
                <Clock size={18} className="text-brand-yellow flex-shrink-0 mt-1" />
                <div className="text-gray-300">
                  <div>Lun–Sâm: 8:00 – 18:00</div>
                  <div>Duminică: Închis</div>
                </div>
              </li>
            </ul>
          </div>

          {/* Social & Newsletter */}
          <div className="lg:col-span-1">
            <h3 className="text-xl font-bold mb-6">Urmărește-ne</h3>
            
            {/* Social Links */}
            <div className="flex space-x-4 mb-8">
              <a
                href="#"
                className="w-10 h-10 bg-medium-charcoal rounded-full flex items-center justify-center hover:bg-brand-yellow hover:text-black transition-all duration-200 border border-brand-yellow/30"
              >
                <Facebook size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-medium-charcoal rounded-full flex items-center justify-center hover:bg-brand-yellow hover:text-black transition-all duration-200 border border-brand-yellow/30"
              >
                <Instagram size={20} />
              </a>
              <a
                href="#"
                className="w-10 h-10 bg-medium-charcoal rounded-full flex items-center justify-center hover:bg-brand-yellow hover:text-black transition-all duration-200 border border-brand-yellow/30"
              >
                <div className="text-xs font-bold">TT</div>
              </a>
            </div>

            {/* Newsletter Signup */}
            <div>
              <h4 className="font-bold mb-3">Rămâi la Curent</h4>
              <p className="text-gray-300 text-sm mb-4">
                Primește sfaturi de întreținere și oferte speciale
              </p>
              <div className="flex">
                <input
                  type="email"
                  placeholder="Email-ul tău"
                  className="flex-1 px-4 py-2 bg-medium-charcoal border border-brand-yellow/30 rounded-l-lg focus:outline-none focus:border-brand-yellow text-white placeholder-gray-400"
                />
                <button className="px-6 py-2 bg-brand-yellow text-black font-bold rounded-r-lg hover:bg-yellow-400 transition-all duration-200">
                  Abonează-te
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-brand-yellow/20 mt-12 pt-8">
          <div className="flex flex-col lg:flex-row items-center justify-between space-y-4 lg:space-y-0">
            <div className="text-gray-400 text-sm">
              © 2025 Warehouse Detailing Car Service Center. Toate Drepturile Rezervate.
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <a href="#" className="hover:text-brand-yellow transition-colors duration-200">
                Politica de Confidențialitate
              </a>
              <a href="#" className="hover:text-brand-yellow transition-colors duration-200">
                Termeni și Condiții
              </a>
              <div className="flex items-center space-x-1">
                <div className="flex space-x-1">
                  {[...Array(5)].map((_, i) => (
                    <span key={i} className="text-brand-yellow text-xs">⭐</span>
                  ))}
                </div>
                <span>4.9/5 Rating Google</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;