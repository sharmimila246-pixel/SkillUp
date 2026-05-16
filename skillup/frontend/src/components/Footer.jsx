import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Instagram, 
  Facebook, 
  Linkedin, 
  Twitter, 
  Mail, 
  Phone, 
  MapPin, 
  Zap 
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer style={{ 
      background: 'var(--navy)', 
      color: 'white', 
      padding: '5rem 0 2rem',
      borderTop: '1px solid rgba(255,255,255,0.1)'
    }}>
      <div className="container">
        <div style={{ 
          display: 'grid', 
          gridTemplateColumns: '1.5fr 1fr 1.2fr 1fr', 
          gap: '4rem',
          marginBottom: '4rem'
        }}>
          {/* Brand & Newsletter */}
          <div>
            <Link to="/" style={{ 
              display: 'flex', 
              alignItems: 'center', 
              gap: '10px', 
              textDecoration: 'none', 
              color: 'white',
              fontSize: '1.5rem',
              fontWeight: 800,
              marginBottom: '1.5rem'
            }}>
              <div style={{ 
                background: 'var(--primary)', 
                padding: '8px', 
                borderRadius: 'var(--radius-sm)',
                display: 'flex'
              }}>
                <Zap size={24} fill="white" />
              </div>
              SkillUp
            </Link>
            <p style={{ 
              color: 'rgba(255,255,255,0.6)', 
              lineHeight: 1.6,
              marginBottom: '2rem',
              fontSize: '0.95rem'
            }}>
              The premier campus skill exchange platform. Connect with peers, share knowledge, and grow your expertise together.
            </p>
            <div style={{ display: 'flex', gap: '15px' }}>
              <a href="#" style={{ color: 'white', opacity: 0.6, transition: '0.3s' }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.6}><Instagram size={20} /></a>
              <a href="#" style={{ color: 'white', opacity: 0.6, transition: '0.3s' }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.6}><Facebook size={20} /></a>
              <a href="#" style={{ color: 'white', opacity: 0.6, transition: '0.3s' }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.6}><Linkedin size={20} /></a>
              <a href="#" style={{ color: 'white', opacity: 0.6, transition: '0.3s' }} onMouseEnter={(e) => e.target.style.opacity = 1} onMouseLeave={(e) => e.target.style.opacity = 0.6}><Twitter size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Quick Links</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><Link to="/" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.9rem' }}>Home</Link></li>
              <li><Link to="/about" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.9rem' }}>About Us</Link></li>
              <li><Link to="/courses" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.9rem' }}>Courses</Link></li>
              <li><Link to="/discover" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.9rem' }}>Community</Link></li>
              <li><Link to="/groups" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.9rem' }}>Groups</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Contact Details</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '15px' }}>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'center', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                <Mail size={16} color="var(--primary-light)" />
                hello@skillup.campus.edu
              </li>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'center', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                <Phone size={16} color="var(--primary-light)" />
                +1 (555) 123-4567
              </li>
              <li style={{ display: 'flex', gap: '12px', alignItems: 'flex-start', color: 'rgba(255,255,255,0.6)', fontSize: '0.9rem' }}>
                <MapPin size={16} color="var(--primary-light)" style={{ marginTop: '4px' }} />
                123 University Drive,<br />Innovation Hub, Suite 404
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h4 style={{ marginBottom: '1.5rem', fontSize: '1.1rem' }}>Support</h4>
            <ul style={{ listStyle: 'none', padding: 0, display: 'flex', flexDirection: 'column', gap: '12px' }}>
              <li><a href="#" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.9rem' }}>Help Center</a></li>
              <li><a href="#" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.9rem' }}>Terms of Service</a></li>
              <li><a href="#" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.9rem' }}>Privacy Policy</a></li>
              <li><a href="#" style={{ color: 'rgba(255,255,255,0.6)', textDecoration: 'none', fontSize: '0.9rem' }}>Contact Support</a></li>
            </ul>
          </div>
        </div>

        <div style={{ 
          paddingTop: '2rem', 
          borderTop: '1px solid rgba(255,255,255,0.05)', 
          textAlign: 'center',
          fontSize: '0.85rem',
          color: 'rgba(255,255,255,0.4)'
        }}>
          &copy; {currentYear} SkillUp Campus Skill Exchange Platform. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
