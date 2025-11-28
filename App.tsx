
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Services from './components/Services';
import Portfolio from './components/Portfolio';
import Process from './components/Process';
import FAQ from './components/FAQ';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Chatbot from './components/Chatbot';
import AdminPanel from './components/AdminPanel';
import { ContentProvider, useContent } from './context/ContentContext';

const AdminTrigger: React.FC<{ onOpen: () => void }> = ({ onOpen }) => {
  const { isAdmin } = useContent();
  return (
    <button 
      onClick={onOpen} 
      className="fixed bottom-6 left-6 z-40 p-3 bg-neutral-900/80 rounded-full text-gray-500 hover:text-white hover:bg-neutral-800 transition-all duration-300 backdrop-blur-md border border-white/5"
      aria-label="Admin Panel"
    >
      {isAdmin ? (
         <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
            <path d="M13.586 3.586a2 2 0 112.828 2.828l-.793.793-2.828-2.828.793-.793zM11.379 5.793L3 14.172V17h2.828l8.38-8.379-2.83-2.828z" />
         </svg>
      ) : (
        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
          <path fillRule="evenodd" d="M5 9V7a5 5 0 0110 0v2a2 2 0 012 2v5a2 2 0 01-2 2H5a2 2 0 01-2-2v-5a2 2 0 012-2zm8-2v2H7V7a3 3 0 016 0z" clipRule="evenodd" />
        </svg>
      )}
    </button>
  );
};

const LoginModal: React.FC<{ onClose: () => void; onLogin: () => void }> = ({ onClose, onLogin }) => {
    const [password, setPassword] = useState('');
    const [error, setError] = useState(false);
    const { login } = useContent();

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (login(password)) {
            onLogin();
        } else {
            setError(true);
        }
    };

    return (
        <div className="fixed inset-0 z-[100] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
            <div className="bg-neutral-900 border border-neutral-800 p-8 rounded-2xl w-full max-w-md shadow-2xl">
                <h2 className="text-2xl font-bold font-display text-white mb-6 text-center">Admin Access</h2>
                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <input 
                            type="password" 
                            value={password}
                            onChange={(e) => { setPassword(e.target.value); setError(false); }}
                            placeholder="Enter password"
                            className="w-full bg-black border border-neutral-700 rounded-lg p-3 text-white focus:outline-none focus:border-white transition-colors"
                            autoFocus
                        />
                         {error && <p className="text-red-500 text-sm mt-2">Incorrect password. Try 'admin123'.</p>}
                    </div>
                    <div className="flex gap-4">
                        <button type="button" onClick={onClose} className="w-full py-3 rounded-lg text-gray-400 hover:text-white transition-colors font-bold">Cancel</button>
                        <button type="submit" className="w-full bg-white text-black py-3 rounded-lg font-bold hover:bg-gray-200 transition-colors">Unlock</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

const AppContent: React.FC = () => {
  const [showAdmin, setShowAdmin] = useState(false);
  const [showLogin, setShowLogin] = useState(false);
  const { isAdmin } = useContent();

  useEffect(() => {
    // Check for /admin route on load
    if (window.location.pathname === '/admin') {
        const sessionAdmin = sessionStorage.getItem('isAdmin') === 'true';
        if (sessionAdmin) {
            setShowAdmin(true);
        } else {
            setShowLogin(true);
        }
    }
  }, []);

  const handleAdminClick = () => {
    if (isAdmin) {
        setShowAdmin(true);
    } else {
        setShowLogin(true);
    }
  };

  const handleClose = () => {
    setShowAdmin(false);
    setShowLogin(false);
    // If we were on the /admin route, revert to home to avoid confusion
    if (window.location.pathname === '/admin') {
        window.history.pushState({}, '', '/');
    }
  };

  return (
    <div className="bg-black text-gray-300 font-sans leading-relaxed tracking-wide relative min-h-screen">
      <div className="noise-overlay" aria-hidden="true"></div>
      
      <Header />
      <main className="pt-20 relative z-10">
        <Hero />
        <div className="container mx-auto px-6 space-y-24 md:space-y-32">
          <About />
          <Services />
          <Portfolio />
          <Process />
          <FAQ />
          <Contact />
        </div>
      </main>
      <Footer />
      <Chatbot />

      {/* Admin Controls */}
      <AdminTrigger onOpen={handleAdminClick} />
      {showLogin && <LoginModal onClose={handleClose} onLogin={() => { setShowLogin(false); setShowAdmin(true); }} />}
      {showAdmin && <AdminPanel onClose={handleClose} />}
    </div>
  );
};

const App: React.FC = () => {
  return (
    <ContentProvider>
        <AppContent />
    </ContentProvider>
  );
};

export default App;
