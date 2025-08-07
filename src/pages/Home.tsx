import React, { useEffect } from 'react';
import Header from '../components/Header';
import Hero from '../components/Hero';
import Features from '../components/Features';
import Testimonials from '../components/Testimonials';
import Stats from '../components/Stats';
import CTA from '../components/CTA';
import Footer from '../components/Footer';

const Home: React.FC = () => {
  // Effet pour ajouter une classe CSS permettant l'animation du motif de grille en arrière-plan
  useEffect(() => {
    const style = document.createElement('style');
    style.innerHTML = `
      .bg-grid-pattern {
        background-size: 40px 40px;
        background-image:
          linear-gradient(to right, rgba(0, 123, 255, 0.05) 1px, transparent 1px),
          linear-gradient(to bottom, rgba(0, 123, 255, 0.05) 1px, transparent 1px);
      }
      
      @media (max-width: 768px) {
        .bg-grid-pattern {
          background-size: 20px 20px;
        }
      }
    `;
    document.head.appendChild(style);

    return () => {
      document.head.removeChild(style);
    };
  }, []);

  return (
    <div className="relative min-h-screen bg-white overflow-x-hidden">
      <Header />
      <main>
        <Hero />
        <Features />
        <Stats />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
};

export default Home;
