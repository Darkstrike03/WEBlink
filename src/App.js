import React, { useState, useEffect } from 'react';
import { usePWAInstall } from './hooks/usePWAInstall';
import PWAInstallPrompt from './components/PWAInstallPrompt';
import FloatingInstallButton from './components/FloatingInstallButton';
import Header from './components/Header';
import Navigation from './components/Navigation';
import Chats from './components/Chats';
import SOS from './components/SOS';
import About from './components/About';
import ChatView from './components/ChatView';
import './App.css';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';

// Separate component that uses useLocation hook
function AppContent() {
  const [currentSection, setCurrentSection] = useState('chats');
  const [isMobile, setIsMobile] = useState(false);
  const { isInstallable, isInstalled } = usePWAInstall();
  const location = useLocation();

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth <= 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);

    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const renderSection = () => {
    switch (currentSection) {
      case 'chats':
        return <Chats />;
      case 'sos':
        return <SOS />;
      case 'about':
        return <About />;
      default:
        return <Chats />;
    }
  };

  // Determine if the current route is ChatView
  const isChatView = location.pathname.startsWith('/chat/');

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />

      <main className="flex-1 pb-20 md:pb-0">
        <Routes>
          <Route path="/" element={renderSection()} />
          <Route path="/chat/:id" element={<ChatView />} />
        </Routes>
      </main>

      {/* Show Navigation only if not in ChatView */}
      {!isChatView && (
        <Navigation
          currentSection={currentSection}
          onSectionChange={setCurrentSection}
          isMobile={isMobile}
        />
      )}

      {/* PWA Install Components */}
      {isInstallable && !isInstalled && (
        <>
          <PWAInstallPrompt />
          <FloatingInstallButton />
        </>
      )}
    </div>
  );
}

// Main App component that provides the Router context
function App() {
  return (
    <Router>
      <AppContent />
    </Router>
  );
}

export default App;
