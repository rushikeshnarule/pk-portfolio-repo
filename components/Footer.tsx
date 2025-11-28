
import React from 'react';
import { NAV_LINKS } from '../constants';
import { useContent } from '../context/ContentContext';

const Footer: React.FC = () => {
  const { content } = useContent();

  return (
    <footer className="bg-black mt-24 md:mt-32 border-t border-neutral-900 relative z-20">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
            <div className="md:col-span-2">
                 <a href="#home" className="text-4xl font-extrabold font-display text-white transition-colors hover:text-gray-300 mb-6 inline-block tracking-tighter">
                    PK
                </a>
                <p className="text-gray-500 max-w-sm font-light leading-relaxed">
                    A professional video editor and creative strategist helping brands and creators produce videos that perform.
                </p>
            </div>
            <div>
                <h3 className="font-bold font-display text-white mb-6">Sitemap</h3>
                <ul className="space-y-4">
                     <li><a href="#home" className="text-gray-500 hover:text-white transition-colors">Home</a></li>
                    {NAV_LINKS.map(link => (
                        <li key={link.name}><a href={link.href} className="text-gray-500 hover:text-white transition-colors">{link.name}</a></li>
                    ))}
                     <li><a href="#contact" className="text-gray-500 hover:text-white transition-colors">Contact</a></li>
                </ul>
            </div>
            <div>
                <h3 className="font-bold font-display text-white mb-6">Socials</h3>
                <ul className="space-y-4">
                    {content.footer.socials.map(link => (
                        <li key={link.name}><a href={link.href} className="text-gray-500 hover:text-white transition-colors">{link.name}</a></li>
                    ))}
                </ul>
            </div>
        </div>
      </div>
       <div className="border-t border-neutral-900">
            <div className="container mx-auto px-6 py-8 text-center text-gray-600 text-sm">
                <p>&copy; {new Date().getFullYear()} Premkumar Karwar. All Rights Reserved.</p>
            </div>
       </div>
    </footer>
  );
};

export default Footer;
