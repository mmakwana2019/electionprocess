import React, { useState, useRef, useEffect } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';
import { useAuth } from '../hooks/useAuth';
import { useLanguage } from '../contexts/LanguageContext';
import styles from './CivicAssistant.module.css';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
}

const CivicAssistant: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: "Hello! I'm CivicHub, your AI election assistant. How can I help you understand the voting process today?"
    }
  ]);
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const { user } = useAuth();
  const { language, t } = useLanguage();

  useEffect(() => {
    // Update welcome message when language changes
    setMessages(prev => {
      const first = prev[0];
      if (first && first.id === 'welcome') {
        return [{
          ...first,
          content: t('assistant_welcome')
        }, ...prev.slice(1)];
      }
      return prev;
    });
  }, [language]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isLoading) return;

    const userMessage: Message = {
      id: Date.now().toString(),
      role: 'user',
      content: input.trim()
    };

    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsLoading(true);

    try {
      // If user is not logged in, mock response or ask to login
      if (!user) {
        setTimeout(() => {
          setMessages(prev => [...prev, {
            id: Date.now().toString(),
            role: 'assistant',
            content: "Please sign in to access personalized civic assistance and save your queries."
          }]);
          setIsLoading(false);
        }, 1000);
        return;
      }

      // Fetch the Firebase ID token
      const token = await user.getIdToken();
      
      const apiUrl = import.meta.env.VITE_API_URL || 'http://localhost:8000';
      const response = await fetch(`${apiUrl}/api/v1/assistant/chat`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({ 
          message: userMessage.content,
          language: language
        })
      });

      if (!response.ok) throw new Error('Failed to fetch response');
      
      const data = await response.json();
      
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: data.answer
      }]);
    } catch (error) {
      console.error(error);
      setMessages(prev => [...prev, {
        id: Date.now().toString(),
        role: 'assistant',
        content: "I'm sorry, I'm having trouble connecting right now. Please try again later."
      }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className={styles.chatWidget}>
      {isOpen && (
        <div className={styles.chatWindow} role="dialog" aria-label="Civic Assistant Chat">
          <div className={styles.chatHeader}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <MessageSquare size={18} aria-hidden="true" />
              <span>Civic Assistant</span>
            </div>
            <button 
              onClick={() => setIsOpen(false)} 
              className={styles.closeButton}
              aria-label="Close Assistant"
            >
              <X size={20} />
            </button>
          </div>
          
          <div className={styles.messagesContainer} role="log" aria-live="polite">
            {messages.map((msg) => (
              <div 
                key={msg.id} 
                className={`${styles.message} ${msg.role === 'user' ? styles.userMessage : styles.botMessage}`}
              >
                {msg.content}
              </div>
            ))}
            {isLoading && (
              <div className={`${styles.message} ${styles.botMessage}`} aria-label="Assistant is typing">
                <div className={styles.loadingDots}>
                  <div className={styles.dot}></div>
                  <div className={styles.dot}></div>
                  <div className={styles.dot}></div>
                </div>
              </div>
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSubmit} className={styles.inputForm}>
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={t('assistant_placeholder')}
              className={styles.inputField}
              disabled={isLoading}
              aria-label="Ask a question"
            />
            <button 
              type="submit" 
              disabled={!input.trim() || isLoading} 
              className={styles.sendButton}
              aria-label="Send message"
            >
              <Send size={18} />
            </button>
          </form>
        </div>
      )}

      {!isOpen && (
        <button 
          onClick={() => setIsOpen(true)} 
          className={styles.chatButton}
          aria-label="Open Civic Assistant"
          aria-expanded="false"
        >
          <MessageSquare size={24} />
        </button>
      )}
    </div>
  );
};

export default CivicAssistant;
