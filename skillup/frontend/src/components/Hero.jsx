import React from 'react';
import { motion } from 'framer-motion';

const Hero = () => {
  return (
    <section style={{ padding: '6rem 0 4rem', overflow: 'hidden' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1.1fr 0.9fr', gap: '2rem', alignItems: 'center' }}>
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h1 style={{ fontSize: '4.8rem', lineHeight: 1.05, marginBottom: '2rem', letterSpacing: '-2px' }}>
            Unlock your <span style={{ color: 'var(--primary)' }}>skills</span> <br />
            & <span style={{ color: 'var(--primary)' }}>grow together</span>
          </h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', marginBottom: '3rem', maxWidth: '520px', lineHeight: 1.6 }}>
            Join our Campus Skill Exchange Platform to connect, learn and exchange knowledge with fellow students from around the world. Register for free and start.
          </p>
          <button style={{ 
            background: 'var(--primary)', 
            color: 'white', 
            padding: '1.2rem 3rem', 
            borderRadius: 'var(--radius-sm)', 
            fontSize: '1.1rem', 
            fontWeight: 700,
            boxShadow: '0 10px 20px -5px rgba(0, 168, 150, 0.3)'
          }}>
            Get Started
          </button>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.2 }}
          style={{ position: 'relative' }}
        >
          {/* Main Hero Illustration Placeholder */}
          <div style={{ position: 'relative', zIndex: 1 }}>
            <img 
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80" 
              alt="Platform interface" 
              style={{ 
                width: '100%', 
                borderRadius: 'var(--radius-lg)', 
                boxShadow: 'var(--shadow-lg)',
                border: '8px solid white' 
              }} 
            />
            
            {/* Floating UI Elements (Mental representaton of the design blobs) */}
            <div className="glass" style={{ position: 'absolute', top: '10%', right: '-5%', padding: '15px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow)', zIndex: 2 }}>
                <div style={{ display: 'flex', gap: '10px', alignItems: 'center' }}>
                    <div style={{ width: '30px', height: '30px', borderRadius: '50%', background: 'var(--primary-light)' }}></div>
                    <div style={{ width: '80px', height: '8px', background: '#eee', borderRadius: '4px' }}></div>
                </div>
            </div>
            
            <div className="glass" style={{ position: 'absolute', bottom: '15%', left: '-10%', padding: '15px', borderRadius: 'var(--radius-md)', boxShadow: 'var(--shadow)', zIndex: 2 }}>
               <div style={{ width: '120px', height: '60px', background: '#F8FBFA', borderRadius: '8px', border: '1px solid #E0F2F1' }}></div>
            </div>
          </div>

          <div style={{ 
            position: 'absolute', 
            top: '50%', 
            left: '50%', 
            transform: 'translate(-50%, -50%)', 
            width: '120%', 
            height: '120%', 
            background: 'radial-gradient(circle, rgba(0, 168, 150, 0.1) 0%, transparent 70%)',
            zIndex: 0
          }}></div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
