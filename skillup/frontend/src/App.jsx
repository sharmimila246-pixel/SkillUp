import React from 'react'
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom'
import { AuthProvider, useAuth } from './context/AuthContext'
import Header from './components/Header'
import Hero from './components/Hero'
import Stats from './components/Stats'
import Features from './components/Features'
import Login from './pages/Login'
import Register from './pages/Register'
import Dashboard from './pages/Dashboard'
import Discover from './pages/Discover'
import Groups from './pages/Groups'
import Profile from './pages/Profile'
import Chat from './pages/Chat'
import About from './pages/About'
import Courses from './pages/Courses'
import Helpbot from './components/Helpbot'
import Footer from './components/Footer'

const LandingPage = () => (
  <>
    <Hero />
    <Stats />
    <Features />
    
    {/* First CTA Section */}
    <section style={{ padding: '8rem 0', textAlign: 'center', background: 'var(--accent)', position: 'relative', overflow: 'hidden' }}>
      <div className="container">
        <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: 'var(--navy)' }}>Join a <span style={{ color: 'var(--primary)' }}>thriving</span> student learning community</h2>
        <p style={{ color: 'var(--text-muted)', marginBottom: '3rem', fontSize: '1.1rem' }}>Explore, connect, and share knowledge with thousands of fellow students.</p>
        <Link to="/register" style={{ 
          background: 'var(--primary)', 
          color: 'white', 
          padding: '1.2rem 3rem', 
          borderRadius: 'var(--radius-sm)', 
          fontSize: '1.1rem', 
          fontWeight: 700,
          textDecoration: 'none',
          boxShadow: 'var(--shadow-lg)'
        }}>
          Register for Free
        </Link>
      </div>
    </section>

    {/* Second CTA Section (Two Columns) */}
    <section style={{ padding: '10rem 0' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem', alignItems: 'center' }}>
        <div>
           <h2 style={{ fontSize: '3rem', marginBottom: '1.5rem', color: 'var(--navy)', lineHeight: 1.1 }}>Join a <span style={{ color: 'var(--primary)' }}>thriving</span> student learning community</h2>
           <p style={{ color: 'var(--text-muted)', fontSize: '1.1rem', lineHeight: 1.6 }}>Explore, connect, and share knowledge with thousands of fellow students.</p>
        </div>
        <div style={{ position: 'relative' }}>
            <img 
              src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" 
              alt="Collaboration" 
              style={{ width: '100%', borderRadius: 'var(--radius-lg)', boxShadow: 'var(--shadow-lg)' }} 
            />
            {/* Mock Chat Bubble Overlay */}
            <div className="glass" style={{ position: 'absolute', bottom: '-20px', left: '-40px', padding: '20px', borderRadius: 'var(--radius-md)', width: '280px', boxShadow: 'var(--shadow-lg)' }}>
                <div style={{ fontSize: '0.85rem', fontWeight: 700, marginBottom: '8px' }}>Jamie Chole</div>
                <div style={{ background: '#F1F5F9', padding: '10px', borderRadius: '10px', fontSize: '0.8rem' }}>
                    Chals, let me know you're great at programming. Mind helping me understand React better?
                </div>
            </div>
        </div>
      </div>
    </section>
  </>
)

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="App" style={{ minHeight: '100vh', background: 'var(--bg-gradient)' }}>
          <Header />
          <main>
            <Routes>
              <Route path="/" element={<LandingPage />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              <Route path="/dashboard" element={<Dashboard />} />
              <Route path="/discover" element={<Discover />} />
              <Route path="/groups" element={<Groups />} />
              <Route path="/profile/:id" element={<Profile />} />
              <Route path="/chat/:id" element={<Chat />} />
              <Route path="/about" element={<About />} />
              <Route path="/courses" element={<Courses />} />
            </Routes>
          </main>
          
          <Footer />
          <Helpbot />
        </div>
      </Router>
    </AuthProvider>
  )
}

export default App
