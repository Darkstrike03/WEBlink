import React, { useState, useEffect } from 'react';
import {QRCodeSVG} from 'qrcode.react'; // Import QRCode library
import logo from './assets/FullLogo_Transparent_NoBuffer.png'; 

const About = () => {
  const [userName, setUserName] = useState('User');
  const [isEditing, setIsEditing] = useState(false);
  const [tempName, setTempName] = useState('');
  const [userId] = useState(() => {
    // Generate or retrieve user ID from localStorage
    const stored = localStorage.getItem('weblink_user_id');
    if (stored) return stored;

    const newId = 'user_' + Math.random().toString(36).substr(2, 9);
    localStorage.setItem('weblink_user_id', newId);
    return newId;
  });

  useEffect(() => {
    // Load user name from localStorage
    const stored = localStorage.getItem('weblink_user_name');
    if (stored) setUserName(stored);
  }, []);

  const handleEditName = () => {
    setTempName(userName);
    setIsEditing(true);
  };

  const handleSaveName = () => {
    if (tempName.trim()) {
      setUserName(tempName.trim());
      localStorage.setItem('weblink_user_name', tempName.trim());
      setIsEditing(false);
    }
  };

  const handleCancelEdit = () => {
    setIsEditing(false);
    setTempName('');
  };

  const handleCopyToClipboard = () => {
    navigator.clipboard.writeText(userId);
    alert('User ID copied to clipboard!'); // Replace with a toast notification if needed
  };

  const generateQRData = () => {
    return JSON.stringify({
      userId: userId,
      userName: userName,
      app: 'WebLink',
      timestamp: new Date().toISOString(),
    });
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* App Information */}
      <div className="text-center mb-8">
        <div className="w-100 h-100 flex items-center justify-center mx-auto mb-4">
          <img
            src={logo}
            alt="WebLink Logo"
            className="w-40 h-40 rounded-lg"
          />
        </div>
        <h2 className="text-3xl font-bold text-gray-800 mb-2">WebLink</h2>
        <p className="text-lg text-gray-600 mb-4">Mesh Network Messenger</p>
        <p className="text-gray-500 max-w-2xl mx-auto">
          A hybrid PWA/mobile app that enables offline communication through mesh networks. 
          Connect with nearby devices using Bluetooth, WiFi Direct, and other protocols 
          without requiring internet connectivity.
        </p>
      </div>

      {/* User Profile Section */}
      <div className="bg-white rounded-xl shadow-lg p-6 mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Your Profile</h3>

        {/* User ID */}
        <div className="mb-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">User ID</label>
          <div className="flex items-center space-x-2">
            <input
              type="text"
              value={userId}
              readOnly
              className="flex-1 px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-600 font-mono text-sm"
            />
            <button
              onClick={handleCopyToClipboard}
              className="px-3 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm transition-colors duration-200"
              title="Copy to clipboard"
            >
              📋
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-1">
            This ID is unique to your device and cannot be changed
          </p>
        </div>

        {/* User Name */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-gray-700 mb-2">Display Name</label>
          {isEditing ? (
            <div className="flex items-center space-x-2">
              <input
                type="text"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                placeholder="Enter your name"
                autoFocus
              />
              <button
                onClick={handleSaveName}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 text-white rounded-lg text-sm transition-colors duration-200"
              >
                Save
              </button>
              <button
                onClick={handleCancelEdit}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg text-sm transition-colors duration-200"
              >
                Cancel
              </button>
            </div>
          ) : (
            <div className="flex items-center space-x-2">
              <span className="flex-1 px-3 py-2 bg-gray-100 border border-gray-300 rounded-lg text-gray-800">
                {userName}
              </span>
              <button
                onClick={handleEditName}
                className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm transition-colors duration-200"
              >
                Edit
              </button>
            </div>
          )}
        </div>

        {/* QR Code */}
        <div className="text-center">
          <h4 className="text-sm font-medium text-gray-700 mb-3">Your QR Code</h4>
          <div className="bg-gray-100 rounded-lg p-6 inline-block">
            <QRCodeSVG value={generateQRData()} size={192} />
          </div>
          <p className="text-xs text-gray-500 mt-2">
            Others can scan this to add you as a contact
          </p>
        </div>
      </div>

      {/* App Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="text-3xl mb-3">🌐</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Mesh Networking</h3>
          <p className="text-gray-600 text-sm">
            Connect with nearby devices using Bluetooth, WiFi Direct, and other protocols 
            to create a local mesh network for offline communication.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="text-3xl mb-3">📱</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Hybrid App</h3>
          <p className="text-gray-600 text-sm">
            Works as both a Progressive Web App and native mobile app using Capacitor. 
            Install on any device for the best experience.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="text-3xl mb-3">🔒</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Offline First</h3>
          <p className="text-gray-600 text-sm">
            All core functionality works without internet. Messages are stored locally 
            and synced when devices are in range.
          </p>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <div className="text-3xl mb-3">🚨</div>
          <h3 className="text-lg font-semibold text-gray-800 mb-2">Emergency SOS</h3>
          <p className="text-gray-600 text-sm">
            Send emergency messages to all nearby devices instantly. Perfect for 
            disaster situations or when help is needed urgently.
          </p>
        </div>
      </div>

      {/* Future Features */}
      <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
        <h3 className="text-lg font-semibold text-blue-800 mb-3">🚀 Coming Soon</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-blue-700">
          <div>• File sharing and media messages</div>
          <div>• Supabase integration for cloud backup</div>
          <div>• Group chats and channels</div>
          <div>• Advanced mesh network protocols</div>
        </div>
      </div>
    </div>
  );
};

export default About;

