import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { Search, Globe, User } from 'lucide-react';

const Header = () => {
  const { user } = useAuth();

  return (
    <header style={{ position: 'sticky', top: 0, zIndex: 1000, padding: '1.5rem 0', background: 'rgba(255, 255, 255, 0.8)', backdropFilter: 'blur(10px)' }}>
      <div className="container" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '8px', textDecoration: 'none', color: 'inherit' }}>
          <span style={{ fontSize: '1.8rem', fontWeight: 800, fontFamily: 'Outfit', letterSpacing: '-0.5px' }}>
            Skill<span style={{ color: 'var(--primary)' }}>Up</span>
          </span>
        </Link>
        
        <nav style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }}>
          <Link to="/" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem' }}>Home</Link>
          <Link to="/about" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem' }}>About Us</Link>
          <Link to="/courses" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem' }}>Courses</Link>
          <Link to="/discover" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem' }}>Community</Link>
          <Link to="/groups" style={{ color: 'var(--text-main)', textDecoration: 'none', fontWeight: 600, fontSize: '0.95rem' }}>Groups</Link>
        </nav>

        <div style={{ display: 'flex', gap: '1.5rem', alignItems: 'center' }}>
          <button style={{ background: 'none', padding: '0.5rem', color: 'var(--text-main)', opacity: 0.7 }}>
            <Search size={20} />
          </button>
          
          {user ? (
            <Link to="/dashboard" style={{ 
              display: 'flex',
              alignItems: 'center',
              gap: '12px',
              background: 'var(--navy)', 
              color: 'white', 
              padding: '0.6rem 1.4rem', 
              borderRadius: 'var(--radius-full)', 
              fontWeight: 700, 
              fontSize: '0.9rem',
              textDecoration: 'none',
              boxShadow: '0 4px 10px rgba(0,0,0,0.1)'
            }}>
              <div style={{ width: '28px', height: '28px', background: 'rgba(255,255,255,0.2)', borderRadius: '50%', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                <User size={16} />
              </div>
              Hi, {user?.name?.split(' ')[0] || 'User'}
            </Link>
          ) : (
            <Link to="/login" style={{ 
              background: 'var(--navy)', 
              color: 'white', 
              padding: '0.7rem 1.8rem', 
              borderRadius: 'var(--radius-full)', 
              fontWeight: 700, 
              fontSize: '0.9rem',
              textDecoration: 'none'
            }}>
              Login
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
