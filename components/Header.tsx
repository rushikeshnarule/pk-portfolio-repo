import React, { useState, useEffect } from 'react';
import { NAV_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const buttonClasses = "bg-white text-black font-display font-bold text-sm py-2 px-6 rounded-full hover:bg-gray-200 transition-all duration-300";

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled ? 'bg-black/80 backdrop-blur-md border-b border-white/10' : 'bg-transparent'}`}>
      <div className="container mx-auto px-6 h-20 flex justify-between items-center">
        <a href="#home" className="text-3xl font-extrabold font-display text-white tracking-tighter">
          PK
        </a>
        
        <nav className="hidden md:flex space-x-10">
          {NAV_LINKS.map((link) => (
            <a key={link.name} href={link.href} className="text-gray-400 hover:text-white transition-colors duration-300 font-medium text-sm uppercase tracking-widest">
              {link.name}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
            <a href="#contact" className={buttonClasses}>
                LET'S TALK
            </a>
        </div>

        <div className="md:hidden">
          <button onClick={() => setIsOpen(!isOpen)} className="text-white focus:outline-none z-50 relative">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"} />
            </svg>
          </button>
        </div>
      </div>
      
      {/* Mobile Menu */}
      <div className={`md:hidden fixed top-0 left-0 w-full h-screen bg-black flex flex-col items-center justify-center transform ${isOpen ? 'translate-x-0' : '-translate-x-full'} transition-transform duration-300 ease-in-out`}>
        <nav className="flex flex-col items-center space-y-8">
          {NAV_LINKS.map((link) => (
            <a 
              key={link.name} 
              href={link.href} 
              className="text-4xl font-display font-bold text-gray-300 hover:text-white transition-colors duration-300"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </a>
          ))}
           <a href="#contact" onClick={() => setIsOpen(false)} className={`mt-8 ${buttonClasses} text-lg px-8 py-3`}>
                Let's Talk
            </a>
        </nav>
      </div>
    </header>
  );
};

export default Header;