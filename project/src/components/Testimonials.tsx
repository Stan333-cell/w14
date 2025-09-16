import React, { useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight } from 'lucide-react';

const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  
  const testimonials = [
    {
      name: 'Maria Popescu',
      location: 'Centrul Vechi',
      rating: 5,
      text: 'Serviciu absolut incredibil! Au venit la birou și mi-au transformat complet mașina. Acoperirea ceramică arată uimitor și a durat peste 6 luni acum.',
      image: 'https://images.pexels.com/photos/733872/pexels-photo-733872.jpeg?auto=compress&cs=tinysrgb&w=150',
      service: 'Pachet Platinum'
    },
    {
      name: 'Andrei Ionescu',
      location: 'Sectorul 1',
      rating: 5,
      text: 'Cel mai bun serviciu de detailing auto din oraș! Profesional, punctual, iar rezultatele vorbesc de la sine. Camioneta mea nu a arătat niciodată mai bine.',
      image: 'https://images.pexels.com/photos/1040880/pexels-photo-1040880.jpeg?auto=compress&cs=tinysrgb&w=150',
      service: 'Pachet Gold'
    },
    {
      name: 'Elena Dumitrescu',
      location: 'Sectorul 2',
      rating: 5,
      text: 'Eram sceptică în privința detailing-ului mobil, dar Warehouse Detailing a depășit toate așteptările. Interiorul arată ca nou după curățarea lor profundă.',
      image: 'https://images.pexels.com/photos/1130626/pexels-photo-1130626.jpeg?auto=compress&cs=tinysrgb&w=150',
      service: 'Detailing Interior'
    },
    {
      name: 'Mihai Georgescu',
      location: 'Sectorul 3',
      rating: 5,
      text: 'Muncă excepțională pe vehiculele flotei mele. Se ocupă de toate cele 15 mașini și camioane ale companiei cu consecvență și profesionalism.',
      image: 'https://images.pexels.com/photos/1222271/pexels-photo-1222271.jpeg?auto=compress&cs=tinysrgb&w=150',
      service: 'Serviciu Flotă'
    },
    {
      name: 'Ana Constantinescu',
      location: 'Sectorul 4',
      rating: 5,
      text: 'Atenția la detalii este remarcabilă. Fiecare suprafață era impecabilă, iar personalul a fost incredibil de prietenos și profesional pe tot parcursul.',
      image: 'https://images.pexels.com/photos/762020/pexels-photo-762020.jpeg?auto=compress&cs=tinysrgb&w=150',
      service: 'Pachet Bronze'
    },
    {
      name: 'Alexandru Radu',
      location: 'Sectorul 5',
      rating: 5,
      text: 'Serviciul de acoperire ceramică a fost excepțional. Șase luni mai târziu și mașina mea încă respinge apa perfect. Merită fiecare ban!',
      image: 'https://images.pexels.com/photos/1239291/pexels-photo-1239291.jpeg?auto=compress&cs=tinysrgb&w=150',
      service: 'Acoperire Ceramică'
    }
  ];

  const nextTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevTestimonial = () => {
    setCurrentIndex((prevIndex) => 
      prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1
    );
  };

  // Auto-advance testimonials
  useEffect(() => {
    const interval = setInterval(nextTestimonial, 5000);
    return () => clearInterval(interval);
  }, []);

  const getVisibleTestimonials = () => {
    const result = [];
    for (let i = 0; i < 3; i++) {
      const index = (currentIndex + i) % testimonials.length;
      result.push(testimonials[index]);
    }
    return result;
  };

  return (
    <section id="testimonials" className="relative py-20 bg-gradient-to-b from-black via-medium-charcoal to-black overflow-hidden">
      {/* Elegant background */}
      <div className="absolute inset-0 bg-gradient-flow -z-10"></div>
      <div className="absolute inset-0 bg-gradient-to-t from-brand-yellow/3 via-transparent to-brand-yellow/2 -z-10"></div>
      <div className="absolute top-16 left-16 w-40 h-40 bg-brand-yellow/5 rounded-full blur-2xl animate-gentle-pulse -z-10"></div>
      <div className="absolute bottom-16 right-16 w-52 h-52 bg-brand-yellow/4 rounded-full blur-3xl animate-subtle-drift -z-10"></div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-bold text-white mb-6">
            Ce spun șoferii din zonă
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Nu lua doar cuvântul nostru - vezi ce au de spus clienții noștri mulțumiți despre experiența lor
          </p>
        </div>

        <div className="relative">
          {/* Navigation Buttons */}
          <button
            onClick={prevTestimonial}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-4 z-10 p-3 bg-medium-charcoal rounded-full shadow-2xl hover:shadow-3xl transition-all duration-200 lg:block hidden border border-brand-yellow/30 hover:bg-brand-yellow hover:text-black"
          >
            <ChevronLeft size={24} className="text-white" />
          </button>
          
          <button
            onClick={nextTestimonial}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-4 z-10 p-3 bg-medium-charcoal rounded-full shadow-2xl hover:shadow-3xl transition-all duration-200 lg:block hidden border border-brand-yellow/30 hover:bg-brand-yellow hover:text-black"
          >
            <ChevronRight size={24} className="text-white" />
          </button>

          {/* Testimonials Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {getVisibleTestimonials().map((testimonial, index) => (
              <div
                key={`${testimonial.name}-${index}`}
                className="bg-dark-charcoal rounded-2xl shadow-2xl border border-brand-yellow/20 p-6 hover:shadow-3xl hover:border-brand-yellow/40 transition-all duration-300"
              >
                {/* Stars */}
                <div className="flex items-center mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} size={20} className="text-brand-yellow fill-current" />
                  ))}
                </div>

                {/* Testimonial Text */}
                <p className="text-gray-300 mb-6 leading-relaxed">
                  "{testimonial.text}"
                </p>

                {/* Customer Info */}
                <div className="flex items-center space-x-4">
                  <img
                    src={testimonial.image}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-semibold text-white">
                      {testimonial.name}
                    </h4>
                    <p className="text-sm text-gray-400">
                      {testimonial.location} • {testimonial.service}
                    </p>
                  </div>
                </div>

                {/* Google Badge */}
                <div className="mt-4 pt-4 border-t border-gray-600/30">
                  <div className="flex items-center space-x-2 text-sm text-gray-400">
                    <div className="w-4 h-4 bg-brand-yellow rounded-full flex items-center justify-center">
                      <span className="text-white text-xs font-bold">G</span>
                    </div>
                    <span>Recenzie Google</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile Navigation */}
          <div className="flex justify-center space-x-4 mt-8 lg:hidden">
            <button
              onClick={prevTestimonial}
              className="p-3 bg-medium-charcoal rounded-full hover:bg-brand-yellow hover:text-black transition-all duration-200 border border-brand-yellow/30"
            >
              <ChevronLeft size={20} className="text-white" />
            </button>
            <button
              onClick={nextTestimonial}
              className="p-3 bg-medium-charcoal rounded-full hover:bg-brand-yellow hover:text-black transition-all duration-200 border border-brand-yellow/30"
            >
              <ChevronRight size={20} className="text-white" />
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center space-x-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setCurrentIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-200 ${
                  index === currentIndex ? 'bg-brand-yellow' : 'bg-gray-300'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Overall Rating */}
        <div className="text-center mt-16 p-8 bg-dark-charcoal rounded-2xl border border-brand-yellow/30">
          <div className="flex items-center justify-center space-x-4 mb-4">
            <div className="flex items-center space-x-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={24} className="text-brand-yellow fill-current" />
              ))}
            </div>
            <span className="text-3xl font-bold text-white">4.9</span>
          </div>
          <p className="text-lg text-gray-300">
            Rating mediu din <span className="font-bold text-brand-yellow">500+ Recenzii Google</span>
          </p>
        </div>
      </div>

      {/* Section Divider */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-brand-yellow/20 to-transparent"></div>
    </section>
  );
};

export default Testimonials;