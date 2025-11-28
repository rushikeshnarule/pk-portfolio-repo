
import React from 'react';
import { useContent } from '../context/ContentContext';

const ServiceIcon: React.FC<{ icon: string }> = ({ icon }) => {
  const icons: { [key: string]: React.ReactElement } = {
    scissors: <path strokeLinecap="round" strokeLinejoin="round" d="M3.5 6.5l8-8m-8 8l8 8m-1-5a2 2 0 100-4 2 2 0 000 4zM12.5 17.5a2 2 0 100-4 2 2 0 000 4z" />,
    bullhorn: <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6H4.5a1.5 1.5 0 00-1.5 1.5v9A1.5 1.5 0 004.5 18h6a1.5 1.5 0 001.5-1.5v-2.25M15 12V3.75m0 8.25L18.75 15M15 12L11.25 15" />,
    lightbulb: <path strokeLinecap="round" strokeLinejoin="round" d="M9.5 14.25c0 1.243.895 2.25 2 2.25s2-1.007 2-2.25-.895-2.25-2-2.25-2 1.007-2 2.25zM11.5 6.75v5.25m0-10.5v.75m6.364 1.636l-.53.53M21 12h-.75M4.5 12H3.75m3.343-5.657l-.53-.53" />,
  };
  return <svg className="w-8 h-8 text-white" fill="none" viewBox="0 0 24 24" strokeWidth="1.5" stroke="currentColor">{icons[icon] || icons['lightbulb']}</svg>;
};

const Services: React.FC = () => {
  const { content } = useContent();

  return (
    <section id="services" className="py-20 md:py-0">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">What I Can Help You With</h2>
          <p className="text-lg text-gray-400 font-light">
            From initial concept to final export, I offer a complete suite of services to elevate your video content.
          </p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {content.services.map((service, idx) => (
            <div key={idx} className="group bg-neutral-900/50 border border-neutral-800 p-8 rounded-2xl transition-all duration-300 hover:bg-neutral-900 hover:border-neutral-600">
              <div className="w-14 h-14 bg-black rounded-full flex items-center justify-center mb-6 border border-neutral-800 group-hover:border-white/50 transition-colors">
                <ServiceIcon icon={service.icon} />
              </div>
              <h3 className="font-display text-2xl font-bold text-white mb-3">{service.title}</h3>
              <p className="text-gray-400 font-light leading-relaxed">{service.description}</p>
            </div>
          ))}
        </div>
    </section>
  );
};

export default Services;
