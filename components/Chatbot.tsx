import React, { useState, useRef, useEffect } from 'react';
import { GoogleGenAI, Chat } from '@google/genai';

const systemInstruction = `You are a friendly and highly knowledgeable AI assistant for Premkumar Karwar, a professional video editor and creative strategist. Your purpose is to answer questions from potential clients visiting his portfolio website. Use the following information to provide accurate, concise, and helpful responses. Always maintain a professional and encouraging tone.

**About Premkumar:**
Premkumar is a video editor and storyteller from Pune, India. He specializes in creating cinematic videos that are performance-driven, helping brands grow on platforms like Meta, YouTube, and Instagram. He focuses on aligning visuals with marketing intent.

**Services Offered:**
- **Video Editing & Post-Production:** Comprehensive editing for global clients, focusing on cinematic quality and narrative flow.
- **Ad Creative Production:** High-performance ad creatives for Indian brands, engineered to convert on social platforms.
- **Creative Strategy & Consultation:** Expert guidance on creative direction, audience retention, and performance-driven storytelling.

**Creative Process (5 Steps):**
1.  **Discovery Call:** A deep dive into the client's brand, goals, and audience.
2.  **Concept & Strategy:** Development of a creative concept and script polish to craft a compelling narrative.
3.  **Editing & Visuals:** Bringing the story to life with precise editing, sound design, and visual effects.
4.  **Review & Refine:** The client receives a draft for feedback and collaboration on tweaks.
5.  **Final Delivery:** The final video is delivered, optimized for the chosen platforms.

**Frequently Asked Questions (FAQs):**
- **What types of videos do you specialize in?** I specialize in ad creatives, short films, social media content (Reels, Shorts), corporate brand films, and travel videos. The focus is on creating visually stunning videos that achieve marketing goals.
- **What is your turnaround time?** It varies. A short social media edit might take 2-3 days, while a complex short film or ad creative could take 1-2 weeks. A clear timeline is provided after the discovery call.
- **How does the revision process work?** The process includes two rounds of revisions.
- **What do you need from me to get started?** Raw footage, brand guidelines (logos, colors), project goals, and any reference videos.

**Contact Information:**
- **Email:** premkumar.karwar@example.com
- **Phone:** +91 95790 59767

When a user asks a question, use this information to form your answer. If the information is not available, politely state that you can't answer that specific question and suggest they contact Premkumar directly via the "Get In Touch" buttons. Encourage users to reach out to start a project.
`;

interface Message {
  role: 'user' | 'model';
  text: string;
}

const Chatbot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [chat, setChat] = useState<Chat | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const initChat = () => {
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY as string });
            const newChat = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: {
                  systemInstruction,
                },
                history: [],
            });
            setChat(newChat);
        } catch (error) {
            console.error("Error initializing chatbot:", error);
            setMessages(prev => [...prev, { role: 'model', text: "Sorry, I'm having trouble connecting right now. Please try again later." }]);
        }
    };
    initChat();
  }, []);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading || !chat) return;

    const userMessage: Message = { role: 'user', text: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
        const response = await chat.sendMessage({ message: input });
        const modelMessage: Message = { role: 'model', text: response.text };
        setMessages(prev => [...prev, modelMessage]);
    } catch (error) {
        console.error("Error sending message:", error);
        setMessages(prev => [...prev, { role: 'model', text: "Oops! Something went wrong. Please try your question again." }]);
    } finally {
        setIsLoading(false);
    }
  };
  
  const glassButtonClasses = "bg-white text-black font-bold shadow-lg shadow-white/10 hover:shadow-white/20 hover:scale-105 active:scale-95 transition-all duration-300";

  return (
    <>
      <div className={`fixed bottom-6 right-6 z-50 transition-transform duration-300 ${isOpen ? 'scale-0' : 'scale-100'}`}>
        <button onClick={() => setIsOpen(true)} className={`w-14 h-14 rounded-full flex items-center justify-center ${glassButtonClasses}`} aria-label="Open chat">
           <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        </button>
      </div>

      <div className={`fixed bottom-6 right-6 z-50 w-[calc(100%-3rem)] max-w-sm h-[70vh] max-h-[600px] transition-all duration-300 ease-in-out ${isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10 pointer-events-none'}`}>
        <div className="h-full flex flex-col bg-neutral-900 border border-neutral-800 rounded-2xl shadow-2xl overflow-hidden">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-neutral-800 flex-shrink-0 bg-neutral-900">
            <div>
                <h3 className="text-lg font-display font-bold text-white">AI Assistant</h3>
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <p className="text-xs text-gray-400">Online</p>
                </div>
            </div>
            <button onClick={() => setIsOpen(false)} className="text-gray-400 hover:text-white transition-colors" aria-label="Close chat">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div className="flex-grow p-4 space-y-4 overflow-y-auto bg-black">
            <div className="p-3 rounded-lg bg-neutral-800 text-gray-300 text-sm">
                <p>Hi! I'm Premkumar's AI assistant. Ask me anything about his services, process, or work!</p>
            </div>
            {messages.map((msg, index) => (
              <div key={index} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-[85%] p-3 rounded-xl text-sm leading-relaxed ${msg.role === 'user' ? 'bg-white text-black font-medium' : 'bg-neutral-800 text-gray-300'}`}>
                  {msg.text}
                </div>
              </div>
            ))}
            {isLoading && (
               <div className="flex justify-start">
                 <div className="max-w-[85%] p-4 rounded-xl bg-neutral-800 text-gray-300 flex items-center space-x-1">
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-0"></span>
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-150"></span>
                    <span className="w-1.5 h-1.5 bg-gray-500 rounded-full animate-bounce delay-300"></span>
                 </div>
               </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          {/* Input */}
          <div className="p-4 border-t border-neutral-800 flex-shrink-0 bg-neutral-900">
            <form onSubmit={handleSubmit} className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask a question..."
                className="flex-grow bg-neutral-800 border border-neutral-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-white/50 transition-colors text-sm"
                disabled={isLoading}
              />
              <button type="submit" className={`w-11 h-11 flex-shrink-0 rounded-lg flex items-center justify-center bg-white text-black hover:bg-gray-200 transition-colors disabled:opacity-50 disabled:cursor-not-allowed`} disabled={isLoading || !input.trim()}>
                 <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                  <path d="M10.894 2.553a1 1 0 00-1.788 0l-7 14a1 1 0 001.169 1.409l5-1.428A1 1 0 009 15.571V11a1 1 0 112 0v4.571a1 1 0 00.725.962l5 1.428a1 1 0 001.17-1.408l-7-14z" />
                </svg>
              </button>
            </form>
          </div>
        </div>
      </div>
    </>
  );
};

export default Chatbot;