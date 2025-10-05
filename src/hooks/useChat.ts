import { useState, useCallback } from 'react';
import { Message, ChatState } from '../types/chat';

const generateId = () => Math.random().toString(36).substr(2, 9);

const simulateBotResponse = async (userMessage: string): Promise<string> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000 + Math.random() * 2000));
  
  // Simple bot responses based on keywords
  const responses = [
    "That's interesting! Tell me more about that.",
    "I understand what you're saying.",
    "Thanks for sharing that with me.",
    "I see your point of view.",
    "That's a great question!",
    "I'm here to help if you need anything.",
    "What do you think about this topic?",
    "I appreciate you taking the time to explain that.",
  ];
  
  // Add some context-aware responses
  if (userMessage.toLowerCase().includes('hello') || userMessage.toLowerCase().includes('hi')) {
    return "Hello! How can I help you today?";
  }
  
  if (userMessage.toLowerCase().includes('help')) {
    return "I'm here to help! What would you like to know?";
  }
  
  if (userMessage.toLowerCase().includes('thank')) {
    return "You're welcome! Is there anything else I can help you with?";
  }
  
  return responses[Math.floor(Math.random() * responses.length)];
};

export const useChat = () => {
  const [state, setState] = useState<ChatState>({
    messages: [],
    isLoading: false,
    error: null,
  });

  const sendMessage = useCallback(async (content: string) => {
    if (!content.trim()) return;

    const userMessage: Message = {
      id: generateId(),
      content: content.trim(),
      sender: 'user',
      timestamp: new Date(),
      status: 'sending',
    };

    // Add user message immediately
    setState(prev => ({
      ...prev,
      messages: [...prev.messages, userMessage],
      isLoading: true,
      error: null,
    }));

    try {
      // Update user message status to sent
      setState(prev => ({
        ...prev,
        messages: prev.messages.map(msg =>
          msg.id === userMessage.id ? { ...msg, status: 'sent' } : msg
        ),
      }));

      // Get bot response
      const botResponse = await simulateBotResponse(content);
      
      const botMessage: Message = {
        id: generateId(),
        content: botResponse,
        sender: 'bot',
        timestamp: new Date(),
        status: 'delivered',
      };

      setState(prev => ({
        ...prev,
        messages: [...prev.messages, botMessage],
        isLoading: false,
      }));
    } catch (error) {
      setState(prev => ({
        ...prev,
        messages: prev.messages.map(msg =>
          msg.id === userMessage.id ? { ...msg, status: 'failed' } : msg
        ),
        isLoading: false,
        error: 'Failed to send message. Please try again.',
      }));
    }
  }, []);

  const clearMessages = useCallback(() => {
    setState(prev => ({
      ...prev,
      messages: [],
      error: null,
    }));
  }, []);

  const retryMessage = useCallback((messageId: string) => {
    const message = state.messages.find(msg => msg.id === messageId);
    if (message && message.sender === 'user' && message.status === 'failed') {
      sendMessage(message.content);
    }
  }, [state.messages, sendMessage]);

  return {
    state,
    sendMessage,
    clearMessages,
    retryMessage,
  };
};