import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, UserPlus, Check } from 'lucide-react';

const Discover = () => {
  const [users, setUsers] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [loading, setLoading] = useState(true);
  const [requestSent, setRequestSent] = useState({}); // Tracking sentient requests by ID
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      const [usersRes, sentRequestsRes] = await Promise.all([
        axios.get('http://localhost:5000/api/users'),
        axios.get(`http://localhost:5000/api/interact/sent/${currentUser.id}`)
      ]);
      
      // Filter out current user
      setUsers(usersRes.data.filter(u => u._id !== currentUser?.id));
      
      // Map sent requests to state
      const sentMap = {};
      sentRequestsRes.data.forEach(req => {
        sentMap[req.receiverId] = true;
      });
      setRequestSent(sentMap);
      
      setLoading(false);
    } catch (err) {
      console.error('Error fetching data:', err);
      setLoading(false);
    }
  };

  const handleSearch = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/users/search?skill=${searchTerm}`);
      setUsers(res.data.filter(u => u._id !== currentUser?.id));
      setLoading(false);
    } catch (err) {
      console.error('Error searching:', err);
      setLoading(false);
    }
  };

  const sendRequest = async (receiverId) => {
    try {
      await axios.post('http://localhost:5000/api/interact/send', {
        senderId: currentUser.id,
        receiverId,
        message: `Hi! I'd like to learn from your skills.`
      });
      setRequestSent({ ...requestSent, [receiverId]: true });
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to send request');
    }
  };

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
        <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Find Your <span style={{ color: 'var(--primary)' }}>Learning Partner</span></h1>
        <p style={{ color: 'var(--text-muted)' }}>Search for students with the skills you want to learn or exchange.</p>
      </div>

      <div style={{ maxWidth: '600px', margin: '0 auto 4rem', position: 'relative' }}>
        <form onSubmit={handleSearch}>
          <input
            type="text"
            placeholder="Search by skill (e.g. React, Python, Design)..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            style={{
              width: '100%',
              padding: '1.2rem 3rem',
              borderRadius: 'var(--radius-full)',
              border: '1px solid var(--border)',
              fontSize: '1.1rem',
              outline: 'none',
              boxShadow: 'var(--shadow)'
            }}
          />
          <Search style={{ position: 'absolute', left: '20px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} size={20} />
          <button type="submit" style={{
            position: 'absolute',
            right: '10px',
            top: '50%',
            transform: 'translateY(-50%)',
            background: 'var(--primary)',
            color: 'white',
            padding: '0.6rem 1.5rem',
            borderRadius: 'var(--radius-full)',
            fontWeight: 600
          }}>Search</button>
        </form>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center' }}>Loading learners...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))', gap: '2rem' }}>
          {users.map(u => (
            <div key={u._id} className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', textAlign: 'center', transition: 'transform 0.3s' }}>
              <div
                onClick={() => navigate(`/profile/${u._id}`)}
                style={{ cursor: 'pointer', width: '80px', height: '80px', background: 'var(--primary-light)', borderRadius: '50%', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white', fontSize: '1.5rem', fontWeight: 700 }}
              >
                {u?.name?.charAt(0) || '?'}
              </div>
              <h3
                onClick={() => navigate(`/profile/${u._id}`)}
                style={{ cursor: 'pointer', marginBottom: '0.5rem' }}
              >
                {u?.name}
              </h3>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem', minHeight: '3rem' }}>
                {u.bio || 'Campus learner ready to exchange knowledge.'}
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px', justifyContent: 'center', marginBottom: '2rem' }}>
                {u.skills.map((skill, idx) => (
                  <span key={idx} style={{ background: '#E0F2F1', color: 'var(--primary)', padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: 600 }}>
                    {skill}
                  </span>
                ))}
              </div>

              <button
                onClick={() => sendRequest(u._id)}
                disabled={requestSent[u._id]}
                style={{
                  width: '100%',
                  background: requestSent[u._id] ? '#4CAF50' : 'var(--primary)',
                  color: 'white',
                  padding: '0.8rem',
                  borderRadius: 'var(--radius-md)',
                  fontWeight: 600,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '8px'
                }}
              >
                {requestSent[u._id] ? <><Check size={18} /> Requested</> : <><UserPlus size={18} /> Request to Interact</>}
              </button>
            </div>
          ))}
          {users.length === 0 && <div style={{ textAlign: 'center', gridColumn: '1/-1', color: 'var(--text-muted)' }}>No students found with those skills yet.</div>}
        </div>
      )}
    </div>
  );
};

export default Discover;
