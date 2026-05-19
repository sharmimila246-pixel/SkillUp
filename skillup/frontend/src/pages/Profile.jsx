import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';
import { User, Award, MessageSquare, ChevronLeft, BookOpen, GraduationCap, Calendar, Compass, Globe, Users, AlertTriangle, X } from 'lucide-react';

const Profile = () => {
  const { id } = useParams();
  const [learner, setLearner] = useState(null);
  const [dashboardData, setDashboardData] = useState(null);
  const [feedbacks, setFeedbacks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [requestSent, setRequestSent] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard'); // 'dashboard', 'details', 'connectors', 'public', 'feedback'
  const [feedbackInput, setFeedbackInput] = useState({ rating: 5, comment: '' });
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [reportForm, setReportForm] = useState({ reason: '', description: '' });
  const [reportSubmitting, setReportSubmitting] = useState(false);
  const { user: currentUser } = useAuth();
  const navigate = useNavigate();

  const isOwnProfile = currentUser && String(currentUser.id) === String(id);

  useEffect(() => {
    fetchLearner();
    fetchDashboardData();
    fetchFeedbacks();
  }, [id]);

  const fetchLearner = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`http://localhost:5000/api/users/${id}`, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      setLearner(res.data);
    } catch (err) {
      console.error('Error fetching learner:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchDashboardData = async () => {
    try {
      const res = await axios.get('http://localhost:5000/api/public-dashboard');
      setDashboardData(res.data);
    } catch (err) {
      console.error('Error fetching dashboard data:', err);
    }
  };

  const fetchFeedbacks = async () => {
    try {
      const res = await axios.get(`http://localhost:5000/api/feedback/${id}`);
      setFeedbacks(res.data);
    } catch (err) {
      console.error('Error fetching feedbacks:', err);
    }
  };

  const handlePostFeedback = async (e) => {
    e.preventDefault();
    if (!currentUser) return alert('Please login to leave feedback');
    try {
      const res = await axios.post('http://localhost:5000/api/feedback', {
        userId: id,
        fromUserId: currentUser.id,
        rating: feedbackInput.rating,
        comment: feedbackInput.comment
      });
      setFeedbacks([res.data, ...feedbacks]);
      setFeedbackInput({ rating: 5, comment: '' });
    } catch (err) {
      alert('Failed to post feedback');
    }
  };

  const sendRequest = async () => {
    try {
      await axios.post('http://localhost:5000/api/interact/send', {
        senderId: currentUser.id,
        receiverId: id,
        message: `I'm interested in collaborating on ${learner?.enrolledCourse || 'skills'}!`
      });
      setRequestSent(true);
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to send request');
    }
  };

  const handleReportSubmit = async (e) => {
    e.preventDefault();
    if (!currentUser) return alert('Please login to report');
    if (!reportForm.reason) return alert('Please select a reason');
    setReportSubmitting(true);
    try {
      const token = localStorage.getItem('token');
      await axios.post('http://localhost:5000/api/reports', {
        reportedId: id,
        reason: reportForm.reason,
        description: reportForm.description
      }, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      alert('Report submitted successfully. We will review it shortly.');
      setReportModalOpen(false);
      setReportForm({ reason: '', description: '' });
    } catch (err) {
      alert(err.response?.data?.message || 'Failed to submit report');
    } finally {
      setReportSubmitting(false);
    }
  };

  if (loading) return <div className="container" style={{ padding: '8rem', textAlign: 'center' }}>Loading student dashboard...</div>;
  if (!learner) return <div className="container" style={{ padding: '8rem', textAlign: 'center' }}>Student not found.</div>;

  const TabButton = ({ id, label, icon: Icon }) => (
    <button 
      onClick={() => setActiveTab(id)}
      style={{ 
        padding: '1rem 2rem', 
        border: 'none', 
        background: activeTab === id ? 'white' : 'transparent', 
        color: activeTab === id ? 'var(--primary)' : 'var(--text-muted)',
        fontWeight: 700,
        borderRadius: 'var(--radius-md) var(--radius-md) 0 0',
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        gap: '8px',
        transition: 'all 0.2s ease',
        boxShadow: activeTab === id ? '0 -4px 10px rgba(0,0,0,0.05)' : 'none'
      }}
    >
      <Icon size={18} />
      {label}
    </button>
  );

  return (
    <div className="container" style={{ padding: '4rem 0' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
        <button onClick={() => navigate(-2)} style={{ display: 'flex', alignItems: 'center', gap: '8px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--primary)', fontWeight: 700 }}>
          <ChevronLeft size={20} /> Back
        </button>
        <div style={{ display: 'flex', gap: '10px' }}>
          {learner?.role === 'accountant' && (
            <span style={{ background: '#E3F2FD', color: '#1976D2', padding: '6px 15px', borderRadius: 'var(--radius-full)', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
              <User size={16} /> Accountant Profile
            </span>
          )}
          <span style={{ background: 'var(--accent)', color: 'var(--primary)', padding: '6px 15px', borderRadius: 'var(--radius-full)', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px' }}>
            <GraduationCap size={16} /> {learner?.role === 'accountant' ? 'Admin View' : 'Student Dashboard'}
          </span>
          <button 
            onClick={() => {
              if (!currentUser) {
                alert('Please login to report this user');
                return;
              }
              if (isOwnProfile) {
                alert('You cannot report yourself');
                return;
              }
              setReportModalOpen(true);
            }} 
            style={{ background: '#FFF0F0', color: '#D32F2F', padding: '6px 15px', borderRadius: 'var(--radius-full)', fontWeight: 700, fontSize: '0.85rem', display: 'flex', alignItems: 'center', gap: '8px', border: '1px solid #FFCDD2', cursor: 'pointer' }}
          >
            <AlertTriangle size={16} /> Report
          </button>
        </div>
      </div>

      <div style={{ display: 'flex', gap: '3rem', alignItems: 'flex-start' }}>
        {/* Sidebar Info */}
        <div style={{ width: '300px', flexShrink: 0 }}>
          <div className="glass" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
            <div style={{ width: '100px', height: '100px', background: 'var(--bg-gradient)', borderRadius: '50%', border: '4px solid white', margin: '0 auto 1.5rem', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '2.5rem', color: 'white', fontWeight: 800, boxShadow: 'var(--shadow-md)' }}>
              {learner?.name?.charAt(0) || '?'}
            </div>
            <h2 style={{ fontSize: '1.5rem', color: 'var(--navy)', marginBottom: '0.5rem' }}>{learner?.name}</h2>
            {learner?.enrolledCourse && (
              <div style={{ background: 'var(--accent)', color: 'var(--primary)', padding: '4px 12px', borderRadius: 'var(--radius-full)', fontSize: '0.8rem', fontWeight: 700, display: 'inline-flex', alignItems: 'center', gap: '5px' }}>
                <BookOpen size={12} /> {learner.enrolledCourse}
              </div>
            )}
            <div style={{ marginTop: '2rem', textAlign: 'left', fontSize: '0.9rem', color: 'var(--text-muted)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.5rem' }}>
                <span>Connections</span>
                <span style={{ fontWeight: 700, color: 'var(--navy)' }}>{learner?.connections?.length || 0}</span>
              </div>
              <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                <span>Groups</span>
                <span style={{ fontWeight: 700, color: 'var(--navy)' }}>{learner?.groups?.length || 0}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Tabbed Content */}
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', borderBottom: '1px solid var(--border)', marginBottom: '0px' }}>
            <TabButton id="dashboard" label="Overview" icon={Compass} />
            <TabButton id="details" label="Details" icon={Award} />
            <TabButton id="connectors" label="Connectors" icon={MessageSquare} />
            <TabButton id="feedback" label="Feedback" icon={Award} />
            <TabButton id="public" label="Public Dashboard" icon={Globe} />
          </div>

          <div className="glass" style={{ padding: '3rem', borderRadius: '0 0 var(--radius-lg) var(--radius-lg)', borderTop: 'none', minHeight: '400px' }}>
            {activeTab === 'dashboard' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <h3 style={{ marginBottom: '1.5rem', color: 'var(--navy)', display: 'flex', alignItems: 'center', gap: '10px' }}><Compass size={24} /> Student Overview</h3>
                <p style={{ color: 'var(--text-main)', lineHeight: 1.8, fontSize: '1.1rem', marginBottom: '2rem' }}>
                  {learner?.bio || `${learner?.name || 'User'} is a dedicated student currently focused on exploring the depths of ${learner?.enrolledCourse || 'their field'}. They are an active member of the campus community and always looking for peer collaboration.`}
                </p>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem' }}>
                  <div style={{ background: 'rgba(255,255,255,0.5)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Member Since</div>
                    <div style={{ fontWeight: 700, color: 'var(--navy)' }}>{learner?.createdAt ? new Date(learner.createdAt).toLocaleDateString() : 'N/A'}</div>
                  </div>
                  <div style={{ background: 'rgba(255,255,255,0.5)', padding: '1.5rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border)' }}>
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem' }}>Current Track</div>
                    <div style={{ fontWeight: 700, color: 'var(--navy)' }}>{learner?.enrolledCourse || 'Undecided'}</div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'details' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <h3 style={{ marginBottom: '1.5rem', color: 'var(--navy)', display: 'flex', alignItems: 'center', gap: '10px' }}><Award size={24} /> Academic Details</h3>
                <div style={{ marginBottom: '2.5rem' }}>
                  <h4 style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem', textTransform: 'uppercase' }}>Expertise & Skills</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
                    {learner?.skills?.length > 0 ? learner.skills.map((skill, idx) => (
                      <div key={idx} style={{ background: 'var(--primary)', color: 'white', padding: '8px 20px', borderRadius: 'var(--radius-full)', fontWeight: 600 }}>
                        {skill}
                      </div>
                    )) : (
                      <div style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>No specific skills listed yet.</div>
                    )}
                  </div>
                </div>
                <div style={{ background: 'var(--accent)', padding: '2rem', borderRadius: 'var(--radius-md)' }}>
                  <h4 style={{ color: 'var(--primary)', marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '8px' }}><GraduationCap size={18} /> Course Progress</h4>
                  <p style={{ fontSize: '0.95rem', color: 'var(--navy)', lineHeight: 1.6 }}>
                    Currently enrolled in the <strong>{learner?.enrolledCourse || 'selected'}</strong> program. 
                    {learner?.name || 'User'} is looking to partner with students for project collaboration and knowledge sharing in this domain.
                  </p>
                </div>
              </motion.div>
            )}

            {activeTab === 'connectors' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <h3 style={{ marginBottom: '2rem', color: 'var(--navy)', display: 'flex', alignItems: 'center', gap: '10px' }}><Users size={24} /> Active Connectors</h3>
                
                {/* Connections List */}
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '1.5rem', marginBottom: '3rem' }}>
                  {learner?.connections?.length > 0 ? learner.connections.map((conn, idx) => (
                    <div key={idx} className="glass" style={{ padding: '1.5rem', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', gap: '15px', border: '1px solid var(--border)' }}>
                      <div style={{ width: '45px', height: '45px', background: 'var(--bg-gradient)', borderRadius: '50%', color: 'white', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 800 }}>
                        {conn.name?.charAt(0) || '?'}
                      </div>
                      <div>
                        <div style={{ fontWeight: 700, color: 'var(--navy)' }}>{conn.name}</div>
                        <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{conn.enrolledCourse || 'Peer Learner'}</div>
                      </div>
                    </div>
                  )) : (
                    <div style={{ gridColumn: '1 / -1', textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                      No active connectors yet.
                    </div>
                  )}
                </div>

                {/* Send Request Section (Only for others) */}
                {!isOwnProfile && (
                  <div style={{ textAlign: 'center', padding: '2rem', background: 'var(--accent)', borderRadius: 'var(--radius-md)' }}>
                    <h4 style={{ color: 'var(--primary)', marginBottom: '1rem' }}>Want to connect with {learner?.name}?</h4>
                    <button 
                      onClick={sendRequest}
                      disabled={requestSent}
                      style={{ 
                        background: requestSent ? '#4CAF50' : 'var(--primary)', 
                        color: 'white', 
                        padding: '0.8rem 2rem', 
                        borderRadius: 'var(--radius-sm)', 
                        fontWeight: 700, 
                        border: 'none', 
                        cursor: requestSent ? 'default' : 'pointer' 
                      }}
                    >
                      {requestSent ? 'Request Sent' : 'Send Connection Request'}
                    </button>
                  </div>
                )}
              </motion.div>
            )}

            {activeTab === 'public' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <h3 style={{ marginBottom: '1.5rem', color: 'var(--navy)', display: 'flex', alignItems: 'center', gap: '10px' }}><Globe size={24} /> Platform Activity</h3>
                {dashboardData ? (
                  <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '2rem' }}>
                    <div className="glass" style={{ padding: '2rem', textAlign: 'center', border: '1px solid var(--border)' }}>
                      <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.5rem' }}>{dashboardData.stats.totalUsers}</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Total Students</div>
                    </div>
                    <div className="glass" style={{ padding: '2rem', textAlign: 'center', border: '1px solid var(--border)' }}>
                      <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.5rem' }}>{dashboardData.stats.activeGroups}</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Active Groups</div>
                    </div>
                    <div className="glass" style={{ padding: '2rem', textAlign: 'center', border: '1px solid var(--border)' }}>
                      <div style={{ fontSize: '2.5rem', fontWeight: 800, color: 'var(--primary)', marginBottom: '0.5rem' }}>{dashboardData.stats.recentPosts}</div>
                      <div style={{ fontSize: '0.9rem', color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '1px' }}>Contributions</div>
                    </div>
                  </div>
                ) : (
                  <p>Loading dashboard statistics...</p>
                )}
                <div style={{ marginTop: '3rem', padding: '2rem', background: 'var(--accent)', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                   <p style={{ color: 'var(--primary)', fontWeight: 600 }}>This is a real-time snapshot of our growing community activity.</p>
                </div>
              </motion.div>
            )}

            {activeTab === 'feedback' && (
              <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}>
                <h3 style={{ marginBottom: '2rem', color: 'var(--navy)', display: 'flex', alignItems: 'center', gap: '10px' }}><Award size={24} /> Student Testimonials</h3>
                
                {/* Feedback Form */}
                {currentUser && !isOwnProfile && (
                  <div className="glass" style={{ padding: '2rem', borderRadius: 'var(--radius-md)', marginBottom: '3rem', background: 'var(--surface-muted)' }}>
                    <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Leave a Feedback</h4>
                    <form onSubmit={handlePostFeedback}>
                      <div style={{ marginBottom: '1rem' }}>
                        <label style={{ display: 'block', marginBottom: '0.5rem', fontSize: '0.9rem' }}>Rating</label>
                        <select 
                          value={feedbackInput.rating}
                          onChange={(e) => setFeedbackInput({...feedbackInput, rating: parseInt(e.target.value)})}
                          style={{ padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', outline: 'none' }}
                        >
                          {[5,4,3,2,1].map(num => <option key={num} value={num}>{num} Stars</option>)}
                        </select>
                      </div>
                      <div style={{ marginBottom: '1.5rem' }}>
                        <textarea 
                          value={feedbackInput.comment}
                          onChange={(e) => setFeedbackInput({...feedbackInput, comment: e.target.value})}
                          placeholder="What was it like working with this student?"
                          required
                          style={{ width: '100%', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', minHeight: '100px', outline: 'none' }}
                        />
                      </div>
                      <button type="submit" style={{ background: 'var(--primary)', color: 'white', padding: '0.8rem 2rem', borderRadius: 'var(--radius-sm)', fontWeight: 700, border: 'none', cursor: 'pointer' }}>
                        Submit Feedback
                      </button>
                    </form>
                  </div>
                )}

                {/* Feedback List */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                  {feedbacks.length > 0 ? feedbacks.map((fb, idx) => (
                    <div key={idx} style={{ padding: '2rem', borderBottom: '1px solid var(--border)', background: 'rgba(255,255,255,0.3)', borderRadius: 'var(--radius-md)' }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '1rem', alignItems: 'center' }}>
                        <div style={{ fontWeight: 700, color: 'var(--primary)' }}>{fb.FromUser?.name || 'Anonymous Student'}</div>
                        <div style={{ display: 'flex', gap: '2px', color: '#FFD700' }}>
                          {[...Array(fb.rating)].map((_, i) => <span key={i}>★</span>)}
                        </div>
                      </div>
                      <p style={{ color: 'var(--text-main)', fontStyle: 'italic', lineHeight: 1.6 }}>"{fb.comment}"</p>
                      <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '1rem' }}>
                        {new Date(fb.createdAt).toLocaleDateString()}
                      </div>
                    </div>
                  )) : (
                    <div style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                      No feedback has been left for this student yet. Be the first!
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </div>
        </div>
      </div>

      {/* Report Modal */}
      {reportModalOpen && (
        <div style={{ position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, background: 'rgba(0,0,0,0.5)', display: 'flex', alignItems: 'center', justifyContent: 'center', zIndex: 1000 }}>
          <div className="glass" style={{ background: 'white', padding: '2rem', borderRadius: 'var(--radius-lg)', width: '90%', maxWidth: '400px', position: 'relative' }}>
            <button onClick={() => setReportModalOpen(false)} style={{ position: 'absolute', top: '15px', right: '15px', background: 'none', border: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}>
              <X size={20} />
            </button>
            <h3 style={{ color: '#D32F2F', display: 'flex', alignItems: 'center', gap: '10px', marginBottom: '1.5rem' }}>
              <AlertTriangle size={24} /> Report User
            </h3>
            <form onSubmit={handleReportSubmit}>
              <div style={{ marginBottom: '1rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Reason for reporting</label>
                <select 
                  value={reportForm.reason}
                  onChange={(e) => setReportForm({...reportForm, reason: e.target.value})}
                  required
                  style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', outline: 'none' }}
                >
                  <option value="">Select a reason...</option>
                  <option value="Inappropriate Content">Inappropriate Content</option>
                  <option value="Harassment or Bullying">Harassment or Bullying</option>
                  <option value="Spam or Scam">Spam or Scam</option>
                  <option value="Fake Profile">Fake Profile</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div style={{ marginBottom: '1.5rem' }}>
                <label style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 600 }}>Additional Details (Optional)</label>
                <textarea 
                  value={reportForm.description}
                  onChange={(e) => setReportForm({...reportForm, description: e.target.value})}
                  placeholder="Provide more details about the issue..."
                  style={{ width: '100%', padding: '0.8rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border)', minHeight: '80px', outline: 'none' }}
                />
              </div>
              <button 
                type="submit" 
                disabled={reportSubmitting}
                style={{ width: '100%', background: '#D32F2F', color: 'white', padding: '0.8rem', borderRadius: 'var(--radius-sm)', fontWeight: 700, border: 'none', cursor: reportSubmitting ? 'default' : 'pointer', opacity: reportSubmitting ? 0.7 : 1 }}
              >
                {reportSubmitting ? 'Submitting...' : 'Submit Report'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Profile;
