import React from 'react';

const Stats = () => {
  const stats = [
    { label: 'Registered students', value: '20k+' },
    { label: 'Groups formed', value: '4k+' },
    { label: 'Successful collaborations', value: '15k+' },
  ];

  return (
    <section style={{ padding: '0 0 6rem' }}>
      <div className="container">
        <div style={{ 
          display: 'flex', 
          justifyContent: 'flex-start', 
          gap: '8rem',
          padding: '0 1rem'
        }}>
          {stats.map((stat, idx) => (
            <div key={idx} style={{ textAlign: 'left' }}>
              <div style={{ fontSize: '3rem', fontWeight: 800, color: 'var(--navy)', fontFamily: 'Outfit', lineHeight: 1 }}>{stat.value}</div>
              <div style={{ fontSize: '0.95rem', color: 'var(--text-muted)', fontWeight: 500, marginTop: '0.5rem' }}>{stat.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
