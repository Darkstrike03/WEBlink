import React, { useState, useEffect, useRef } from 'react';
import { useParams, useLocation, useNavigate } from 'react-router-dom';
import { addMessage, getMessagesByChatId } from '../db'; // Import IndexedDB functions

const ChatView = () => {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const messagesEndRef = useRef(null);

  const chat = location.state?.chat || { name: 'Unknown Chat' };

  // Load messages from IndexedDB
  useEffect(() => {
    const loadMessages = async () => {
      const chatMessages = await getMessagesByChatId(id);
      setMessages(chatMessages);
    };

    loadMessages();
  }, [id]);

  const handleSendMessage = async () => {
    if (!newMessage.trim()) return;

    const messageData = {
      id: Date.now(),
      chatId: id,
      text: newMessage.trim(),
      timestamp: new Date().toISOString(),
      sender: 'You',
    };

    await addMessage(messageData); // Save to IndexedDB
    setMessages((prev) => [...prev, messageData]); // Update UI
    setNewMessage('');
  };

  return (
    <div className="flex flex-col h-full max-w-4xl mx-auto px-4 py-6">
      {/* Chat Header */}
      <div className="flex items-center justify-between mb-4">
        <button
          onClick={() => navigate(-1)} // Navigate back to Chats
          className="text-blue-600 hover:underline"
        >
          Back
        </button>
        <h2 className="text-xl font-bold text-gray-800">{chat.name}</h2>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto bg-white rounded-lg shadow-md p-4 mb-4">
        {messages.map((message, index) => (
          <div
            key={index}
            className={`mb-4 ${
              message.sender === 'You' ? 'text-right' : 'text-left'
            }`}
          >
            <div
              className={`inline-block px-4 py-2 rounded-lg ${
                message.sender === 'You'
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-200 text-gray-800'
              }`}
            >
              {message.text}
            </div>
            <div className="text-xs text-gray-500 mt-1">
              {new Date(message.timestamp).toLocaleTimeString()}
            </div>
          </div>
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* Message Input */}
      <div className="flex items-center space-x-2">
        <input
          type="text"
          value={newMessage}
          onChange={(e) => setNewMessage(e.target.value)}
          placeholder="Type a message..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg"
        />
        <button
          onClick={handleSendMessage}
          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatView;