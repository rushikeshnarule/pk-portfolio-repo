
import React from 'react';
import { useContent } from '../context/ContentContext';

const Contact: React.FC = () => {
  const { content } = useContent();
  const { heading, description, email, phone } = content.contact;

  const primaryButtonClasses = "bg-white text-black font-bold font-display py-4 px-8 rounded-full hover:scale-105 transition-all duration-300 flex items-center gap-3 w-full sm:w-auto justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)]";
  const secondaryButtonClasses = "border border-white/20 bg-transparent text-white font-bold font-display py-4 px-8 rounded-full hover:bg-white hover:text-black transition-all duration-300 flex items-center gap-3 w-full sm:w-auto justify-center";

  return (
    <section id="contact" className="py-20 md:py-0">
      <div className="bg-neutral-900/30 border border-neutral-800 rounded-3xl py-20 px-6 text-center">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">{heading}</h2>
        <p className="text-lg md:text-xl max-w-3xl mx-auto text-gray-400 mb-12 font-light">
          {description}
        </p>
        <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <a 
              href={`mailto:${email}`} 
              className={primaryButtonClasses}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
              <span>Email Me</span>
            </a>
            <a 
              href={`tel:${phone}`} 
              className={secondaryButtonClasses}
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
              </svg>
              <span>Call Me</span>
            </a>
        </div>
      </div>
    </section>
  );
};

export default Contact;
