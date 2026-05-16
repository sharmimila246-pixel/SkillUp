import React, { useState } from 'react';
import { Send, ArrowLeft } from 'lucide-react';

const Chat = ({ partner, onBack }) => {
  const [messages, setMessages] = useState([
    { text: `Hi ${partner.name}, I saw you're great at photography!`, sender: 'me', time: '10:00 AM' },
    { text: "Hey! Yes, I'd love to share some tips.", sender: 'partner', time: '10:05 AM' }
  ]);
  const [inputText, setInputText] = useState('');

  const sendMessage = (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    setMessages([...messages, { text: inputText, sender: 'me', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) }]);
    setInputText('');
  };

  return (
    <div className="glass" style={{ height: '600px', display: 'flex', flexDirection: 'column', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
      <div style={{ background: 'var(--primary)', color: 'white', padding: '1rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
        <button onClick={onBack} style={{ background: 'none', color: 'white' }}><ArrowLeft size={20} /></button>
        <div style={{ width: '40px', height: '40px', background: 'white', borderRadius: '50%', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 'bold' }}>{partner.name.charAt(0)}</div>
        <div style={{ fontWeight: 600 }}>{partner.name}</div>
      </div>

      <div style={{ flex: 1, padding: '2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        {messages.map((msg, idx) => (
          <div key={idx} style={{ 
            alignSelf: msg.sender === 'me' ? 'flex-end' : 'flex-start',
            maxWidth: '70%',
            background: msg.sender === 'me' ? 'var(--primary)' : '#f0f0f0',
            color: msg.sender === 'me' ? 'white' : 'var(--text-main)',
            padding: '10px 15px',
            borderRadius: msg.sender === 'me' ? '18px 18px 0 18px' : '18px 18px 18px 0',
            boxShadow: '0 2px 4px rgba(0,0,0,0.05)'
          }}>
            <div style={{ fontSize: '0.95rem' }}>{msg.text}</div>
            <div style={{ fontSize: '0.7rem', opacity: 0.7, textAlign: 'right', marginTop: '4px' }}>{msg.time}</div>
          </div>
        ))}
      </div>

      <form onSubmit={sendMessage} style={{ padding: '1rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '10px' }}>
        <input 
          type="text" 
          placeholder="Type a message..." 
          value={inputText}
          onChange={(e) => setInputText(e.target.value)}
          style={{ flex: 1, padding: '0.8rem 1.2rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border)', outline: 'none' }} 
        />
        <button type="submit" style={{ background: 'var(--primary)', color: 'white', padding: '10px', borderRadius: '50%', display: 'flex' }}>
          <Send size={20} />
        </button>
      </form>
    </div>
  );
};

export default Chat;
