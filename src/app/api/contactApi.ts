import { projectId, publicAnonKey } from '/utils/supabase/info';
import { supabase } from '../../lib/supabase';

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  phone: string;
  company_name?: string;
  service_required: string;
  message: string;
  status?: 'unread' | 'read' | 'replied' | 'archived';
  created_at?: string;
  updated_at?: string;
}

// LocalStorage key for contact messages
const STORAGE_KEY = 'sofcore_contact_messages';

// Helper to get messages from localStorage
function getStoredMessages(): ContactMessage[] {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : [];
  } catch (error) {
    console.error('Error reading from localStorage:', error);
    return [];
  }
}

// Helper to save messages to localStorage
function saveStoredMessages(messages: ContactMessage[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(messages));
  } catch (error) {
    console.error('Error saving to localStorage:', error);
  }
}

// Submit a new contact message (public - anyone can submit)
export async function submitContactMessage(
  message: Omit<ContactMessage, 'id' | 'status' | 'created_at' | 'updated_at'>
): Promise<ContactMessage | null> {
  try {
    const id = crypto.randomUUID();
    const now = new Date().toISOString();
    
    const newMessage: ContactMessage = {
      id,
      ...message,
      status: 'unread',
      created_at: now,
      updated_at: now,
    };
    
    const messages = getStoredMessages();
    messages.unshift(newMessage); // Add to beginning
    saveStoredMessages(messages);
    
    console.log('Contact message saved successfully:', newMessage);
    return newMessage;
  } catch (error) {
    console.error('Error submitting contact message:', error);
    throw error;
  }
}

// Get all contact messages (admin only)
export async function getContactMessages(statusFilter?: string): Promise<ContactMessage[]> {
  try {
    let messages = getStoredMessages();
    
    // Filter by status if provided
    if (statusFilter && statusFilter !== 'all') {
      messages = messages.filter(m => m.status === statusFilter);
    }
    
    // Sort by created_at desc
    messages.sort((a, b) => 
      new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime()
    );
    
    return messages;
  } catch (error) {
    console.error('Error fetching contact messages:', error);
    return [];
  }
}

// Get a single contact message by ID
export async function getContactMessageById(id: string): Promise<ContactMessage | null> {
  try {
    const messages = getStoredMessages();
    return messages.find(m => m.id === id) || null;
  } catch (error) {
    console.error('Error fetching contact message:', error);
    return null;
  }
}

// Update contact message status
export async function updateContactMessageStatus(
  id: string,
  status: ContactMessage['status']
): Promise<ContactMessage | null> {
  try {
    const messages = getStoredMessages();
    const index = messages.findIndex(m => m.id === id);
    
    if (index === -1) {
      return null;
    }
    
    messages[index] = {
      ...messages[index],
      status,
      updated_at: new Date().toISOString(),
    };
    
    saveStoredMessages(messages);
    return messages[index];
  } catch (error) {
    console.error('Error updating contact message status:', error);
    return null;
  }
}

// Delete contact message
export async function deleteContactMessage(id: string): Promise<boolean> {
  try {
    const messages = getStoredMessages();
    const filtered = messages.filter(m => m.id !== id);
    
    if (filtered.length === messages.length) {
      return false; // Message not found
    }
    
    saveStoredMessages(filtered);
    return true;
  } catch (error) {
    console.error('Error deleting contact message:', error);
    return false;
  }
}

// Get contact messages statistics
export async function getContactMessagesStats(): Promise<{
  total: number;
  unread: number;
  read: number;
  replied: number;
  archived: number;
}> {
  try {
    const messages = getStoredMessages();
    
    return {
      total: messages.length,
      unread: messages.filter(m => m.status === 'unread').length,
      read: messages.filter(m => m.status === 'read').length,
      replied: messages.filter(m => m.status === 'replied').length,
      archived: messages.filter(m => m.status === 'archived').length,
    };
  } catch (error) {
    console.error('Error fetching contact messages stats:', error);
    return {
      total: 0,
      unread: 0,
      read: 0,
      replied: 0,
      archived: 0,
    };
  }
}

// Generate WhatsApp link with pre-filled message
export function generateWhatsAppLink(
  phoneNumber: string,
  name?: string,
  message?: string
): string {
  // Remove all non-numeric characters from phone number
  const cleanPhone = phoneNumber.replace(/\D/g, '');
  
  let defaultMessage = `Hi, I'm interested in your services.`;
  
  if (name && message) {
    defaultMessage = `Hi, my name is ${name}. ${message}`;
  } else if (name) {
    defaultMessage = `Hi, my name is ${name}. I'm interested in your services.`;
  } else if (message) {
    defaultMessage = message;
  }
  
  const encodedMessage = encodeURIComponent(defaultMessage);
  return `https://wa.me/${cleanPhone}?text=${encodedMessage}`;
}