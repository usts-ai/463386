import React, { useState } from 'react';
import { motion } from 'framer-motion';

// Données mockées pour les témoignages
const testimonials = [
  {
    id: 1,
    name: "Marie Dubois",
    position: "Directrice Marketing, TechCorp",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&h=150&q=80",
    content: "WhatsBot a révolutionné notre approche client. Le temps de réponse est immédiat et l'intégration calendrier est parfaite. Nos rendez-vous commerciaux ont augmenté de 40% depuis son implémentation.",
    rating: 5
  },
  {
    id: 2,
    name: "Thomas Martin",
    position: "Responsable Commercial, InnoSoft",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&h=150&q=80",
    content: "Fini les emails interminables et les appels manqués. Nos clients apprécient la rapidité des réponses et la simplicité de prise de rendez-vous. Un outil qui a considérablement amélioré notre taux de conversion.",
    rating: 4
  },
  {
    id: 3,
    name: "Sophie Lambert",
    position: "CEO, StartupVision",
    image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&h=150&q=80",
    content: "Une solution incontournable pour toute entreprise soucieuse de sa relation client. L'IA comprend parfaitement les demandes et la synchronisation avec notre calendrier est impeccable. Je recommande vivement !",
    rating: 5
  },
  {
    id: 4,
    name: "Pierre Durand",
    position: "Directeur de Clinique, MediSanté",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-1.2.1&auto=format&fit=crop&w=150&h=150&q=80",
    content: "Dans le secteur médical, la gestion des rendez-vous est cruciale. WhatsBot nous permet d'optimiser notre planning tout en offrant une expérience fluide à nos patients. Un gain de temps considérable pour notre secrétariat.",
    rating: 5
  }
];

const Testimonials: React.FC = () => {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prevIndex) => (prevIndex - 1 + testimonials.length) % testimonials.length);
  };

  const StarRating: React.FC<{ rating: number }> = ({ rating }) => {
    return (
      <div className="flex">
        {[...Array(5)].map((_, i) => (
          <svg
            key={i}
            className={`w-5 h-5 ${i < rating ? 'text-yellow-400' : 'text-gray-300'}`}
            fill="currentColor"
            viewBox="0 0 20 20"
          >
            <path
              d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z"
            />
          </svg>
        ))}
      </div>
    );
  };

  return (
    <section id="témoignages" className="py-20 bg-white">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2
            initial={{ opacity: 0, y: -20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-3xl md:text-4xl font-bold mb-4"
          >
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              Ce que nos clients disent
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-lg text-gray-600"
          >
            Découvrez comment WhatsBot transforme la communication et la gestion de calendrier de nos clients.
          </motion.p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="absolute top-10 left-0 w-32 h-32 bg-blue-400 rounded-full opacity-10 blur-xl"></div>
          <div className="absolute bottom-10 right-0 w-32 h-32 bg-purple-400 rounded-full opacity-10 blur-xl"></div>
          
          {/* Desktop testimonial slider */}
          <div className="hidden md:block">
            <motion.div 
              className="grid grid-cols-1 md:grid-cols-3 gap-8"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              {testimonials.slice(0, 3).map((testimonial, index) => (
                <motion.div
                  key={testimonial.id}
                  whileHover={{ y: -5, boxShadow: '0 10px 25px -5px rgba(0, 0, 0, 0.1)' }}
                  className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 relative z-10"
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                >
                  <div className="flex items-center mb-4">
                    <img 
                      src={testimonial.image} 
                      alt={testimonial.name}
                      className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-blue-100"
                    />
                    <div>
                      <h4 className="font-bold text-gray-800">{testimonial.name}</h4>
                      <p className="text-sm text-gray-500">{testimonial.position}</p>
                    </div>
                  </div>
                  
                  <p className="text-gray-700 mb-4 italic">"{testimonial.content}"</p>
                  
                  <StarRating rating={testimonial.rating} />

                  <div className="absolute -bottom-3 -right-3 w-24 h-24 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full"></div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Mobile testimonial carousel */}
          <div className="md:hidden">
            <motion.div 
              className="bg-white rounded-2xl p-6 shadow-lg border border-gray-100 relative"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              key={testimonials[activeIndex].id}
            >
              <div className="flex items-center mb-4">
                <img 
                  src={testimonials[activeIndex].image} 
                  alt={testimonials[activeIndex].name}
                  className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-blue-100"
                />
                <div>
                  <h4 className="font-bold text-gray-800">{testimonials[activeIndex].name}</h4>
                  <p className="text-sm text-gray-500">{testimonials[activeIndex].position}</p>
                </div>
              </div>
              
              <p className="text-gray-700 mb-4 italic">"{testimonials[activeIndex].content}"</p>
              
              <div className="flex justify-between items-center">
                <StarRating rating={testimonials[activeIndex].rating} />
                
                <div className="flex space-x-2">
                  <button
                    onClick={prevTestimonial}
                    className="p-1 rounded-full bg-gray-100 hover:bg-gray-200"
                  >
                    <svg className="w-5 h-5 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                  <button
                    onClick={nextTestimonial}
                    className="p-1 rounded-full bg-gray-100 hover:bg-gray-200"
                  >
                    <svg className="w-5 h-5 text-gray-600" viewBox="0 0 20 20" fill="currentColor">
                      <path
                        fillRule="evenodd"
                        d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </button>
                </div>
              </div>
              
              <div className="absolute -bottom-3 -right-3 w-24 h-24 bg-gradient-to-br from-blue-500/5 to-purple-500/5 rounded-full"></div>
            </motion.div>

            <div className="flex justify-center mt-6 space-x-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    index === activeIndex ? 'bg-blue-600' : 'bg-gray-300'
                  }`}
                ></button>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-16 text-center"
          >
            <div className="inline-block bg-gradient-to-r from-blue-600 to-purple-600 p-px rounded-full">
              <button className="bg-white px-6 py-3 rounded-full font-medium text-gray-800 hover:bg-gray-50">
                Voir tous les témoignages
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
