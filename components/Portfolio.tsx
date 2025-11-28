
import React, { useState, useMemo, useEffect } from 'react';
import { useContent } from '../context/ContentContext';
import { PortfolioItem, PortfolioCategory } from '../types';

const categories: PortfolioCategory[] = ['Ad Creatives', 'Short Films', 'Social Media Edits'];

const PortfolioItemCard: React.FC<{ item: PortfolioItem }> = ({ item }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [origin, setOrigin] = useState<string | null>(null);

  useEffect(() => {
    setOrigin(window.location.origin);
  }, []);

  const embedUrl = origin
    ? `https://www.youtube.com/embed/${item.videoUrl}?autoplay=1&mute=1&loop=1&playlist=${item.videoUrl}&controls=0&showinfo=0&modestbranding=1&rel=0&origin=${origin}`
    : '';
  
  const isPortrait = item.category === 'Social Media Edits';

  return (
    <div className="space-y-4 group">
      <div
        className={`relative overflow-hidden rounded-xl bg-gray-900 border border-gray-800 ${isPortrait ? 'aspect-[9/16]' : 'aspect-[16/9]'}`}
      >
        {isPlaying && embedUrl ? (
          <>
            <iframe
              src={embedUrl}
              title={item.title}
              frameBorder="0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="absolute top-0 left-0 w-full h-full"
            />
            <button 
              onClick={() => setIsPlaying(false)}
              className="absolute top-4 right-4 z-20 text-white bg-black/50 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
            >
               <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
          </>
        ) : (
          <>
            {item.imageUrl && <img src={item.imageUrl} alt={item.title} className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 grayscale hover:grayscale-0" />}
            <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-300"></div>
            <button 
              onClick={() => setIsPlaying(true)}
              className="absolute inset-0 flex items-center justify-center w-full"
              aria-label="Play video"
            >
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-[0_0_20px_rgba(255,255,255,0.2)] transition-all duration-300 group-hover:scale-110">
                <svg className="w-6 h-6 text-black ml-1" fill="currentColor" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM9.555 7.168A1 1 0 008 8v4a1 1 0 001.555.832l3-2a1 1 0 000-1.664l-3-2z" clipRule="evenodd"></path></svg>
              </div>
            </button>
          </>
        )}
      </div>
      <div>
        <h3 className="text-xl font-bold font-display text-white group-hover:text-gray-200 transition-colors">{item.title}</h3>
        <p className="text-sm text-gray-500 uppercase tracking-wider font-semibold mt-1">{item.category}</p>
      </div>
    </div>
  );
};

const Portfolio: React.FC = () => {
  const { content } = useContent();
  const [activeCategory, setActiveCategory] = useState<PortfolioCategory | 'All'>('All');

  const filteredItems = useMemo(() => {
    if (activeCategory === 'All') {
      return content.portfolio;
    }
    return content.portfolio.filter(item => item.category === activeCategory);
  }, [activeCategory, content.portfolio]);
  
  const activeButtonClasses = "bg-white text-black";
  const inactiveButtonClasses = "bg-transparent text-gray-500 hover:text-white hover:bg-white/10";
  const baseButtonClasses = "px-6 py-2 text-sm rounded-full font-bold font-display transition-all duration-300 border border-transparent";

  return (
    <section id="portfolio" className="py-20 md:py-0">
      <div className="text-center max-w-2xl mx-auto mb-12">
        <h2 className="font-display text-4xl md:text-5xl font-bold text-white mb-6">Featured Work</h2>
         <p className="text-lg text-gray-400 font-light">
            A selection of projects that showcase my skills in storytelling, editing, and driving results.
          </p>
      </div>
      
      <div className="flex justify-center flex-wrap gap-3 mb-16">
        <button
          onClick={() => setActiveCategory('All')}
          className={`${baseButtonClasses} ${activeCategory === 'All' ? activeButtonClasses : inactiveButtonClasses}`}
        >
          All
        </button>
        {categories.map(category => (
          <button
            key={category}
            onClick={() => setActiveCategory(category)}
            className={`${baseButtonClasses} ${activeCategory === category ? activeButtonClasses : inactiveButtonClasses}`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-16 items-start">
        {filteredItems.map(item => (
          <PortfolioItemCard key={item.id} item={item} />
        ))}
      </div>
    </section>
  );
};

export default Portfolio;
