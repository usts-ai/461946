import React, { useState } from 'react';
import { motion } from 'framer-motion';

const Testimonials: React.FC = () => {
  const testimonials = [
    {
      id: 1,
      content: "ConnectSphere a révolutionné ma façon d'interagir avec mes amis. Les événements virtuels sont particulièrement innovants et m'ont permis de maintenir des liens malgré la distance.",
      author: "Marie Dubois",
      position: "Professeure de yoga",
      avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=256&q=80"
    },
    {
      id: 2,
      content: "En tant qu'entrepreneur, j'ai pu créer une communauté engagée autour de mes produits. L'interface est intuitive et les fonctionnalités de personnalisation sont impressionnantes.",
      author: "Thomas Martin",
      position: "Fondateur de GreenTech",
      avatar: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=256&q=80"
    },
    {
      id: 3,
      content: "Je cherchais un réseau social plus authentique et ConnectSphere a dépassé mes attentes. J'ai découvert des personnes partageant mes passions et j'ai même organisé plusieurs événements virtuels.",
      author: "Sophie Laurent",
      position: "Graphiste indépendante",
      avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=256&q=80"
    },
    {
      id: 4,
      content: "La sécurité et la confidentialité offertes par ConnectSphere sont exceptionnelles. Je peux enfin partager du contenu sans craindre pour mes données personnelles.",
      author: "Lucas Bernard",
      position: "Expert en cybersécurité",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=256&q=80"
    }
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const cardVariants = {
    offscreen: { 
      opacity: 0,
      y: 50
    },
    onscreen: { 
      opacity: 1,
      y: 0,
      transition: {
        type: "spring" as const,
        stiffness: 100,
        damping: 20
      }
    },
    exit: {
      opacity: 0,
      y: -50,
      transition: {
        duration: 0.3
      }
    }
  };

  const quoteVariants = {
    initial: { opacity: 0, scale: 0.8 },
    animate: { 
      opacity: 1, 
      scale: 1,
      transition: {
        delay: 0.3,
        duration: 0.5
      }
    }
  };

  return (
    <section className="py-24 relative overflow-hidden">
      {/* Decorative background */}
      <div className="absolute inset-0 overflow-hidden">
        <svg 
          className="absolute left-[10%] top-[10%] h-56 w-56 text-[#007BFF] opacity-10 transform -rotate-12" 
          fill="currentColor" 
          viewBox="0 0 24 24"
        >
          <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5 3.871 3.871 0 01-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5 3.871 3.871 0 01-2.748-1.179z" />
        </svg>
        <svg 
          className="absolute right-[10%] bottom-[10%] h-56 w-56 text-[#40E0D0] opacity-10 transform rotate-12" 
          fill="currentColor" 
          viewBox="0 0 24 24"
        >
          <path d="M19.417 6.679C20.447 7.773 21 9 21 10.989c0 3.5-2.457 6.637-6.03 8.188l-.893-1.378c3.335-1.804 3.987-4.145 4.247-5.621-.537.278-1.24.375-1.929.311-1.804-.167-3.226-1.648-3.226-3.489a3.5 3.5 0 013.5-3.5 3.871 3.871 0 012.748 1.179zm-10 0C10.447 7.773 11 9 11 10.989c0 3.5-2.457 6.637-6.03 8.188l-.893-1.378c3.335-1.804 3.987-4.145 4.247-5.621-.537.278-1.24.375-1.929.311-1.804-.167-3.226-1.648-3.226-3.489a3.5 3.5 0 013.5-3.5 3.871 3.871 0 012.748 1.179z" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-gray-800">
            Ce que <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007BFF] to-[#7B1FA2]">disent</span> nos utilisateurs
          </h2>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Découvrez comment ConnectSphere transforme l'expérience des réseaux sociaux pour des milliers d'utilisateurs.
          </p>
        </motion.div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            <div className="absolute -top-4 -bottom-4 -left-6 -right-6 rounded-2xl bg-gradient-to-r from-[#007BFF]/5 to-[#40E0D0]/5"></div>
            
            <motion.div
              key={testimonials[activeIndex].id}
              initial="offscreen"
              whileInView="onscreen"
              viewport={{ once: false, amount: 0.8 }}
              variants={cardVariants}
              className="bg-white p-8 md:p-10 rounded-xl shadow-lg relative"
            >
              <motion.div
                variants={quoteVariants}
                initial="initial"
                animate="animate"
                className="mb-6"
              >
                <svg className="h-12 w-12 text-[#007BFF]/20 mb-2" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M4.583 17.321C3.553 16.227 3 15 3 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5 3.871 3.871 0 01-2.748-1.179zm10 0C13.553 16.227 13 15 13 13.011c0-3.5 2.457-6.637 6.03-8.188l.893 1.378c-3.335 1.804-3.987 4.145-4.247 5.621.537-.278 1.24-.375 1.929-.311 1.804.167 3.226 1.648 3.226 3.489a3.5 3.5 0 01-3.5 3.5 3.871 3.871 0 01-2.748-1.179z" />
                </svg>
              </motion.div>
              <blockquote>
                <p className="text-xl md:text-2xl font-medium mb-8 text-gray-700 leading-relaxed">
                  {testimonials[activeIndex].content}
                </p>
                <div className="flex items-center">
                  <div className="h-12 w-12 rounded-full overflow-hidden border-2 border-white shadow-md">
                    <img
                      src={testimonials[activeIndex].avatar}
                      alt={testimonials[activeIndex].author}
                      className="h-full w-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = `https://source.unsplash.com/random/100x100/?portrait&sig=${testimonials[activeIndex].id}`;
                      }}
                    />
                  </div>
                  <div className="ml-4">
                    <div className="font-semibold text-gray-800">{testimonials[activeIndex].author}</div>
                    <div className="text-gray-600 text-sm">{testimonials[activeIndex].position}</div>
                  </div>
                </div>
              </blockquote>

              {/* Navigation buttons */}
              <div className="absolute -bottom-5 right-10 flex space-x-3">
                <motion.button
                  onClick={prevTestimonial}
                  className="bg-white p-3 rounded-full shadow-lg border border-gray-100 hover:bg-gray-50 transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                  </svg>
                </motion.button>
                <motion.button
                  onClick={nextTestimonial}
                  className="bg-white p-3 rounded-full shadow-lg border border-gray-100 hover:bg-gray-50 transition-colors duration-300"
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <svg className="w-5 h-5 text-gray-700" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </motion.button>
              </div>
            </motion.div>
          </div>

          {/* Testimonial indicators */}
          <div className="flex justify-center mt-8 space-x-2">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => setActiveIndex(index)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  activeIndex === index 
                    ? 'w-8 bg-gradient-to-r from-[#007BFF] to-[#40E0D0]' 
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
                aria-label={`Voir témoignage ${index + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
