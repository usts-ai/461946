import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

const Hero: React.FC = () => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const words = ["Connecter.", "Partager.", "Découvrir.", "Innover."];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prevIndex) => (prevIndex + 1) % words.length);
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { type: "spring", stiffness: 100 }
    }
  };

  return (
    <section className="relative min-h-screen flex items-center overflow-hidden py-16 md:py-0">
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#007BFF]/5 to-[#40E0D0]/5"></div>
      
      {/* Animated shapes */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          className="absolute top-1/4 -left-20 w-64 h-64 rounded-full bg-gradient-to-r from-[#007BFF]/30 to-[#40E0D0]/10 blur-3xl"
          animate={{
            x: [0, 20, 0],
            y: [0, -30, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 15,
            ease: "easeInOut"
          }}
        />
        <motion.div
          className="absolute bottom-1/3 -right-20 w-80 h-80 rounded-full bg-gradient-to-r from-[#7B1FA2]/20 to-[#007BFF]/20 blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, 20, 0],
          }}
          transition={{
            repeat: Infinity,
            duration: 18,
            ease: "easeInOut"
          }}
        />
      </div>

      {/* Grid pattern overlay */}
      <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]"></div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="flex flex-col-reverse lg:flex-row items-center justify-between gap-12">
          <motion.div 
            className="flex-1"
            initial="hidden"
            animate="visible"
            variants={containerVariants}
          >
            <motion.h1 
              className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-gray-800"
              variants={itemVariants}
            >
              Un nouveau moyen de {" "}
              <span className="relative inline-block">
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#007BFF] to-[#7B1FA2]">
                  {words[currentIndex]}
                </span>
                <motion.span 
                  className="absolute -bottom-2 left-0 w-full h-1 bg-gradient-to-r from-[#007BFF] to-[#7B1FA2]"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ 
                    duration: 1.8, 
                    ease: "easeInOut",
                    repeat: Infinity,
                    repeatType: "loop"
                  }}
                />
              </span>
            </motion.h1>
            <motion.p 
              className="text-xl md:text-2xl text-gray-600 mb-8 max-w-2xl"
              variants={itemVariants}
            >
              ConnectSphere transforme vos interactions sociales en créant des connexions significatives autour d'événements virtuels qui rassemblent.
            </motion.p>
            <motion.div 
              className="flex flex-wrap gap-4"
              variants={itemVariants}
            >
              <motion.button 
                className="px-8 py-3 rounded-full bg-gradient-to-r from-[#007BFF] to-[#7B1FA2] text-white font-medium shadow-lg shadow-blue-500/20 hover:shadow-blue-500/40 transition-all duration-300"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                Commencer gratuitement
              </motion.button>
              <motion.button 
                className="px-8 py-3 rounded-full bg-white text-gray-800 font-medium shadow-md border border-gray-200 hover:shadow-lg hover:border-gray-300 transition-all duration-300 flex items-center"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
              >
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd" />
                </svg>
                Voir la démo
              </motion.button>
            </motion.div>
            
            <motion.div 
              className="mt-12 flex items-center space-x-4"
              variants={itemVariants}
            >
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((index) => (
                  <div 
                    key={index}
                    className="w-10 h-10 rounded-full border-2 border-white overflow-hidden"
                  >
                    <img 
                      src={`https://images.unsplash.com/photo-153126513271${index}-aaf4c92?auto=format&fit=crop&w=80&q=60`} 
                      alt={`User ${index}`}
                      className="w-full h-full object-cover"
                      onError={(e) => {
                        e.currentTarget.src = `https://source.unsplash.com/random/80x80/?portrait&sig=${index}`;
                      }}
                    />
                  </div>
                ))}
              </div>
              <div className="text-gray-600">
                <span className="font-semibold text-gray-800">+2.5K</span> utilisateurs actifs
              </div>
            </motion.div>
          </motion.div>

          <motion.div 
            className="flex-1 relative"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6 }}
          >
            <motion.div
              className="relative z-10 bg-white rounded-2xl shadow-xl overflow-hidden border border-gray-100"
              style={{
                transform: `translateY(${scrollY * 0.05}px) rotate(${scrollY * 0.01}deg)`,
              }}
            >
              <img 
                src="https://images.unsplash.com/photo-1611162617213-7d7a39e9b1d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=2274&q=80"
                alt="Interface de ConnectSphere" 
                className="w-full h-auto"
                onError={(e) => {
                  e.currentTarget.src = "https://source.unsplash.com/random/800x600/?social-network";
                }}
              />
            </motion.div>

            {/* Decorative elements */}
            <motion.div 
              className="absolute -bottom-6 -left-6 w-32 h-32 bg-gradient-to-br from-[#007BFF] to-[#40E0D0] rounded-lg shadow-lg -z-10"
              animate={{ 
                rotate: [0, 10, 0],
                scale: [1, 1.05, 1]
              }}
              transition={{ 
                duration: 8, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <motion.div 
              className="absolute -top-8 -right-8 w-28 h-28 bg-gradient-to-br from-[#7B1FA2] to-[#40E0D0] rounded-full shadow-lg -z-10"
              animate={{ 
                scale: [1, 1.1, 1],
                y: [0, -10, 0]
              }}
              transition={{ 
                duration: 7, 
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
