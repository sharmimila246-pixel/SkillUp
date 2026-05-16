import React from 'react';
import { motion } from 'framer-motion';
import { Users, MessageSquare, Phone, Video, Send, Search } from 'lucide-react';

const Features = () => {
  return (
    <section style={{ padding: '8rem 0' }}>
      <div className="container">
        <div style={{ textAlign: 'center', marginBottom: '6rem' }}>
          <h2 style={{ fontSize: '3.2rem', marginBottom: '1.5rem', color: 'var(--navy)' }}>
            Connect, <span style={{ color: 'var(--primary)' }}>share</span>, and <span style={{ color: 'var(--primary)' }}>learn</span> with friends
          </h2>
          <p style={{ color: 'var(--text-muted)', maxWidth: '650px', margin: '0 auto', fontSize: '1.1rem', lineHeight: 1.6 }}>
            Create your own dashboard, share your skills, explore other's dashboards, and join study groups to grow together.
          </p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '2.5rem' }}>
          {/* Card 1: Discover and Connect */}
          <motion.div whileHover={{ y: -5 }} className="glass" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)', position: 'relative', minHeight: '450px' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '2rem', color: 'var(--navy)' }}>Discover and Connect</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '15px' }}>
                {[1,2,3,4,5,6,7,8,9].map(i => (
                    <div key={i} style={{ textAlign: 'center' }}>
                        <div style={{ width: '50px', height: '50px', borderRadius: '50%', background: `hsl(${i * 40}, 70%, 90%)`, margin: '0 auto 8px', border: '2px solid white', overflow: 'hidden' }}>
                           <img src={`https://i.pravatar.cc/100?u=${i}`} alt="user" style={{ width: '100%', height: '100%', objectFit: 'cover' }} />
                        </div>
                        <div style={{ height: '6px', width: '30px', background: '#E2E8F0', borderRadius: '3px', margin: '0 auto' }}></div>
                    </div>
                ))}
            </div>
            <div style={{ position: 'absolute', bottom: '2rem', left: '2.5rem', right: '2.5rem' }}>
                <div style={{ height: '1px', background: 'var(--border)', marginBottom: '1rem' }}></div>
                <div style={{ fontSize: '0.85rem', color: 'var(--text-muted)' }}>Search and filter by skills like React, Figma, or Python.</div>
            </div>
          </motion.div>

          {/* Card 2: Interact & Exchange */}
          <motion.div whileHover={{ y: -5 }} className="glass" style={{ padding: '2.5rem', borderRadius: 'var(--radius-lg)', minHeight: '450px' }}>
            <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem', color: 'var(--navy)' }}>Interact & Exchange Knowledge</h3>
            <p style={{ fontSize: '0.95rem', color: 'var(--text-muted)', marginBottom: '2rem', lineHeight: 1.5 }}>Once a connection is made, chat and share resources through a familiar messaging interface.</p>
            <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', boxShadow: 'var(--shadow)', background: 'white' }}>
                <img 
                  src="https://images.unsplash.com/photo-1519389950473-47ba0277781c?auto=format&fit=crop&w=600&q=80" 
                  alt="Interaction" 
                  style={{ width: '100%', height: '180px', objectFit: 'cover' }} 
                />
                <div style={{ padding: '1.5rem' }}>
                    <div style={{ height: '10px', width: '80%', background: 'var(--primary-light)', borderRadius: '5px', marginBottom: '8px', opacity: 0.2 }}></div>
                    <div style={{ height: '10px', width: '50%', background: 'var(--primary-light)', borderRadius: '5px', opacity: 0.2 }}></div>
                </div>
            </div>
          </motion.div>

          {/* Card 3: Real Chat Preview */}
          <motion.div whileHover={{ y: -5 }} className="glass" style={{ padding: '0', borderRadius: 'var(--radius-lg)', minHeight: '450px', overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
            <div style={{ padding: '1.5rem', background: 'white', display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid var(--border)' }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <div style={{ width: '35px', height: '35px', borderRadius: '50%', background: 'var(--primary)' }}></div>
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Alex Carter</span>
                </div>
                <div style={{ display: 'flex', gap: '12px', color: 'var(--text-muted)' }}>
                    <Phone size={16} /><Video size={16} />
                </div>
            </div>
            
            <div style={{ flex: 1, padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                <div style={{ background: 'var(--primary)', color: 'white', padding: '10px 15px', borderRadius: '15px 15px 0 15px', alignSelf: 'flex-end', fontSize: '0.85rem', maxWidth: '80%' }}>
                    Yeah, sure! I'll show you how to set up a React component.
                </div>
                <div style={{ background: '#F1F5F9', color: 'var(--text-main)', padding: '10px 15px', borderRadius: '15px 15px 15px 0', alignSelf: 'flex-start', fontSize: '0.85rem', maxWidth: '80%' }}>
                    Cool, awesome! Thank you so much for helping me out.
                </div>
                <div style={{ background: '#F1F5F9', color: 'var(--text-main)', padding: '10px 15px', borderRadius: '15px 15px 15px 0', alignSelf: 'flex-start', fontSize: '0.85rem', maxWidth: '80%' }}>
                    Maybe next week we can start the project together?
                </div>
            </div>

            <div style={{ padding: '1rem 1.5rem', background: '#F8FAFC', borderTop: '1px solid var(--border)', display: 'flex', gap: '10px', alignItems: 'center' }}>
                <div style={{ flex: 1, height: '35px', borderRadius: 'var(--radius-full)', border: '1px solid var(--border)', background: 'white', padding: '0 15px', display: 'flex', alignItems: 'center', fontSize: '0.8rem', color: 'var(--text-muted)' }}>
                    Share a message...
                </div>
                <div style={{ width: '35px', height: '35px', borderRadius: '50%', background: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'white' }}>
                    <Send size={16} />
                </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Features;
