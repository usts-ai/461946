import React, { useEffect, useState } from 'react';
import { motion, useAnimation } from 'framer-motion';
import { useInView } from 'framer-motion';

const Stats: React.FC = () => {
  const stats = [
    { value: 2.5, label: "Millions d'utilisateurs", suffix: "M+" },
    { value: 15, label: "Pays actifs", suffix: "+" },
    { value: 250, label: "Événements par jour", suffix: "K+" },
    { value: 4.8, label: "Note moyenne", suffix: "/5" }
  ];

  const StatCounter = ({ value, duration = 2, suffix = '' }: { value: number, duration?: number, suffix?: string }) => {
    const [count, setCount] = useState(0);
    const controls = useAnimation();
    const ref = React.useRef(null);
    const isInView = useInView(ref, { once: true });
    
    useEffect(() => {
      if (isInView) {
        let startTime: number;
        let animationFrame: number;

        const updateCount = (timestamp: number) => {
          if (!startTime) startTime = timestamp;
          const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
          
          setCount(progress * value);
          
          if (progress < 1) {
            animationFrame = requestAnimationFrame(updateCount);
          }
        };
        
        animationFrame = requestAnimationFrame(updateCount);
        
        return () => cancelAnimationFrame(animationFrame);
      }
    }, [isInView, value, duration]);

    return (
      <div ref={ref} className="font-bold text-3xl md:text-4xl lg:text-5xl text-gray-800">
        {isInView ? count.toFixed(value % 1 === 0 ? 0 : 1) : "0"}
        {suffix}
      </div>
    );
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: {
      opacity: 1,
      y: 0,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <section className="py-20 bg-gradient-to-r from-[#007BFF]/5 to-[#40E0D0]/5 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        {[...Array(5)].map((_, index) => (
          <motion.div
            key={index}
            className="absolute rounded-full bg-gradient-to-r from-[#007BFF]/10 to-[#40E0D0]/10"
            style={{
              width: Math.random() * 300 + 100,
              height: Math.random() * 300 + 100,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 50 - 25],
              y: [0, Math.random() * 50 - 25],
            }}
            transition={{
              repeat: Infinity,
              repeatType: "reverse",
              duration: Math.random() * 10 + 10
            }}
          />
        ))}
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true }}
          className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 text-center"
        >
          {stats.map((stat, index) => (
            <motion.div key={index} variants={itemVariants} className="bg-white p-6 rounded-xl shadow-lg">
              <StatCounter value={stat.value} suffix={stat.suffix} />
              <p className="text-gray-600 mt-2">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default Stats;
