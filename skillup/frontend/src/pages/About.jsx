import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Info, Mail, MapPin, Globe, Star, MessageCircle } from 'lucide-react';
import axios from 'axios';

const About = () => {
  const [showDetails, setShowDetails] = useState(false);
  const [feedbacks, setFeedbacks] = useState([]);

  useEffect(() => {
    const fetchFeedback = async () => {
      try {
        const res = await axios.get('http://localhost:5000/api/feedback');
        setFeedbacks(res.data);
      } catch (err) {
        console.error('Error fetching feedback:', err);
      }
    };
    fetchFeedback();
  }, []);

  return (
    <div style={{ padding: '6rem 0' }}>
      <div className="container">
        {/* Mission Section */}
        <section style={{ textAlign: 'center', marginBottom: '8rem' }}>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            style={{ fontSize: '3.5rem', color: 'var(--navy)', marginBottom: '1.5rem' }}
          >
            Empowering Students through <span style={{ color: 'var(--primary)' }}>Skill Exchange</span>
          </motion.h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '800px', margin: '0 auto', lineHeight: 1.6 }}>
            SkillUp is a community-driven platform designed to break down barriers in learning. We believe every student has something valuable to teach and something exciting to learn.
          </p>
          
          <button 
            onClick={() => setShowDetails(true)}
            style={{ 
              marginTop: '3rem',
              background: 'var(--navy)', 
              color: 'white', 
              padding: '1rem 2.5rem', 
              borderRadius: 'var(--radius-full)', 
              fontWeight: 700,
              fontSize: '1rem' 
            }}
          >
            View Platform Details
          </button>
        </section>

        {/* Details Modal */}
        <AnimatePresence>
          {showDetails && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1100, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
              onClick={() => setShowDetails(false)}
            >
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                style={{ background: 'white', padding: '3rem', borderRadius: 'var(--radius-lg)', maxWidth: '600px', width: '100%', position: 'relative' }}
                onClick={e => e.stopPropagation()}
              >
                <h2 style={{ marginBottom: '1.5rem', color: 'var(--navy)' }}>SkillUp Platform Architecture</h2>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', color: 'var(--text-main)' }}>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ color: 'var(--primary)' }}><Globe size={24} /></div>
                    <div>
                      <strong>Built for Scale</strong>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>Utilizing modern MERN stack with localized clusters for low-latency collaboration.</p>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: '1rem' }}>
                    <div style={{ color: 'var(--primary)' }}><Info size={24} /></div>
                    <div>
                      <strong>Secure Exchange</strong>
                      <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>End-to-end encrypted interaction requests and real-time community moderation.</p>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setShowDetails(false)}
                  style={{ marginTop: '2.5rem', width: '100%', padding: '1rem', background: 'var(--primary)', color: 'white', borderRadius: 'var(--radius-md)', fontWeight: 700 }}
                >
                  Got it!
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Contact & Feedback Section */}
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', marginTop: '4rem' }}>
          {/* Contact Details */}
          <div className="glass" style={{ padding: '3rem', borderRadius: 'var(--radius-lg)' }}>
            <h2 style={{ marginBottom: '2rem', color: 'var(--navy)' }}>Get in Touch</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '45px', height: '45px', background: 'var(--accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}><Mail size={20} /></div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Email us at</div>
                  <div style={{ fontWeight: 600 }}>support@skillup.campus</div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ width: '45px', height: '45px', background: 'var(--accent)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--primary)' }}><MapPin size={20} /></div>
                <div>
                  <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Find us at</div>
                  <div style={{ fontWeight: 600 }}>Main Campus, Education Bloc A</div>
                </div>
              </div>
            </div>
          </div>

          {/* Feedback Testimonials */}
          <div className="glass" style={{ padding: '3rem', borderRadius: 'var(--radius-lg)' }}>
            <h2 style={{ marginBottom: '2rem', color: 'var(--navy)' }}>Student Feedback</h2>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {feedbacks.length > 0 ? feedbacks.map((f, i) => (
                <div key={i} style={{ paddingBottom: '1.5rem', borderBottom: i !== feedbacks.length - 1 ? '1px solid var(--border)' : 'none' }}>
                  <div style={{ display: 'flex', gap: '4px', color: '#F6AD55', marginBottom: '8px' }}>
                    {[...Array(f.rating)].map((_, i) => <Star key={i} size={14} fill="currentColor" />)}
                  </div>
                  <p style={{ fontSize: '0.95rem', fontStyle: 'italic', marginBottom: '8px' }}>"{f.comment}"</p>
                  <div style={{ fontSize: '0.85rem', fontWeight: 700 }}>— {f.user.name}</div>
                </div>
              )) : (
                <p style={{ color: 'var(--text-muted)' }}>No feedback yet. Be the first to share your experience!</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
