import React from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faComments, faExclamationTriangle, faInfoCircle } from '@fortawesome/free-solid-svg-icons';

const Navigation = ({ currentSection, onSectionChange, isMobile }) => {
  const navItems = [
    { id: 'chats', label: 'Chats', icon: faComments },
    { id: 'sos', label: 'SOS', icon: faExclamationTriangle },
    { id: 'about', label: 'About', icon: faInfoCircle }
  ];

  if (isMobile) {
    // Bottom navigation for mobile
    return (
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 z-40">
        <div className="flex justify-around py-2">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`flex flex-col items-center py-2 px-4 rounded-lg transition-all duration-200 ${
                currentSection === item.id
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-600 hover:text-gray-800'
              }`}
            >
              <FontAwesomeIcon icon={item.icon} className="text-xl mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </nav>
    );
  }

  // Top navigation for desktop
  return (
    <nav className="bg-white border-b border-gray-200 sticky top-16 z-20">
      <div className="max-w-4xl mx-auto px-4">
        <div className="flex space-x-8">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => onSectionChange(item.id)}
              className={`flex items-center space-x-2 py-4 px-2 border-b-2 transition-all duration-200 ${
                currentSection === item.id
                  ? 'text-blue-600 border-blue-600'
                  : 'text-gray-600 border-transparent hover:text-gray-800 hover:border-gray-300'
              }`}
            >
              <FontAwesomeIcon icon={item.icon} className="text-lg" />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </div>
      </div>
    </nav>
  );
};

export default Navigation;
