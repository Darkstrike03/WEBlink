import React, { useState } from 'react';

const SOS = () => {
  const [isSending, setIsSending] = useState(false);
  const [selectedMessage, setSelectedMessage] = useState('');
  const [customMessage, setCustomMessage] = useState('');

  const predefinedMessages = [
    { id: 1, text: 'Help! Leg broken', icon: '🦴' },
    { id: 2, text: 'No food or water', icon: '🍽️' },
    { id: 3, text: 'Medical emergency', icon: '🏥' },
    { id: 4, text: 'Lost and need help', icon: '🧭' },
    { id: 5, text: 'Injured, need assistance', icon: '🩹' },
    { id: 6, text: 'Trapped, need rescue', icon: '🚪' }
  ];

  const handleSOS = async () => {
    if (!selectedMessage && !customMessage.trim()) {
      alert('Please select a message or enter a custom message');
      return;
    }

    setIsSending(true);
    
    // Simulate sending SOS message
    setTimeout(() => {
      const message = selectedMessage || customMessage;
      console.log('SOS sent:', message);
      
      // In a real app, this would send via mesh network
      alert(`SOS message sent: "${message}"\n\nSearching for nearby devices...`);
      
      setIsSending(false);
      setSelectedMessage('');
      setCustomMessage('');
    }, 2000);
  };

  const handleQuickSOS = () => {
    if (selectedMessage) {
      handleSOS();
    } else {
      alert('Please select a message first');
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold text-gray-800 mb-2">Emergency SOS</h2>
        <p className="text-gray-600">
          Send emergency messages to nearby devices via mesh network
        </p>
      </div>

      {/* Main SOS Button */}
      <div className="text-center mb-8">
        <button
          onClick={handleSOS}
          disabled={isSending || (!selectedMessage && !customMessage.trim())}
          className={`w-48 h-48 rounded-full shadow-2xl transition-all duration-300 transform hover:scale-105 active:scale-95 ${
            isSending
              ? 'bg-gray-400 cursor-not-allowed'
              : 'bg-red-600 hover:bg-red-700 active:bg-red-800'
          }`}
        >
          <div className="text-white">
            <div className="text-6xl mb-2">🚨</div>
            <div className="text-2xl font-bold">SOS</div>
            <div className="text-sm opacity-90">
              {isSending ? 'Sending...' : 'Press for Emergency'}
            </div>
          </div>
        </button>
      </div>

      {/* Predefined Messages */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
          Quick Emergency Messages
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
          {predefinedMessages.map((message) => (
            <button
              key={message.id}
              onClick={() => setSelectedMessage(message.text)}
              className={`p-4 rounded-lg border-2 transition-all duration-200 ${
                selectedMessage === message.text
                  ? 'border-red-500 bg-red-50 text-red-700'
                  : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
              }`}
            >
              <div className="flex items-center space-x-3">
                <span className="text-2xl">{message.icon}</span>
                <span className="font-medium">{message.text}</span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Message */}
      <div className="mb-8">
        <h3 className="text-xl font-semibold text-gray-800 mb-4 text-center">
          Custom Emergency Message
        </h3>
        <div className="max-w-md mx-auto">
          <textarea
            value={customMessage}
            onChange={(e) => setCustomMessage(e.target.value)}
            placeholder="Type your emergency message here..."
            className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:border-transparent resize-none"
            rows="3"
          />
        </div>
      </div>

      {/* Quick Send Button */}
      {selectedMessage && (
        <div className="text-center">
          <button
            onClick={handleQuickSOS}
            disabled={isSending}
            className="bg-red-600 hover:bg-red-700 text-white px-8 py-3 rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSending ? 'Sending SOS...' : `Send: "${selectedMessage}"`}
          </button>
        </div>
      )}

      {/* Information */}
      <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-200">
        <div className="flex items-start space-x-3">
          <div className="text-blue-600 text-xl">ℹ️</div>
          <div className="text-sm text-blue-800">
            <p className="font-medium mb-1">How SOS works:</p>
            <ul className="list-disc list-inside space-y-1">
              <li>Messages are sent to all nearby devices via mesh network</li>
              <li>Works offline using Bluetooth, WiFi Direct, and other protocols</li>
              <li>Messages are encrypted and secure</li>
              <li>Only use in genuine emergencies</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SOS;
