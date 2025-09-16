import React, { useState, useRef, useCallback } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const Gallery = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const slides = [
    {
      before: 'images/inainte.jpg',
      after: 'images/dupa.jpg',
      caption: 'Detailing Profund Interior'
    },
    {
      before: '',
      after: '',
      caption: 'Corecție Vopsea & Acoperire Ceramică'
    },
    {
      before: '',
      after: '',
      caption: 'Aplicare Acoperire Ceramică'
    },
    {
      before: '',
      after: '',
      caption: 'Detailing Complet Exterior & Protecție'
    },
    {
      before: '',
      after: '',
      caption: 'Restaurare & Îngrijire Piele'
    },
    {
      before: '',
      after: '',
      caption: 'Instalare Folie Protecție Vopsea'
    }
  ];

  const updateSliderPosition = useCallback((clientX: number) => {
    if (containerRef.current) {
      const rect = containerRef.current.getBoundingClientRect();
      const x = clientX - rect.left;
      const percentage = Math.max(0, Math.min(100, (x / rect.width) * 100));
      setSliderPosition(percentage);
    }
  }, []);

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    updateSliderPosition(e.clientX);
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (isDragging) {
      updateSliderPosition(e.clientX);
    }
  }, [isDragging, updateSliderPosition]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleTouchStart = (e: React.TouchEvent) => {
    setIsDragging(true);
    updateSliderPosition(e.touches[0].clientX);
  };

  const handleTouchMove = useCallback((e: TouchEvent) => {
    if (isDragging && e.touches[0]) {
      e.preventDefault();
      updateSliderPosition(e.touches[0].clientX);
    }
  }, [isDragging, updateSliderPosition]);

  const handleTouchEnd = useCallback(() => {
    setIsDragging(false);
  }, []);

  React.useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchmove', handleTouchMove, { passive: false });
      document.addEventListener('touchend', handleTouchEnd);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
    };
  }, [isDragging, handleMouseMove, handleMouseUp, handleTouchMove, handleTouchEnd]);

  return (
    <section id="gallery" className="relative py-12 sm:py-16 lg:py-20 bg-gradient-to-br from-black via-dark-charcoal to-black overflow-hidden">
      {/* Sophisticated background */}
      <div className="absolute inset-0 bg-gradient-soft"></div>
      <div className="absolute inset-0 bg-pattern-subtle"></div>
      <div className="absolute top-10 left-1/3 w-28 h-28 sm:w-56 sm:h-56 bg-brand-yellow/5 rounded-full blur-3xl animate-gentle-pulse"></div>
      <div className="absolute bottom-10 right-1/3 w-36 h-36 sm:w-72 sm:h-72 bg-brand-yellow/3 rounded-full blur-3xl animate-subtle-drift"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-4 sm:mb-6">
            Vezi <span className="bg-gradient-to-r from-brand-yellow to-yellow-400 bg-clip-text text-transparent">Transformarea</span>
          </h2>
          <p className="text-base sm:text-lg lg:text-xl text-gray-300 max-w-3xl mx-auto px-4">
            Descoperă diferența spectaculoasă făcută de experții noștri în detailing. Trage glisorul pentru a vedea rezultatele înainte și după.
          </p>
        </div>

        <div className="max-w-5xl mx-auto px-2 sm:px-0">
          <div className="relative">
            {/* Before/After Slider */}
            <div 
              ref={containerRef}
              className="relative h-64 sm:h-80 md:h-96 lg:h-[500px] xl:h-[600px] rounded-xl sm:rounded-2xl overflow-hidden select-none shadow-2xl border border-brand-yellow/20"
              onMouseDown={handleMouseDown}
              onTouchStart={handleTouchStart}
            >
              {/* Before Image */}
              <img 
                src={slides[currentSlide].before}
                alt="Before detailing"
                className="absolute inset-0 w-full h-full object-cover pointer-events-none"
                draggable={false}
              />
              
              {/* After Image */}
              <div 
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
              >
                <img 
                  src={slides[currentSlide].after}
                  alt="After detailing"
                  className="w-full h-full object-cover pointer-events-none"
                  draggable={false}
                />
              </div>

              {/* Slider Line */}
              <div 
                className="absolute top-0 bottom-0 w-0.5 sm:w-1 bg-brand-yellow shadow-2xl cursor-col-resize z-10"
                style={{ left: `${sliderPosition}%` }}
              >
                {/* Slider Handle */}
                <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 lg:w-12 lg:h-12 bg-white rounded-full shadow-2xl flex items-center justify-center cursor-col-resize border-2 border-brand-yellow">
                  <div className="flex space-x-1">
                    <div className="w-0.5 sm:w-1 h-2 sm:h-3 lg:h-4 bg-gray-400 rounded-full"></div>
                    <div className="w-0.5 sm:w-1 h-2 sm:h-3 lg:h-4 bg-brand-yellow rounded-full"></div>
                    <div className="w-0.5 sm:w-1 h-2 sm:h-3 lg:h-4 bg-gray-400 rounded-full"></div>
                  </div>
                </div>
              </div>

              {/* Labels */}
              <div className="absolute top-3 sm:top-4 lg:top-6 left-3 sm:left-4 lg:left-6 bg-black/80 backdrop-blur-sm text-brand-yellow px-2 sm:px-3 lg:px-4 py-1 sm:py-1.5 lg:py-2 rounded-md sm:rounded-lg text-xs sm:text-sm font-bold pointer-events-none border border-brand-yellow/30">
                DUPĂ
              </div>
              <div className="absolute top-3 sm:top-4 lg:top-6 right-3 sm:right-4 lg:right-6 bg-black/80 backdrop-blur-sm text-white px-2 sm:px-3 lg:px-4 py-1 sm:py-1.5 lg:py-2 rounded-md sm:rounded-lg text-xs sm:text-sm font-bold pointer-events-none border border-white/30">
                ÎNAINTE
              </div>

              {/* Drag Instruction */}
              {!isDragging && sliderPosition === 50 && (
                <div className="absolute bottom-3 sm:bottom-4 lg:bottom-6 left-1/2 transform -translate-x-1/2 bg-black/80 backdrop-blur-sm text-brand-yellow px-3 sm:px-4 lg:px-6 py-2 sm:py-2.5 lg:py-3 rounded-md sm:rounded-lg text-xs sm:text-sm font-medium pointer-events-none animate-pulse border border-brand-yellow/30">
                  <span className="hidden sm:inline">← Trage pentru comparație →</span>
                  <span className="sm:hidden">← Trage →</span>
                </div>
              )}
            </div>

            {/* Navigation Arrows */}
            {slides.length > 1 && (
              <>
                <button
                  onClick={() => setCurrentSlide(currentSlide > 0 ? currentSlide - 1 : slides.length - 1)}
                  className="absolute left-2 sm:left-4 top-1/2 transform -translate-y-1/2 bg-black/70 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full hover:bg-black/90 hover:text-brand-yellow transition-all duration-200 z-20 border border-white/20 hover:border-brand-yellow/50"
                >
                  <ChevronLeft size={20} className="sm:w-6 sm:h-6" />
                </button>
                <button
                  onClick={() => setCurrentSlide(currentSlide < slides.length - 1 ? currentSlide + 1 : 0)}
                  className="absolute right-2 sm:right-4 top-1/2 transform -translate-y-1/2 bg-black/70 backdrop-blur-sm text-white p-2 sm:p-3 rounded-full hover:bg-black/90 hover:text-brand-yellow transition-all duration-200 z-20 border border-white/20 hover:border-brand-yellow/50"
                >
                  <ChevronRight size={20} className="sm:w-6 sm:h-6" />
                </button>
              </>
            )}
          </div>

          {/* Caption */}
          <div className="text-center mt-6 sm:mt-8">
            <p className="text-base sm:text-lg lg:text-xl text-gray-300 font-medium px-4">
              {slides[currentSlide].caption}
            </p>
          </div>

          {/* Dots Indicator */}
          {slides.length > 1 && (
            <div className="flex justify-center mt-6 sm:mt-8 space-x-2 sm:space-x-3">
              {slides.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentSlide(index)}
                  className={`w-2 h-2 sm:w-3 sm:h-3 rounded-full transition-all duration-200 ${
                    index === currentSlide 
                      ? 'bg-brand-yellow scale-110 sm:scale-125' 
                      : 'bg-gray-600 hover:bg-gray-500'
                  }`}
                />
              ))}
            </div>
          )}

          {/* Call to Action */}
          <div className="text-center mt-8 sm:mt-12">
            <button className="px-6 sm:px-8 py-3 sm:py-4 bg-brand-yellow text-black font-bold rounded-lg sm:rounded-xl hover:bg-yellow-400 transition-all duration-200 shadow-lg hover:shadow-xl transform hover:-translate-y-0.5 text-sm sm:text-base">
              Vezi Galeria Completă
            </button>
          </div>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/20 to-transparent"></div>
    </section>
  );
};

export default Gallery;