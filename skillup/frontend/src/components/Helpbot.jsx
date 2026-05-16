import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageCircle, X, Send, Bot } from 'lucide-react';

const Helpbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    { role: 'bot', text: 'Hi! I am the SkillUp Helpbot. How can I help you today?' }
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;

    const newMessages = [...messages, { role: 'user', text: input }];
    setMessages(newMessages);
    setInput('');

    // Simulated AI Response
    setTimeout(() => {
      let response = "I'm not sure about that. Would you like to contact our support team?";
      const lowerInput = input.toLowerCase();
      
      if (lowerInput.includes('hello') || lowerInput.includes('hi')) {
        response = "Hello! Looking for a skill partner?";
      } else if (lowerInput.includes('how to join')) {
        response = "To join a group, go to the 'Groups' tab and click the 'Join' button on any circle that interests you!";
      } else if (lowerInput.includes('profile')) {
        response = "You can update your skills and bio in your Profile page accessed from the Dashboard.";
      } else if (lowerInput.includes('contact')) {
        response = "You can reach us at support@skillup.campus or visit the About Us page.";
      }

      setMessages(prev => [...prev, { role: 'bot', text: response }]);
    }, 1000);
  };

  return (
    <>
      {/* Floating Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        style={{
          position: 'fixed',
          bottom: '2rem',
          right: '2rem',
          width: '60px',
          height: '60px',
          borderRadius: '50%',
          background: 'var(--navy)',
          color: 'white',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          boxShadow: '0 10px 25px -5px rgba(26, 32, 44, 0.4)',
          zIndex: 2000,
          border: 'none',
          cursor: 'pointer'
        }}
      >
        {isOpen ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            style={{
              position: 'fixed',
              bottom: '6.5rem',
              right: '2rem',
              width: '350px',
              height: '500px',
              background: 'white',
              borderRadius: 'var(--radius-lg)',
              boxShadow: 'var(--shadow-lg)',
              display: 'flex',
              flexDirection: 'column',
              zIndex: 2000,
              overflow: 'hidden',
              border: '1px solid var(--border)'
            }}
          >
            {/* Header */}
            <div style={{ padding: '1.5rem', background: 'var(--navy)', color: 'white', display: 'flex', alignItems: 'center', gap: '10px' }}>
              <Bot size={24} />
              <div>
                <div style={{ fontWeight: 700 }}>SkillUp Helpbot</div>
                <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>Online for you</div>
              </div>
            </div>

            {/* Messages */}
            <div style={{ flex: 1, padding: '1.5rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {messages.map((m, i) => (
                <div key={i} style={{ 
                  alignSelf: m.role === 'bot' ? 'flex-start' : 'flex-end',
                  background: m.role === 'bot' ? '#F1F5F9' : 'var(--primary)',
                  color: m.role === 'bot' ? 'var(--text-main)' : 'white',
                  padding: '10px 15px',
                  borderRadius: m.role === 'bot' ? '15px 15px 15px 0' : '15px 15px 0 15px',
                  fontSize: '0.9rem',
                  maxWidth: '85%'
                }}>
                  {m.text}
                </div>
              ))}
            </div>

            {/* Input */}
            <div style={{ padding: '1rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '10px' }}>
              <input 
                type="text" 
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyPress={e => e.key === 'Enter' && handleSend()}
                placeholder="Ask a question..."
                style={{ flex: 1, border: '1px solid var(--border)', borderRadius: 'var(--radius-full)', padding: '0.6rem 1rem', outline: 'none', fontSize: '0.9rem' }}
              />
              <button 
                onClick={handleSend}
                style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'var(--primary)', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', border: 'none' }}
              >
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Helpbot;
