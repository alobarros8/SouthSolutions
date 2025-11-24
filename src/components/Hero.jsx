import React from 'react';

const Hero = () => {
    return (
        <section style={{
            height: '100vh',
            display: 'flex',
            flexDirection: 'column',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            background: 'radial-gradient(circle at center, #1a1a2e 0%, #050510 100%)',
            position: 'relative',
            overflow: 'hidden'
        }}>
            <div style={{
                position: 'absolute',
                top: '50%',
                left: '50%',
                transform: 'translate(-50%, -50%)',
                width: '200%',
                height: '200%',
                background: 'radial-gradient(circle, rgba(0, 243, 255, 0.1) 0%, transparent 50%)',
                animation: 'pulse 5s infinite'
            }}></div>

            <h1 className="neon-text" style={{ fontSize: '4rem', marginBottom: '1rem', zIndex: 1 }}>
                SOUTH SOLUTIONS
            </h1>
            <p style={{ fontSize: '1.5rem', color: 'var(--text-muted)', marginBottom: '2rem', maxWidth: '600px', zIndex: 1 }}>
                Digital Solutions for the Next Generation.
            </p>
            <button className="btn-primary" style={{ zIndex: 1 }} onClick={() => document.getElementById('marketing').scrollIntoView()}>
                Explore Services
            </button>

            <style>{`
        @keyframes pulse {
          0% { transform: translate(-50%, -50%) scale(0.8); opacity: 0.5; }
          50% { transform: translate(-50%, -50%) scale(1.2); opacity: 0.8; }
          100% { transform: translate(-50%, -50%) scale(0.8); opacity: 0.5; }
        }
      `}</style>
        </section>
    );
};

export default Hero;
