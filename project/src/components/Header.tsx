import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = ['Despre Noi', 'Servicii', 'Galerie', 'Contact'];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-black/95 backdrop-blur-md shadow-2xl border-b border-brand-yellow/30' : 'bg-transparent'
      }`}>
      <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-8">
          <div className="flex justify-between items-center py-3 sm:py-4">
            {/* Logo */}
            <div className="flex items-center">
              <div className="flex flex-col items-start space-y-0.5">
                <div className="text-lg sm:text-xl lg:text-2xl font-bold text-white leading-tight">
                  WAREHOUSE
                </div>
                <div className="text-xs sm:text-sm font-bold text-brand-yellow leading-tight">
                  DETAILING
                </div>
              </div>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6 xl:space-x-8">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={`#${['servicii', 'pachete-preturi', 'galerie', 'despre-noi', 'intrebari'][index]}`}
                  className={`font-medium transition-colors duration-200 text-sm xl:text-base ${
                    isScrolled 
                      ? 'text-gray-300 hover:text-yellow-400' 
                      : 'text-white hover:text-yellow-400'
                  }`}
                >
                  {item}
                </a>
              ))}
            </nav>

            {/* CTA Buttons */}
            <div className="hidden lg:flex items-center space-x-3 xl:space-x-4">
              <a
                href="#booking"
                className="px-4 xl:px-6 py-2.5 xl:py-3 bg-brand-yellow text-black font-bold rounded-lg xl:rounded-xl hover:bg-yellow-400 hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-200 text-sm xl:text-base"
              >
                Programează-te
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className={`lg:hidden p-1.5 sm:p-2 ${isScrolled ? 'text-white' : 'text-white'}`}
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X size={20} className="sm:w-6 sm:h-6" /> : <Menu size={20} className="sm:w-6 sm:h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="lg:hidden bg-black/95 backdrop-blur-md border-t border-brand-yellow/30">
            <div className="px-3 sm:px-4 py-4 space-y-3">
              {navItems.map((item, index) => (
                <a
                  key={index}
                  href={`#${['servicii', 'pachete-preturi', 'galerie', 'despre-noi', 'intrebari'][index]}`}
                  className="block py-2.5 text-gray-300 hover:text-brand-yellow font-medium text-base border-b border-gray-700/30 last:border-b-0"
                  onClick={() => setIsMenuOpen(false)}
                >
                  {item}
                </a>
              ))}
              <div className="pt-4 space-y-3">
                <a
                  href="#booking"
                  className="block w-full text-center py-3 bg-brand-yellow text-black font-bold rounded-lg text-base"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Programează-te
                </a>
              </div>
            </div>
          </div>
        )}
    </header>
  );
};

export default Header;