import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Users, Plus, Shield, X } from 'lucide-react';

const Groups = () => {
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [newGroup, setNewGroup] = useState({ name: '', description: '', skills: '' });
  const { user } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    fetchGroups();
  }, []);

  const fetchGroups = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/groups');
      setGroups(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching groups:', err);
      setLoading(false);
    }
  };

  const handleJoin = async (groupId) => {
    try {
      await axios.post(`http://localhost:5000/api/groups/join/${groupId}`, { userId: user.id });
      fetchGroups(); // Refresh list
    } catch (err) {
      alert('Failed to join group');
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      await axios.post('http://localhost:5000/api/groups/create', {
        ...newGroup,
        adminId: user.id,
        skills: newGroup.skills.split(',').map(s => s.trim())
      });
      setShowModal(false);
      setNewGroup({ name: '', description: '', skills: '' });
      fetchGroups();
    } catch (err) {
      alert('Failed to create group');
    }
  };

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4rem' }}>
        <div>
          <h1 style={{ fontSize: '3rem', marginBottom: '1rem' }}>Student <span style={{ color: 'var(--primary)' }}>Groups</span></h1>
          <p style={{ color: 'var(--text-muted)' }}>Join or create learning circles to grow together in a community.</p>
        </div>
        <button 
          onClick={() => setShowModal(true)}
          style={{ 
            background: 'var(--primary)', 
            color: 'white', 
            padding: '1rem 2rem', 
            borderRadius: 'var(--radius-sm)', 
            fontWeight: 700,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            cursor: 'pointer'
          }}
        >
          <Plus size={20} /> Create Group
        </button>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center' }}>Loading groups...</div>
      ) : (
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(350px, 1fr))', gap: '2rem' }}>
          {groups.map((group) => {
            const isMember = group.members.some(m => m._id === user?.id);
            return (
              <div key={group._id} className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', marginBottom: '1.5rem' }}>
                  <div style={{ padding: '12px', background: 'var(--bg-gradient)', borderRadius: '12px' }}>
                    <Users size={24} color="var(--primary)" />
                  </div>
                  <div style={{ background: '#E0F2F1', color: 'var(--primary)', padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: 700 }}>
                    {group.members.length} Members
                  </div>
                </div>
                <h3 style={{ marginBottom: '0.5rem' }}>{group.name}</h3>
                <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1.5rem' }}>{group.description}</p>
                <div style={{ display: 'flex', alignItems: 'center', gap: '8px', fontSize: '0.85rem', color: 'var(--text-main)', marginBottom: '2rem' }}>
                  <Shield size={16} /> <span>Admin: <strong>{group.admin?.name || 'Unknown'}</strong></span>
                </div>
                <button 
                  onClick={() => isMember ? navigate(`/chat/${group._id}?type=group&name=${encodeURIComponent(group.name)}`) : handleJoin(group._id)}
                  style={{ 
                    width: '100%', 
                    background: isMember ? 'var(--primary-dark)' : 'white', 
                    border: `1px solid var(--primary)`, 
                    color: isMember ? 'white' : 'var(--primary)', 
                    padding: '0.8rem', 
                    borderRadius: 'var(--radius-md)', 
                    fontWeight: 700,
                    cursor: 'pointer'
                  }}
                >
                  {isMember ? 'Open Group Chat' : 'Join Circle'}
                </button>
              </div>
            );
          })}
        </div>
      )}

      {/* Create Group Modal */}
      {showModal && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass" style={{ width: '90%', maxWidth: '500px', padding: '2rem', borderRadius: 'var(--radius-lg)', position: 'relative' }}>
            <button onClick={() => setShowModal(false)} style={{ position: 'absolute', right: '1rem', top: '1rem', background: 'none', border: 'none', cursor: 'pointer' }}>
              <X size={20} />
            </button>
            <h2 style={{ marginBottom: '2rem' }}>Create New <span style={{ color: 'var(--primary)' }}>Group</span></h2>
            <form onSubmit={handleCreate}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Group Name</label>
                <input 
                  type="text" 
                  value={newGroup.name}
                  onChange={(e) => setNewGroup({...newGroup, name: e.target.value})}
                  required 
                  style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}
                />
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Description</label>
                <textarea 
                  value={newGroup.description}
                  onChange={(e) => setNewGroup({...newGroup, description: e.target.value})}
                  required 
                  style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', minHeight: '100px' }}
                />
              </div>
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Skills Focus (comma separated)</label>
                <input 
                  type="text" 
                  placeholder="React, CSS, Node.js"
                  value={newGroup.skills}
                  onChange={(e) => setNewGroup({...newGroup, skills: e.target.value})}
                  style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)' }}
                />
              </div>
              <button type="submit" style={{ width: '100%', background: 'var(--primary)', color: 'white', padding: '1rem', borderRadius: 'var(--radius-md)', fontWeight: 700, border: 'none', cursor: 'pointer' }}>
                Create Group
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Groups;
