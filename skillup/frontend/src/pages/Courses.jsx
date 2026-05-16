import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { BookOpen, Users, Cpu, Cloud, Database, Code, Zap, Search, X, ExternalLink } from 'lucide-react';
import axios from 'axios';

const Courses = () => {
  const [selectedCourse, setSelectedCourse] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(false);

  const courses = [
    { name: 'Full Stack', icon: <Code />, color: '#00A896', description: 'Master front-end and back-end development.' },
    { name: 'AIML', icon: <Cpu />, color: '#4299E1', description: 'Artificial Intelligence and Machine Learning foundations.' },
    { name: 'Quantum', icon: <Zap />, color: '#9F7AEA', description: 'Explore the future of quantum computing.' },
    { name: 'Cloud Computing', icon: <Cloud />, color: '#48BB78', description: 'Cloud infrastructure and deployment strategies.' },
    { name: 'Gen AI', icon: <BotIcon />, color: '#F56565', description: 'Generative AI and Large Language Models.' },
    { name: 'MongoDB', icon: <Database />, color: '#38A169', description: 'NoSQL database management and scaling.' },
    { name: 'MySQL', icon: <Database />, color: '#3182CE', description: 'Relational database design and SQL mastery.' },
    { name: 'MERN Stack', icon: <Code />, color: '#00A896', description: 'MongoDB, Express, React, and Node.js.' },
    { name: 'MEAN Stack', icon: <Code />, color: '#DD0031', description: 'MongoDB, Express, Angular, and Node.js.' },
    { name: 'Prompt Engineering', icon: <Search />, color: '#718096', description: 'Crafting effective prompts for AI systems.' },
  ];

  function BotIcon() {
    return (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        <path d="M12 8V4H8" />
        <rect width="16" height="12" x="4" y="8" rx="2" />
        <path d="M2 14h2" />
        <path d="M20 14h2" />
        <path d="M15 13v2" />
        <path d="M9 13v2" />
      </svg>
    )
  }

  const handleFetchStudents = async (course) => {
    setSelectedCourse(course);
    setLoading(true);
    try {
      const res = await axios.get(`http://localhost:5000/api/users/course/${course.name}`);
      setStudents(res.data);
    } catch (err) {
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div style={{ padding: '6rem 0' }}>
      <div className="container">
        <header style={{ textAlign: 'center', marginBottom: '4rem' }}>
          <h1 style={{ fontSize: '3rem', color: 'var(--navy)', marginBottom: '1rem' }}>Browse <span style={{ color: 'var(--primary)' }}>Courses</span></h1>
          <p style={{ color: 'var(--text-muted)', fontSize: '1.2rem' }}>Discover who else is learning what you love.</p>
        </header>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))', gap: '2rem' }}>
          {courses.map((course, index) => (
            <motion.div
              key={course.name}
              whileHover={{ y: -10 }}
              className="glass"
              style={{ padding: '2rem', borderRadius: 'var(--radius-lg)', cursor: 'pointer', border: '1px solid var(--border)' }}
              onClick={() => handleFetchStudents(course)}
            >
              <div style={{ width: '50px', height: '50px', borderRadius: '12px', background: `${course.color}20`, color: course.color, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: '1.5rem' }}>
                {course.icon}
              </div>
              <h3 style={{ marginBottom: '1rem', color: 'var(--navy)' }}>{course.name}</h3>
              <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem', lineHeight: 1.6 }}>{course.description}</p>
              <div style={{ marginTop: '1.5rem', display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)', fontWeight: 600, fontSize: '0.85rem' }}>
                <Users size={16} />
                View Students
              </div>
            </motion.div>
          ))}
        </div>

        {/* Students List Drawer/Overlay */}
        <AnimatePresence>
          {selectedCourse && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.5)', zIndex: 1200, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '1rem' }}
              onClick={() => setSelectedCourse(null)}
            >
              <motion.div
                initial={{ x: 100, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                exit={{ x: 100, opacity: 0 }}
                className="glass"
                style={{ background: 'white', padding: '2.5rem', borderRadius: 'var(--radius-lg)', maxWidth: '500px', width: '100%', maxHeight: '80vh', overflowY: 'auto', position: 'relative' }}
                onClick={e => e.stopPropagation()}
              >
                <button 
                  onClick={() => setSelectedCourse(null)}
                  style={{ position: 'absolute', top: '1.5rem', right: '1.5rem', border: 'none', background: 'none', cursor: 'pointer', color: 'var(--text-muted)' }}
                >
                  <X size={24} />
                </button>

                <div style={{ display: 'flex', alignItems: 'center', gap: '15px', marginBottom: '2rem' }}>
                  <div style={{ width: '40px', height: '40px', borderRadius: '10px', background: `${selectedCourse.color}20`, color: selectedCourse.color, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                    {selectedCourse.icon}
                  </div>
                  <h2 style={{ color: 'var(--navy)', margin: 0 }}>{selectedCourse.name} Students</h2>
                </div>

                {loading ? (
                  <p>Loading students...</p>
                ) : students.length > 0 ? (
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                    {students.map((student, i) => (
                      <motion.div 
                        key={i} 
                        whileHover={{ scale: 1.02, x: 5 }}
                        onClick={() => {
                          setSelectedCourse(null);
                          navigate(`/profile/${student._id}`);
                        }}
                        style={{ 
                          display: 'flex', 
                          alignItems: 'center', 
                          gap: '1rem', 
                          padding: '1rem', 
                          background: '#F8FAFC', 
                          borderRadius: 'var(--radius-md)',
                          cursor: 'pointer',
                          border: '1px solid transparent',
                          transition: 'all 0.2s ease'
                        }}
                        onMouseEnter={(e) => e.currentTarget.style.borderColor = 'var(--primary-light)'}
                        onMouseLeave={(e) => e.currentTarget.style.borderColor = 'transparent'}
                      >
                        <div style={{ width: '45px', height: '45px', borderRadius: '50%', background: 'var(--accent)', color: 'var(--primary)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
                          {student.name[0]}
                        </div>
                        <div style={{ flex: 1 }}>
                          <div style={{ fontWeight: 700, color: 'var(--navy)', display: 'flex', alignItems: 'center', gap: '8px' }}>
                            {student.name} <ExternalLink size={14} style={{ opacity: 0.5 }} />
                          </div>
                          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{student.skills.slice(0, 3).join(', ')}</div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <div style={{ textAlign: 'center', padding: '3rem 0', color: 'var(--text-muted)' }}>
                    <Users size={48} style={{ opacity: 0.2, marginBottom: '1rem' }} />
                    <p>No students have registered for this course yet.</p>
                  </div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default Courses;
