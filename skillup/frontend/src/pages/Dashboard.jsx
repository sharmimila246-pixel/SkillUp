import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  User, 
  Mail, 
  Award, 
  Clock, 
  CheckCircle, 
  XCircle, 
  MessageCircle,
  Users as GroupsIcon
} from 'lucide-react';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [userData, setUserData] = useState(null);
  const [requests, setRequests] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [editData, setEditData] = useState({ bio: '', skills: '' });
  const navigate = useNavigate();

  useEffect(() => {
    if (user) {
      fetchUserData();
      fetchRequests();
    }
  }, [user]);

  const fetchUserData = async () => {
    try {
      const endpoint = user.role === 'accountant' 
        ? 'http://localhost:5000/api/accountant/profile' 
        : `http://localhost:5000/api/users/${user.id}`;
      
      const token = localStorage.getItem('token');
      const res = await axios.get(endpoint, {
        headers: { Authorization: `Bearer ${token}` }
      });
      setUserData(res.data);
      setEditData({ 
        bio: res.data.bio || '', 
        skills: res.data.skills?.join(', ') || '' 
      });
    } catch (err) {
      console.error('Error fetching user data:', err);
    }
  };

  const fetchRequests = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/interact/${user.id}`);
      setRequests(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching requests:', err);
      setLoading(false);
    }
  };

  const handleRespond = async (requestId, status) => {
    try {
      await axios.put('http://localhost:5000/api/interact/respond', { requestId, status });
      setRequests(requests.filter(r => r._id !== requestId));
      fetchUserData(); // Refresh connections
    } catch (err) {
      alert('Failed to respond to request');
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    try {
      const skillsArray = editData.skills.split(',').map(s => s.trim()).filter(s => s !== '');
      await axios.put('http://localhost:5000/api/users/profile', {
        userId: user.id,
        bio: editData.bio,
        skills: skillsArray
      });
      setIsEditModalOpen(false);
      fetchUserData();
    } catch (err) {
      alert('Failed to update profile');
    }
  };

  if (!user) {
    return (
      <div className="container" style={{ padding: '8rem', textAlign: 'center' }}>
        <h2>Session expired or not logged in.</h2>
        <button onClick={() => navigate('/login')} style={{ background: 'var(--primary)', color: 'white', padding: '1rem 2rem', marginTop: '1rem', borderRadius: 'var(--radius-sm)' }}>Go to Login</button>
      </div>
    );
  }

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '3rem' }}>
        <div>
          <h1 style={{ fontSize: '2.5rem', color: 'var(--primary-dark)' }}>Hi, {user?.name || 'there'}!</h1>
          <p style={{ color: 'var(--text-muted)' }}>Manage your skill exchanges and active collaborations.</p>
        </div>
        <button onClick={handleLogout} style={{ background: '#f44336', color: 'white', padding: '0.6rem 1.5rem', borderRadius: 'var(--radius-sm)', fontWeight: 600 }}>
          Logout
        </button>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'minmax(300px, 1fr) 2fr', gap: '2rem' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Enhanced Profile Card */}
          <div className="glass" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '2rem' }}>
              <div style={{ width: '60px', height: '60px', background: 'var(--bg-gradient)', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem', fontWeight: 800 }}>
                {user?.name?.charAt(0) || '?'}
              </div>
              <div>
                <h3 style={{ margin: 0, color: 'var(--navy)' }}>{user?.name || 'User'}</h3>
                <p style={{ margin: 0, fontSize: '0.85rem', color: 'var(--text-muted)' }}>{user?.email || ''}</p>
              </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--navy)', marginBottom: '0.8rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <Award size={16} /> Enrolled Course
              </h4>
              <div style={{ background: 'var(--accent)', color: 'var(--primary)', padding: '8px 15px', borderRadius: 'var(--radius-sm)', fontWeight: 700, fontSize: '0.9rem' }}>
                {userData?.enrolledCourse || 'Not Enrolled'}
              </div>
            </div>

            <div style={{ marginBottom: '2rem' }}>
              <h4 style={{ fontSize: '0.9rem', color: 'var(--navy)', marginBottom: '0.8rem' }}>Your Skills</h4>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '8px' }}>
                {userData?.skills?.map((skill, idx) => (
                  <span key={idx} style={{ background: 'rgba(0, 168, 150, 0.1)', color: 'var(--primary)', padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '0.75rem', fontWeight: 600 }}>
                    {skill}
                  </span>
                ))}
                {(!userData?.skills || userData.skills.length === 0) && <span style={{ color: 'var(--text-muted)', fontSize: '0.85rem' }}>No skills listed yet</span>}
              </div>
            </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1.5rem', display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <button 
                  onClick={() => setIsEditModalOpen(true)}
                  style={{ 
                    width: '100%', 
                    background: 'var(--primary)', 
                    color: 'white', 
                    padding: '0.8rem', 
                    borderRadius: 'var(--radius-md)', 
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  Edit Profile
                </button>
                <button 
                  onClick={() => navigate('/profile/' + user.id)} 
                  style={{ 
                    width: '100%', 
                    background: 'var(--navy)', 
                    color: 'white', 
                    padding: '0.8rem', 
                    borderRadius: 'var(--radius-md)', 
                    fontWeight: 700,
                    border: 'none',
                    cursor: 'pointer'
                  }}
                >
                  View Public Profile
                </button>
              </div>
          </div>

          <div className="glass" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)', background: 'var(--bg-gradient)', color: 'white' }}>
            <h3 style={{ marginBottom: '1rem' }}>Ready to Learn?</h3>
            <p style={{ fontSize: '0.9rem', opacity: 0.9, marginBottom: '2rem' }}>Explore other students and start growing your skill set together through peer collaboration.</p>
            <button onClick={() => navigate('/discover')} style={{ width: '100%', background: 'white', color: 'var(--primary)', padding: '1rem', borderRadius: 'var(--radius-md)', fontWeight: 700, border: 'none', cursor: 'pointer' }}>
              Find Learning Partners
            </button>
          </div>
        </div>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {/* Incoming Requests Section */}
          <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}><Clock size={20} /> Interaction Requests</h3>
            {loading ? (
              <p>Loading requests...</p>
            ) : requests.length > 0 ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {requests.map(req => (
                  <div key={req._id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '1rem', background: 'var(--surface-muted)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                    <div>
                      <div style={{ fontWeight: 700 }}>{req.sender?.name || 'Unknown'}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>Skills: {req.sender?.skills?.join(', ') || 'None'}</div>
                      <div style={{ fontSize: '0.85rem', marginTop: '5px', fontStyle: 'italic' }}>"{req.message}"</div>
                    </div>
                    <div style={{ display: 'flex', gap: '10px' }}>
                      <button onClick={() => handleRespond(req._id, 'accepted')} style={{ background: '#4CAF50', color: 'white', padding: '8px', borderRadius: '50%', display: 'flex' }} title="Accept"><CheckCircle size={20} /></button>
                      <button onClick={() => handleRespond(req._id, 'rejected')} style={{ background: '#F44336', color: 'white', padding: '8px', borderRadius: '50%', display: 'flex' }} title="Reject"><XCircle size={20} /></button>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)' }}>No pending requests.</p>
            )}
          </div>

          {/* Active Connections Section */}
          <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-lg)' }}>
            <h3 style={{ marginBottom: '1.5rem', display: 'flex', alignItems: 'center', gap: '10px' }}><MessageCircle size={20} /> Active Chats</h3>
            {!userData ? (
              <p>Loading chats...</p>
            ) : (userData.connections?.length > 0 || userData.groups?.length > 0) ? (
              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Groups */}
                {userData.groups?.map(group => (
                  <div 
                    key={group._id} 
                    onClick={() => navigate(`/chat/${group._id}?type=group&name=${encodeURIComponent(group.name)}`)}
                    style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '15px', padding: '1rem', background: 'var(--surface-muted)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', transition: 'transform 0.2s' }}
                  >
                    <div style={{ width: '45px', height: '45px', background: 'var(--bg-gradient)', borderRadius: '12px', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                      <GroupsIcon size={24} />
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700 }}>{group.name}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{group.members?.length || 0} members</div>
                    </div>
                    <MessageCircle size={18} color="var(--primary)" />
                  </div>
                ))}
                
                {/* Direct Connections */}
                {userData.connections?.map(conn => (
                  <div 
                    key={conn._id} 
                    onClick={() => navigate(`/chat/${conn._id}?name=${encodeURIComponent(conn.name)}`)}
                    style={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '15px', padding: '1rem', background: 'var(--surface-muted)', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)', transition: 'transform 0.2s' }}
                  >
                    <div style={{ width: '45px', height: '45px', background: 'var(--primary-light)', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                      {conn.name?.charAt(0) || '?'}
                    </div>
                    <div style={{ flex: 1 }}>
                      <div style={{ fontWeight: 700 }}>{conn.name || 'User'}</div>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{conn.skills?.[0] || 'Peer Learner'}</div>
                    </div>
                    <MessageCircle size={18} color="var(--primary)" />
                  </div>
                ))}
              </div>
            ) : (
              <p style={{ color: 'var(--text-muted)' }}>Connect with peers or join groups to start chatting!</p>
            )}
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {isEditModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, width: '100%', height: '100%', background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 2000 }}>
          <div className="glass" style={{ padding: '3rem', borderRadius: 'var(--radius-lg)', width: '100%', maxWidth: '500px' }}>
            <h2 style={{ marginBottom: '2rem', color: 'var(--navy)' }}>Edit Your Profile</h2>
            <form onSubmit={handleUpdateProfile}>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Professional Bio</label>
                <textarea 
                  value={editData.bio}
                  onChange={(e) => setEditData({...editData, bio: e.target.value})}
                  placeholder="Tell us about your learning journey..."
                  style={{ width: '100%', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', minHeight: '120px', outline: 'none' }}
                />
              </div>
              <div style={{ marginBottom: '2rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Skills (comma separated)</label>
                <input 
                  type="text"
                  value={editData.skills}
                  onChange={(e) => setEditData({...editData, skills: e.target.value})}
                  placeholder="React, Node.js, Python..."
                  style={{ width: '100%', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', outline: 'none' }}
                />
              </div>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <button type="submit" style={{ flex: 1, background: 'var(--primary)', color: 'white', padding: '1rem', borderRadius: 'var(--radius-sm)', fontWeight: 700, border: 'none', cursor: 'pointer' }}>
                  Save Changes
                </button>
                <button type="button" onClick={() => setIsEditModalOpen(false)} style={{ flex: 1, background: '#eee', color: 'var(--text-main)', padding: '1rem', borderRadius: 'var(--radius-sm)', fontWeight: 700, border: 'none', cursor: 'pointer' }}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Dashboard;
