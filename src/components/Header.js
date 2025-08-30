import React, { useState, useEffect } from 'react';
import logo from './assets/FullLogo_Transparent_NoBuffer.png'; // Adjust the path if needed

const Header = () => {
  const [signalStrength, setSignalStrength] = useState(4); // 1-5 scale
  const [isOnline, setIsOnline] = useState(navigator.onLine); // Use navigator.onLine for initial status

  useEffect(() => {
    // Simulate signal strength changes
    const interval = setInterval(() => {
      setSignalStrength((prev) => {
        const change = Math.random() > 0.5 ? (Math.random() > 0.5 ? 1 : -1) : 0;
        return Math.max(1, Math.min(5, prev + change)); // Keep within 1-5 range
      });
    }, 5000);

    // Handle online/offline status
    const handleOnline = () => {
      setIsOnline(true);
      alert('You are back online!'); // Optional: Replace with a toast notification
    };
    const handleOffline = () => {
      setIsOnline(false);
      alert('You are offline!'); // Optional: Replace with a toast notification
    };

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      clearInterval(interval);
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  const getSignalColor = () => {
    if (signalStrength >= 4) return 'text-green-500';
    if (signalStrength >= 3) return 'text-yellow-500';
    if (signalStrength >= 2) return 'text-orange-500';
    return 'text-red-500';
  };

  return (
    <header className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-30">
      <div className="max-w-4xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo and App Name */}
          <div className="flex items-center space-x-3">
            <img
              src={logo}
              alt="WebLink Logo"
              className="w-10 h-10 rounded-lg"
            />
            <div>
              <h1 className="text-xl font-bold text-gray-800">WebLink</h1>
              <p className="text-xs text-gray-500">Mesh Network Messenger</p>
            </div>
          </div>

          {/* Signal Strength and Status */}
          <div className="flex items-center space-x-3">
            {/* Signal Strength */}
            <div className="flex items-center space-x-2">
              <div className={`text-sm ${getSignalColor()}`}>
                <span>📶</span>
              </div>
              <div className="flex space-x-1">
                {[...Array(5)].map((_, i) => (
                  <div
                    key={i}
                    className={`w-1 h-3 rounded-full ${
                      i < signalStrength ? getSignalColor().replace('text-', 'bg-') : 'bg-gray-300'
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Online/Offline Status */}
            <div className="flex items-center space-x-1">
              <div
                className={`w-2 h-2 rounded-full ${
                  isOnline ? 'bg-green-500' : 'bg-red-500'
                }`}
              />
              <span className="text-xs text-gray-500">
                {isOnline ? 'Online' : 'Offline'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
