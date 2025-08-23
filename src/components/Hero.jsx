import { Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import heroBg from '../public/asserts/Hero_page.jpeg';

const Hero = ({ title, subtitle, ctaLabel, ctaHref }) => {
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate opacity and transform based on scroll position
  const backgroundOpacity = Math.max(0, 1 - scrollY / 600);
  const backgroundTransform = `translateY(${scrollY * 0.5}px)`;
  
  return (
    <section className="relative h-screen overflow-hidden">
      {/* Background Image with Parallax */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-opacity duration-300"
        style={{ 
          backgroundImage: `url(${heroBg})`,
          opacity: backgroundOpacity,
          transform: backgroundTransform,
          willChange: 'transform, opacity'
        }}
      />
      
      {/* Overlay for better text readability */}
      <div 
        className="absolute inset-0 bg-black transition-opacity duration-300"
        style={{ opacity: backgroundOpacity * 0.4 }}
      />
      
      {/* Content */}
      <div className="relative z-10 h-full flex items-center justify-center">
        <div className="text-center px-4 max-w-4xl mx-auto">
          <h1 className="text-4xl lg:text-6xl font-bold text-white mb-6 leading-tight animate-slide-up">
            {title}
          </h1>
          <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto leading-relaxed animate-slide-up" style={{animationDelay: '0.2s'}}>
            {subtitle}
          </p>
          <Link 
            to={ctaHref} 
            className="btn-primary text-lg px-8 py-4 animate-slide-up hover:scale-105 transition-all duration-200"
            style={{animationDelay: '0.4s'}}
          >
            {ctaLabel}
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Hero;