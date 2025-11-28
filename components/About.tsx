
import React from 'react';
import { useContent } from '../context/ContentContext';

const About: React.FC = () => {
  const { content } = useContent();
  const { heading, paragraphs, imageUrl } = content.about;

  return (
    <section id="about" className="py-20 md:py-0">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-24 items-center">
          <div className="order-2 md:order-1">
            <h2 className="font-display text-4xl md:text-5xl font-bold mb-8 text-white leading-tight">
              {heading.split(' ').map((word, i) => i === Math.ceil(heading.split(' ').length / 2) ? <React.Fragment key={i}><br/>{word} </React.Fragment> : <span key={i}>{word} </span>)}
            </h2>
            <div className="space-y-6 text-gray-400 text-lg font-light leading-relaxed">
                {paragraphs.map((para, idx) => (
                    <p key={idx}>{para}</p>
                ))}
            </div>
          </div>
          <div className="order-1 md:order-2">
            <div className="relative group">
              <div className="absolute inset-0 bg-white/5 rounded-xl transform translate-x-3 translate-y-3 transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"></div>
              <img src={imageUrl} alt="Profile" className="rounded-xl shadow-2xl w-full z-10 relative grayscale hover:grayscale-0 transition-all duration-500 object-cover aspect-[6/7]" />
            </div>
          </div>
        </div>
    </section>
  );
};

export default About;
