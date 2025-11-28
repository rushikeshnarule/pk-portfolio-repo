
import React, { useState } from 'react';
import { useContent } from '../context/ContentContext';
import { PortfolioItem, ServiceItem, ProcessStep, FAQItem, SocialLink } from '../types';

const InputField: React.FC<{ label: string; value: string; onChange: (val: string) => void; multiline?: boolean }> = ({ label, value, onChange, multiline }) => (
  <div className="mb-4">
    <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2 font-bold">{label}</label>
    {multiline ? (
      <textarea
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-neutral-800 border border-neutral-700 text-white rounded-lg p-3 focus:outline-none focus:border-white transition-colors h-32"
      />
    ) : (
      <input
        type="text"
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-neutral-800 border border-neutral-700 text-white rounded-lg p-3 focus:outline-none focus:border-white transition-colors"
      />
    )}
  </div>
);

const SectionButton: React.FC<{ label: string; active: boolean; onClick: () => void }> = ({ label, active, onClick }) => (
  <button
    onClick={onClick}
    className={`w-full text-left px-4 py-3 rounded-lg text-sm font-medium transition-colors ${active ? 'bg-white text-black' : 'text-gray-400 hover:text-white hover:bg-white/10'}`}
  >
    {label}
  </button>
);

const AdminPanel: React.FC<{ onClose: () => void }> = ({ onClose }) => {
  const { content, updateContent, resetContent, logout } = useContent();
  const [activeTab, setActiveTab] = useState<'hero' | 'about' | 'services' | 'portfolio' | 'process' | 'faq' | 'contact' | 'footer'>('hero');
  const [localContent, setLocalContent] = useState(content);

  // Sync local state when content changes
  React.useEffect(() => {
    setLocalContent(content);
  }, [content]);

  const handleSave = () => {
    updateContent(localContent);
    alert('Changes saved successfully!');
  };

  const updateSection = (section: keyof typeof content, data: any) => {
    setLocalContent({ ...localContent, [section]: data });
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'hero':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-display mb-6">Hero Section</h2>
            <InputField label="Heading (Top)" value={localContent.hero.heading} onChange={(v) => updateSection('hero', { ...localContent.hero, heading: v })} />
            <InputField label="Heading (Gradient/Bottom)" value={localContent.hero.subHeading} onChange={(v) => updateSection('hero', { ...localContent.hero, subHeading: v })} />
            <InputField label="Description" value={localContent.hero.description} onChange={(v) => updateSection('hero', { ...localContent.hero, description: v })} multiline />
            <InputField label="Featured Video ID (YouTube)" value={localContent.hero.videoUrl} onChange={(v) => updateSection('hero', { ...localContent.hero, videoUrl: v })} />
          </div>
        );
      case 'about':
        return (
          <div className="space-y-6">
             <h2 className="text-2xl font-bold font-display mb-6">About Section</h2>
            <InputField label="Heading" value={localContent.about.heading} onChange={(v) => updateSection('about', { ...localContent.about, heading: v })} />
            <div className="space-y-4">
              <label className="block text-gray-400 text-xs uppercase tracking-wider font-bold">Paragraphs</label>
              {localContent.about.paragraphs.map((para, idx) => (
                <textarea
                  key={idx}
                  value={para}
                  onChange={(e) => {
                    const newParas = [...localContent.about.paragraphs];
                    newParas[idx] = e.target.value;
                    updateSection('about', { ...localContent.about, paragraphs: newParas });
                  }}
                  className="w-full bg-neutral-800 border border-neutral-700 text-white rounded-lg p-3 focus:outline-none focus:border-white h-24 mb-2"
                />
              ))}
            </div>
            <InputField label="Profile Image URL" value={localContent.about.imageUrl} onChange={(v) => updateSection('about', { ...localContent.about, imageUrl: v })} />
          </div>
        );
      case 'services':
        return (
          <div className="space-y-6">
             <h2 className="text-2xl font-bold font-display mb-6">Services</h2>
             {localContent.services.map((service, idx) => (
               <div key={idx} className="bg-neutral-900 p-4 rounded-xl border border-neutral-800">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-bold">Service {idx + 1}</h4>
                  </div>
                  <InputField label="Title" value={service.title} onChange={(v) => {
                     const newServices = [...localContent.services];
                     newServices[idx] = { ...service, title: v };
                     updateSection('services', newServices);
                  }} />
                  <InputField label="Description" value={service.description} onChange={(v) => {
                     const newServices = [...localContent.services];
                     newServices[idx] = { ...service, description: v };
                     updateSection('services', newServices);
                  }} multiline />
                   <div className="mb-4">
                    <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2 font-bold">Icon Type</label>
                    <select 
                      value={service.icon}
                      onChange={(e) => {
                         const newServices = [...localContent.services];
                         newServices[idx] = { ...service, icon: e.target.value as any };
                         updateSection('services', newServices);
                      }}
                      className="w-full bg-neutral-800 border border-neutral-700 text-white rounded-lg p-3 focus:outline-none focus:border-white"
                    >
                      <option value="scissors">Scissors (Edit)</option>
                      <option value="bullhorn">Bullhorn (Ad)</option>
                      <option value="lightbulb">Lightbulb (Strategy)</option>
                    </select>
                  </div>
               </div>
             ))}
          </div>
        );
      case 'portfolio':
        return (
           <div className="space-y-6">
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold font-display">Portfolio</h2>
                <button 
                  onClick={() => {
                      const newId = Math.max(...localContent.portfolio.map(i => i.id)) + 1;
                      updateSection('portfolio', [...localContent.portfolio, { id: newId, title: 'New Project', category: 'Ad Creatives', imageUrl: '', videoUrl: '' }]);
                  }}
                  className="bg-white text-black px-4 py-2 rounded-full text-xs font-bold"
                >
                  + Add Item
                </button>
             </div>
             {localContent.portfolio.map((item, idx) => (
               <div key={item.id} className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 relative">
                  <button 
                    onClick={() => {
                        const newPortfolio = localContent.portfolio.filter((_, i) => i !== idx);
                        updateSection('portfolio', newPortfolio);
                    }}
                    className="absolute top-2 right-2 text-red-500 hover:text-red-400"
                  >
                    Remove
                  </button>
                  <InputField label="Title" value={item.title} onChange={(v) => {
                     const newItems = [...localContent.portfolio];
                     newItems[idx] = { ...item, title: v };
                     updateSection('portfolio', newItems);
                  }} />
                  <div className="mb-4">
                    <label className="block text-gray-400 text-xs uppercase tracking-wider mb-2 font-bold">Category</label>
                    <select 
                      value={item.category}
                      onChange={(e) => {
                         const newItems = [...localContent.portfolio];
                         newItems[idx] = { ...item, category: e.target.value as any };
                         updateSection('portfolio', newItems);
                      }}
                      className="w-full bg-neutral-800 border border-neutral-700 text-white rounded-lg p-3 focus:outline-none focus:border-white"
                    >
                      <option value="Ad Creatives">Ad Creatives</option>
                      <option value="Short Films">Short Films</option>
                      <option value="Social Media Edits">Social Media Edits</option>
                    </select>
                  </div>
                  <InputField label="Image URL (Thumbnail)" value={item.imageUrl} onChange={(v) => {
                     const newItems = [...localContent.portfolio];
                     newItems[idx] = { ...item, imageUrl: v };
                     updateSection('portfolio', newItems);
                  }} />
                  <InputField label="Video ID (YouTube)" value={item.videoUrl} onChange={(v) => {
                     const newItems = [...localContent.portfolio];
                     newItems[idx] = { ...item, videoUrl: v };
                     updateSection('portfolio', newItems);
                  }} />
               </div>
             ))}
          </div>
        );
      case 'process':
         return (
          <div className="space-y-6">
             <h2 className="text-2xl font-bold font-display mb-6">Process Steps</h2>
             {localContent.process.map((step, idx) => (
               <div key={idx} className="bg-neutral-900 p-4 rounded-xl border border-neutral-800">
                  <div className="flex justify-between items-center mb-2">
                    <h4 className="font-bold">Step {step.step}</h4>
                  </div>
                  <InputField label="Title" value={step.title} onChange={(v) => {
                     const newSteps = [...localContent.process];
                     newSteps[idx] = { ...step, title: v };
                     updateSection('process', newSteps);
                  }} />
                  <InputField label="Description" value={step.description} onChange={(v) => {
                     const newSteps = [...localContent.process];
                     newSteps[idx] = { ...step, description: v };
                     updateSection('process', newSteps);
                  }} multiline />
               </div>
             ))}
          </div>
        );
      case 'faq':
         return (
           <div className="space-y-6">
             <div className="flex justify-between items-center mb-6">
                <h2 className="text-2xl font-bold font-display">FAQ</h2>
                <button 
                  onClick={() => updateSection('faq', [...localContent.faq, { question: 'New Question?', answer: 'New Answer.' }])}
                  className="bg-white text-black px-4 py-2 rounded-full text-xs font-bold"
                >
                  + Add FAQ
                </button>
             </div>
             {localContent.faq.map((faq, idx) => (
               <div key={idx} className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 relative">
                  <button 
                    onClick={() => {
                        const newFaq = localContent.faq.filter((_, i) => i !== idx);
                        updateSection('faq', newFaq);
                    }}
                    className="absolute top-2 right-2 text-red-500 hover:text-red-400"
                  >
                    Remove
                  </button>
                  <InputField label="Question" value={faq.question} onChange={(v) => {
                     const newFaq = [...localContent.faq];
                     newFaq[idx] = { ...faq, question: v };
                     updateSection('faq', newFaq);
                  }} />
                  <InputField label="Answer" value={faq.answer} onChange={(v) => {
                     const newFaq = [...localContent.faq];
                     newFaq[idx] = { ...faq, answer: v };
                     updateSection('faq', newFaq);
                  }} multiline />
               </div>
             ))}
          </div>
        );
      case 'contact':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold font-display mb-6">Contact Info</h2>
            <InputField label="Heading" value={localContent.contact.heading} onChange={(v) => updateSection('contact', { ...localContent.contact, heading: v })} />
            <InputField label="Description" value={localContent.contact.description} onChange={(v) => updateSection('contact', { ...localContent.contact, description: v })} multiline />
            <InputField label="Email Address" value={localContent.contact.email} onChange={(v) => updateSection('contact', { ...localContent.contact, email: v })} />
            <InputField label="Phone Number" value={localContent.contact.phone} onChange={(v) => updateSection('contact', { ...localContent.contact, phone: v })} />
          </div>
        );
      case 'footer':
         return (
           <div className="space-y-6">
             <h2 className="text-2xl font-bold font-display mb-6">Social Links</h2>
             {localContent.footer.socials.map((social, idx) => (
               <div key={idx} className="bg-neutral-900 p-4 rounded-xl border border-neutral-800 mb-4">
                  <InputField label="Name" value={social.name} onChange={(v) => {
                     const newSocials = [...localContent.footer.socials];
                     newSocials[idx] = { ...social, name: v };
                     updateSection('footer', { ...localContent.footer, socials: newSocials });
                  }} />
                  <InputField label="Link (URL)" value={social.href} onChange={(v) => {
                     const newSocials = [...localContent.footer.socials];
                     newSocials[idx] = { ...social, href: v };
                     updateSection('footer', { ...localContent.footer, socials: newSocials });
                  }} />
               </div>
             ))}
          </div>
        );
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/95 backdrop-blur-xl flex overflow-hidden">
      {/* Sidebar */}
      <div className="w-64 border-r border-white/10 flex flex-col p-6 overflow-y-auto">
        <h2 className="text-xl font-bold font-display text-white mb-8">Admin Dashboard</h2>
        <nav className="space-y-2 flex-grow">
          <SectionButton label="Hero Section" active={activeTab === 'hero'} onClick={() => setActiveTab('hero')} />
          <SectionButton label="About Section" active={activeTab === 'about'} onClick={() => setActiveTab('about')} />
          <SectionButton label="Services" active={activeTab === 'services'} onClick={() => setActiveTab('services')} />
          <SectionButton label="Portfolio" active={activeTab === 'portfolio'} onClick={() => setActiveTab('portfolio')} />
          <SectionButton label="Process" active={activeTab === 'process'} onClick={() => setActiveTab('process')} />
          <SectionButton label="FAQ" active={activeTab === 'faq'} onClick={() => setActiveTab('faq')} />
          <SectionButton label="Contact" active={activeTab === 'contact'} onClick={() => setActiveTab('contact')} />
          <SectionButton label="Footer & Socials" active={activeTab === 'footer'} onClick={() => setActiveTab('footer')} />
        </nav>
        <div className="mt-8 pt-6 border-t border-white/10 space-y-3">
             <button onClick={resetContent} className="w-full py-2 px-4 border border-red-900/50 text-red-500 rounded-lg text-sm hover:bg-red-900/20 transition-colors">
                Reset to Defaults
            </button>
            <button onClick={() => { logout(); onClose(); }} className="w-full py-2 px-4 border border-white/20 text-gray-400 rounded-lg text-sm hover:bg-white/10 transition-colors">
                Log Out
            </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow flex flex-col h-full overflow-hidden">
        <div className="border-b border-white/10 p-6 flex justify-between items-center bg-black/50">
             <h3 className="text-gray-400">Editing: <span className="text-white font-bold capitalize">{activeTab}</span></h3>
             <div className="flex gap-4">
                 <button onClick={onClose} className="px-6 py-2 text-gray-400 hover:text-white transition-colors">Cancel</button>
                 <button onClick={handleSave} className="bg-white text-black px-8 py-2 rounded-full font-bold hover:scale-105 transition-transform shadow-[0_0_15px_rgba(255,255,255,0.3)]">Save Changes</button>
             </div>
        </div>
        <div className="flex-grow overflow-y-auto p-8">
            <div className="max-w-3xl mx-auto">
                {renderContent()}
            </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel;
