
import React, { useState, useEffect, useRef } from 'react';
import { useContent } from '../context/ContentContext';

const Hero: React.FC = () => {
  const { content } = useContent();
  const { heading, subHeading, description, videoUrl } = content.hero;
  
  const [origin, setOrigin] = useState<string | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const headingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    setOrigin(window.location.origin);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold: 0.1,
      }
    );

    if (headingRef.current) {
      observer.observe(headingRef.current);
    }

    return () => {
      observer.disconnect();
    };
  }, []);

  const embedUrl = origin
    ? `https://www.youtube.com/embed/${videoUrl}?autoplay=1&mute=1&loop=1&playlist=${videoUrl}&controls=0&showinfo=0&modestbranding=1&rel=0&origin=${origin}`
    : '';

  const primaryButtonClasses = "bg-white text-black font-bold font-display py-3 px-8 rounded-full shadow-[0_0_20px_rgba(255,255,255,0.3)] transition-all duration-300 hover:shadow-[0_0_30px_rgba(255,255,255,0.5)] hover:scale-105 active:scale-95";
  const secondaryButtonClasses = "border border-white/30 text-white font-bold font-display py-3 px-8 rounded-full hover:bg-white hover:text-black transition-all duration-300 active:scale-95";

  return (
    <section 
      id="home" 
      className="relative py-24 md:py-36 lg:py-44 text-center overflow-hidden"
    >
        {/* Background decorative gradients with grain */}
        <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-20%] left-[50%] -translate-x-1/2 w-[800px] h-[800px] bg-white/[0.03] blur-[100px] rounded-full"></div>
        </div>
        
        <div className="container mx-auto px-6 relative z-10">
            <h1 
              ref={headingRef}
              className={`font-display text-5xl md:text-7xl lg:text-8xl font-extrabold text-white mb-8 leading-[1.1] max-w-5xl mx-auto tracking-tight transition-all duration-1000 ease-out transform ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-12'}`}
            >
              {heading} <br/> <span className="text-transparent bg-clip-text bg-gradient-to-b from-white to-gray-500">{subHeading}</span>
            </h1>
            <p className="text-lg md:text-xl max-w-2xl mx-auto text-gray-400 mb-12 font-light">
             {description}
            </p>
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 sm:gap-6">
                <a href="#portfolio" className={primaryButtonClasses}>
                View My Work
                </a>
                <a href="#contact" className={secondaryButtonClasses}>
                Get In Touch
                </a>
            </div>
        </div>

        {/* Video Player Mockup */}
        <div className="container mx-auto px-6 mt-20 lg:mt-28 relative z-10">
            <div className="max-w-4xl mx-auto bg-black border border-gray-800 rounded-xl shadow-2xl shadow-white/5 overflow-hidden ring-1 ring-white/10">
                <div className="h-10 bg-gray-900 border-b border-gray-800 flex items-center px-4">
                    <div className="flex space-x-2">
                        <div className="w-3 h-3 bg-gray-700 rounded-full"></div>
                        <div className="w-3 h-3 bg-gray-700 rounded-full"></div>
                        <div className="w-3 h-3 bg-gray-700 rounded-full"></div>
                    </div>
                </div>
                <div className="aspect-[16/9] bg-gray-900">
                {embedUrl && (
                  <iframe
                    src={embedUrl}
                    title="Featured Work"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="w-full h-full grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                  ></iframe>
                )}
                </div>
            </div>
        </div>
    </section>
  );
};

export default Hero;
