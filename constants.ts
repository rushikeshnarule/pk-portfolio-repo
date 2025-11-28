
import { SiteContent, PortfolioItem, ServiceItem, ProcessStep, FAQItem } from './types';

export const NAV_LINKS = [
  { name: 'About', href: '#about' },
  { name: 'Services', href: '#services' },
  { name: 'Work', href: '#portfolio' },
  { name: 'FAQ', href: '#faq' },
];

const DEFAULT_SERVICES: ServiceItem[] = [
  {
    title: 'Video Editing & Post-Production',
    description: 'Comprehensive editing for global clients, focusing on cinematic quality and narrative flow.',
    icon: 'scissors',
  },
  {
    title: 'Ad Creative Production',
    description: 'High-performance ad creatives for Indian brands, engineered to convert on social platforms.',
    icon: 'bullhorn',
  },
  {
    title: 'Creative Strategy & Consultation',
    description: 'Expert guidance on creative direction, audience retention, and performance-driven storytelling.',
    icon: 'lightbulb',
  },
];


const DEFAULT_PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 1,
    title: 'Corporate Brand Film',
    category: 'Ad Creatives',
    imageUrl: 'https://images.pexels.com/photos/1647972/pexels-photo-1647972.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&dpr=1',
    videoUrl: 'G2TBbOdhmjk',
  },
  {
    id: 2,
    title: 'Cinematic Travel Edit',
    category: 'Short Films',
    imageUrl: 'https://images.pexels.com/photos/2387873/pexels-photo-2387873.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&dpr=1',
    videoUrl: 'aTg7y-mt7a4',
  },
  {
    id: 3,
    title: 'Music Video Edit',
    category: 'Short Films',
    imageUrl: 'https://images.pexels.com/photos/144428/pexels-photo-144428.jpeg?auto=compress&cs=tinysrgb&w=800&h=450&dpr=1',
    videoUrl: 'ZnU9u9M2mB8',
  },
  {
    id: 4,
    title: 'Dynamic Product Short',
    category: 'Social Media Edits',
    imageUrl: 'https://images.pexels.com/photos/4065624/pexels-photo-4065624.jpeg?auto=compress&cs=tinysrgb&w=600&h=1067&dpr=1',
    videoUrl: 'ZhQa179MAEc',
  },
  {
    id: 5,
    title: 'Engaging Influencer Reel',
    category: 'Social Media Edits',
    imageUrl: 'https://images.pexels.com/photos/2774547/pexels-photo-2774547.jpeg?auto=compress&cs=tinysrgb&w=600&h=1067&dpr=1',
    videoUrl: '0IrnA6LRzS4',
  },
  {
    id: 6,
    title: 'Fast-Paced Lifestyle Short',
    category: 'Social Media Edits',
    imageUrl: 'https://images.pexels.com/photos/3764579/pexels-photo-3764579.jpeg?auto=compress&cs=tinysrgb&w=600&h=1067&dpr=1',
    videoUrl: 'yaCg_6amyD0',
  },
];

const DEFAULT_PROCESS_STEPS: ProcessStep[] = [
  {
    step: 1,
    title: 'Discovery Call',
    description: 'We start with a deep dive into your brand, goals, and audience to ensure we\'re aligned from day one.',
  },
  {
    step: 2,
    title: 'Concept & Strategy',
    description: 'I\'ll develop a creative concept and script polish that crafts a compelling narrative and a strong hook.',
  },
  {
    step: 3,
    title: 'Editing & Visuals',
    description: 'This is where the magic happens. I\'ll bring the story to life with precise editing, sound design, and visual effects.',
  },
  {
    step: 4,
    title: 'Review & Refine',
    description: 'You\'ll get a draft for feedback. We\'ll collaborate to make any necessary tweaks and refinements.',
  },
  {
    step: 5,
    title: 'Final Delivery',
    description: 'Receive your final video, optimized with the perfect exports for your chosen platforms.',
  },
];

const DEFAULT_FAQS: FAQItem[] = [
  {
    question: 'What types of videos do you specialize in?',
    answer: 'I specialize in a wide range of videos, including ad creatives, short films, social media content (Reels, Shorts), corporate brand films, and travel videos. My core focus is on creating videos that are not only visually stunning but also achieve specific marketing goals.'
  },
  {
    question: 'What is your turnaround time for a typical project?',
    answer: 'Turnaround time varies depending on the complexity and length of the video. A short social media edit might take 2-3 days, while a more complex short film or ad creative could take 1-2 weeks. I always provide a clear timeline after our initial discovery call.'
  },
  {
    question: 'How does the revision process work?',
    answer: 'I believe in collaboration. My process typically includes two rounds of revisions. After I deliver the first cut, you can provide feedback for changes. I\'ll implement them and send a second version for final approval before delivery.'
  },
  {
    question: 'What do you need from me to get started?',
    answer: 'To get started, I typically need the raw footage, any specific brand guidelines (logos, colors, fonts), a brief overview of the project goals, and any reference videos you like. The more information you can provide, the better I can bring your vision to life.'
  }
];

export const DEFAULT_CONTENT: SiteContent = {
  hero: {
    heading: 'Crafting Visuals That',
    subHeading: 'Convert & Captivate.',
    description: 'I’m a video editor and creative strategist, turning raw footage into high-performance content that drives results for brands and creators worldwide.',
    videoUrl: 'G2TBbOdhmjk'
  },
  about: {
    heading: 'From Raw Footage to Revenue.',
    paragraphs: [
      'I’m Premkumar — a video editor and storyteller from Pune, India. My work bridges creativity with performance — producing videos that not only look cinematic but also convert.',
      'I’ve learned the psychology behind audience targeting, retention hooks, and ad-driven storytelling that helps brands grow faster on platforms like Meta, YouTube, and Instagram.',
      'Whether it’s re-scripting, visualizing, or editing, I focus on aligning visuals with marketing intent — so every second of your video works harder.'
    ],
    imageUrl: 'https://picsum.photos/seed/profile/600/700'
  },
  services: DEFAULT_SERVICES,
  portfolio: DEFAULT_PORTFOLIO_ITEMS,
  process: DEFAULT_PROCESS_STEPS,
  faq: DEFAULT_FAQS,
  contact: {
    heading: 'Let’s Create Together',
    description: 'Ready to create something amazing? Whether you have a question or a project in mind, I\'d love to hear from you.',
    email: 'premkumarkarwarsanjay2274@gmail.com',
    phone: '+919579059767'
  },
  footer: {
    socials: [
      { name: 'LinkedIn', href: '#' },
      { name: 'Instagram', href: '#' },
      { name: 'YouTube', href: '#' },
    ]
  }
};
