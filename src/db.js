import Dexie from 'dexie';

// Create the database
const db = new Dexie('WebLinkDB');

// Define the schema
db.version(1).stores({
  contacts: 'id, name, timestamp', // Contacts table
  messages: 'id, chatId, text, timestamp, sender', // Messages table
});

// Add a contact
export const addContact = async (contact) => {
  await db.contacts.add(contact);
};

// Get all contacts
export const getContacts = async () => {
  return await db.contacts.toArray();
};

// Delete a contact
export const deleteContact = async (id) => {
  await db.contacts.delete(id);
};

// Add a message
export const addMessage = async (message) => {
  await db.messages.add(message);
};

// Get messages by chat ID
export const getMessagesByChatId = async (chatId) => {
  return await db.messages.where('chatId').equals(chatId).toArray();
};

// Delete messages by chat ID
export const deleteMessagesByChatId = async (chatId) => {
  await db.messages.where('chatId').equals(chatId).delete();
};

export default db;