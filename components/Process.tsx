
import React from 'react';
import { useContent } from '../context/ContentContext';

const Process: React.FC = () => {
  const { content } = useContent();
  const steps = content.process;

  return (
    <section id="process" className="py-20 md:py-0">
      <div className="text-center max-w-2xl mx-auto mb-16">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">How It Works</h2>
        <p className="text-lg text-gray-400 font-light">
          My workflow is designed to be transparent, efficient, and centered around your vision.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {steps.slice(0, 3).map((item) => (
          <div key={item.step} className="bg-neutral-900/30 border border-neutral-800 p-8 rounded-2xl hover:bg-neutral-900 transition-colors duration-300">
              <div className="font-display text-6xl font-bold text-neutral-800 mb-6 group-hover:text-white transition-colors duration-500">0{item.step}</div>
              <h3 className="font-display text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-gray-400 font-light">{item.description}</p>
          </div>
        ))}
      </div>
       <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-8 lg:w-2/3 lg:mx-auto">
        {steps.slice(3, 5).map((item) => (
          <div key={item.step} className="bg-neutral-900/30 border border-neutral-800 p-8 rounded-2xl hover:bg-neutral-900 transition-colors duration-300">
              <div className="font-display text-6xl font-bold text-neutral-800 mb-6 group-hover:text-white transition-colors duration-500">0{item.step}</div>
              <h3 className="font-display text-xl font-bold text-white mb-3">{item.title}</h3>
              <p className="text-gray-400 font-light">{item.description}</p>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Process;
