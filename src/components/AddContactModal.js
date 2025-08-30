import React, { useState, useEffect, useRef } from 'react';
import { Html5QrcodeScanner } from 'html5-qrcode';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserPlus, faQrcode, faTimes } from '@fortawesome/free-solid-svg-icons';
import { addContact } from '../db'; // Your IndexedDB logic

const AddContactModal = ({ onClose, onContactAdded }) => {
  const [activeTab, setActiveTab] = useState('scan');
  const [manualName, setManualName] = useState('');
  const [qrError, setQrError] = useState(null);
  const scannerRef = useRef(null); // ✅ Track scanner instance

  useEffect(() => {
    if (activeTab === 'scan' && !scannerRef.current) {
      scannerRef.current = new Html5QrcodeScanner('qr-reader', {
        fps: 10,
        qrbox: 250,
      });

      scannerRef.current.render(
        (decodedText) => {
          try {
            const contactData = JSON.parse(decodedText);
            onContactAdded(contactData);
            onClose();
          } catch (e) {
            setQrError('Invalid QR code format');
          }
        },
        (error) => {
          // Handle QR scan errors gracefully
          if (error.name !== 'NotFoundException') {
            console.warn('QR Scan Error:', error);
          }
        }
      );
    }

    return () => {
      if (scannerRef.current) {
        scannerRef.current.clear().then(() => {
          scannerRef.current = null;
        });
      }
    };
  }, [activeTab]);

  const handleManualAdd = async () => {
    if (manualName.trim()) {
      const contactData = {
        id: Date.now(),
        name: manualName.trim(),
        timestamp: new Date().toISOString(),
      };

      await addContact(contactData);
      onContactAdded(contactData);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full max-h-[90vh] overflow-hidden">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h3 className="text-xl font-bold text-gray-800">Add Contact</h3>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
          >
            <FontAwesomeIcon icon={faTimes} className="w-6 h-6" />
          </button>
        </div>

        {/* Tabs */}
        <div className="flex border-b border-gray-200">
          <button
            onClick={() => setActiveTab('scan')}
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors duration-200 ${
              activeTab === 'scan'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <FontAwesomeIcon icon={faQrcode} className="mr-2" />
            Scan QR Code
          </button>
          <button
            onClick={() => setActiveTab('manual')}
            className={`flex-1 py-3 px-4 text-sm font-medium transition-colors duration-200 ${
              activeTab === 'manual'
                ? 'text-blue-600 border-b-2 border-blue-600'
                : 'text-gray-500 hover:text-gray-700'
            }`}
          >
            <FontAwesomeIcon icon={faUserPlus} className="mr-2" />
            Manual Entry
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {activeTab === 'scan' ? (
            <div className="text-center">
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Scan QR Code</h4>
              <p className="text-gray-600 mb-4">
                Point your camera at a WebLink QR code to add a new contact
              </p>
              <div className="bg-gray-100 rounded-lg p-4 mb-4">
                <div id="qr-reader" className="w-full" />
              </div>
              {qrError && <p className="text-red-500 text-sm">{qrError}</p>}
            </div>
          ) : (
            <div>
              <h4 className="text-lg font-semibold text-gray-800 mb-2">Manual Entry</h4>
              <p className="text-gray-600 mb-4">Enter contact details manually</p>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Contact Name
                  </label>
                  <input
                    type="text"
                    value={manualName}
                    onChange={(e) => setManualName(e.target.value)}
                    placeholder="Enter contact name"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <button
                  onClick={handleManualAdd}
                  disabled={!manualName.trim()}
                  className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-medium transition-colors duration-200 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
                >
                  <FontAwesomeIcon icon={faUserPlus} className="text-white" />
                  <span>Add Contact</span>
                </button>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-gray-200 bg-gray-50">
          <p className="text-xs text-gray-500 text-center">
            Contacts are added locally and can communicate via mesh network
          </p>
        </div>
      </div>
    </div>
  );
};

export default AddContactModal;