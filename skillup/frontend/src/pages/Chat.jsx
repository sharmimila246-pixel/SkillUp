import React, { useState, useEffect, useRef } from 'react';
import { useParams, useLocation } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { Send, User, Users as GroupsIcon, Loader } from 'lucide-react';

const Chat = () => {
  const { id } = useParams(); // Can be userId or groupId
  const location = useLocation();
  const isGroup = new URLSearchParams(location.search).get('type') === 'group';
  const name = new URLSearchParams(location.search).get('name') || 'Chat';
  
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    fetchMessages();
    const interval = setInterval(fetchMessages, 3000); // Poll every 3 seconds for simplicity
    return () => clearInterval(interval);
  }, [id]);

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const fetchMessages = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/chat/${id}`, {
        params: { senderId: user.id, isGroup }
      });
      setMessages(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching messages:', err);
    }
  };

  const handleSend = async (e) => {
    e.preventDefault();
    if (!newMessage.trim()) return;

    try {
      await axios.post('http://localhost:5000/api/chat/send', {
        senderId: user.id,
        receiverId: isGroup ? null : id,
        groupId: isGroup ? id : null,
        content: newMessage
      });
      setNewMessage('');
      fetchMessages();
    } catch (err) {
      console.error('Error sending message:', err);
    }
  };

  return (
    <div className="container" style={{ padding: '2rem 0', height: 'calc(100vh - 100px)', display: 'flex', flexDirection: 'column' }}>
      <div className="glass" style={{ flex: 1, display: 'flex', flexDirection: 'column', borderRadius: 'var(--radius-lg)', overflow: 'hidden' }}>
        {/* Chat Header */}
        <div style={{ padding: '1.5rem', background: 'var(--bg-gradient)', borderBottom: '1px solid var(--border)', display: 'flex', alignItems: 'center', gap: '1rem' }}>
          <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}>
            {isGroup ? <GroupsIcon size={20} /> : <User size={20} />}
          </div>
          <div>
            <h3 style={{ margin: 0 }}>{name}</h3>
            <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.8)' }}>{isGroup ? 'Group Chat' : 'Direct Message'}</span>
          </div>
        </div>

        {/* Messages Area */}
        <div style={{ flex: 1, padding: '2rem', overflowY: 'auto', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {loading ? (
            <div style={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100%' }}>
              <Loader className="animate-spin" />
            </div>
          ) : messages.length === 0 ? (
            <div style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>No messages yet. Start the conversation!</div>
          ) : (
            messages.map((msg, idx) => {
              const isMine = msg.sender._id === user.id;
              return (
                <div key={idx} style={{ 
                  alignSelf: isMine ? 'flex-end' : 'flex-start',
                  maxWidth: '70%',
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: isMine ? 'flex-end' : 'flex-start'
                }}>
                   {!isMine && isGroup && <span style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginBottom: '4px', marginLeft: '4px' }}>{msg.sender.name}</span>}
                  <div style={{ 
                    padding: '0.8rem 1.2rem', 
                    borderRadius: isMine ? '1.2rem 1.2rem 0 1.2rem' : '1.2rem 1.2rem 1.2rem 0',
                    background: isMine ? 'var(--primary)' : 'white',
                    color: isMine ? 'white' : 'var(--text-main)',
                    boxShadow: '0 2px 5px rgba(0,0,0,0.05)',
                    border: isMine ? 'none' : '1px solid var(--border)'
                  }}>
                    {msg.content}
                  </div>
                  <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', marginTop: '4px' }}>
                    {new Date(msg.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
              );
            })
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <form onSubmit={handleSend} style={{ padding: '1.5rem', borderTop: '1px solid var(--border)', display: 'flex', gap: '1rem' }}>
          <input 
            type="text" 
            placeholder="Type your message..."
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            style={{ flex: 1, padding: '0.8rem 1.5rem', borderRadius: 'var(--radius-full)', border: '1px solid var(--border)', outline: 'none' }}
          />
          <button type="submit" style={{ 
            background: 'var(--primary)', 
            color: 'white', 
            width: '45px', 
            height: '45px', 
            borderRadius: '50%', 
            display: 'flex', 
            alignItems: 'center', 
            justifyContent: 'center',
            border: 'none',
            cursor: 'pointer',
            transition: 'transform 0.2s'
          }}>
            <Send size={20} />
          </button>
        </form>
      </div>
    </div>
  );
};

export default Chat;
