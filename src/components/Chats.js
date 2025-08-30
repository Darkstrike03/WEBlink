import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getContacts, deleteContact, deleteMessagesByChatId } from '../db'; // Import IndexedDB functions
import AddContactModal from './AddContactModal';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUserPlus } from '@fortawesome/free-solid-svg-icons';

const Chats = () => {
  const [chats, setChats] = useState([]);
  const [showAddModal, setShowAddModal] = useState(false);
  const [selectedChat, setSelectedChat] = useState(null); // For delete confirmation
  const navigate = useNavigate();

  // Load contacts from IndexedDB
  useEffect(() => {
    const loadContacts = async () => {
      const contacts = await getContacts();
      setChats(contacts);
    };

    loadContacts();
  }, []);

  const handleAddContact = () => {
    setShowAddModal(true);
  };

  const handleContactAdded = (contactData) => {
    setChats((prev) => [...prev, contactData]); // Update UI
  };

  const openChat = (chat) => {
    navigate(`/chat/${chat.id}`, { state: { chat } }); // Navigate to ChatView
  };

  const handleDeleteContact = async () => {
    if (selectedChat) {
      await deleteContact(selectedChat.id); // Delete contact from IndexedDB
      await deleteMessagesByChatId(selectedChat.id); // Delete associated messages
      setChats((prev) => prev.filter((chat) => chat.id !== selectedChat.id)); // Update UI
      setSelectedChat(null); // Close the confirmation popup
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-6">
      {/* Header */}
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-800">Chats</h2>
        <button
          onClick={handleAddContact}
          className="bg-blue-600 hover:bg-blue-700 text-white p-3 rounded-full shadow-lg flex items-center justify-center space-x-2"
        >
          <FontAwesomeIcon icon={faUserPlus} className="w-6 h-6" />
        </button>
      </div>

      {/* Chat List */}
      <div className="space-y-3">
        {chats.length === 0 ? (
          <div className="text-center text-gray-500">No contacts yet</div>
        ) : (
          chats.map((chat) => (
            <div
              key={chat.id}
              className="bg-white p-4 rounded-lg shadow-sm cursor-pointer"
              onClick={() => openChat(chat)} // Open chat on click
              onDoubleClick={() => setSelectedChat(chat)} // Show delete popup on double-click
              onContextMenu={(e) => {
                e.preventDefault();
                setSelectedChat(chat); // Show delete popup on right-click (desktop)
              }}
            >
              <h3 className="font-semibold text-gray-800">{chat.name}</h3>
              <p className="text-sm text-gray-500">
                Added on {new Date(chat.timestamp).toLocaleDateString()}
              </p>
            </div>
          ))
        )}
      </div>

      {/* Add Contact Modal */}
      {showAddModal && (
        <AddContactModal
          onClose={() => setShowAddModal(false)}
          onContactAdded={handleContactAdded}
        />
      )}

      {/* Delete Confirmation Popup */}
      {selectedChat && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-lg p-6 max-w-sm w-full">
            <h3 className="text-lg font-bold text-gray-800 mb-4">
              Delete Contact
            </h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to delete <strong>{selectedChat.name}</strong> and all their chats?
            </p>
            <div className="flex justify-end space-x-4">
              <button
                onClick={() => setSelectedChat(null)}
                className="px-4 py-2 bg-gray-600 hover:bg-gray-700 text-white rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleDeleteContact}
                className="px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Chats;
