import React from 'react';

const Footer = () => {
    return (
        <footer style={{ background: 'var(--bg-card)', padding: '3rem 0', marginTop: '5rem', borderTop: '1px solid var(--glass-border)' }}>
            <div className="container" style={{ textAlign: 'center' }}>
                <h3 className="neon-text" style={{ marginBottom: '1rem' }}>SOUTH SOLUTIONS</h3>
                <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>Innovating the digital future, one pixel at a time.</p>
                <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', marginBottom: '2rem' }}>
                    <a href="#" style={{ color: 'var(--text-main)', textDecoration: 'none' }}>Instagram</a>
                    <a href="#" style={{ color: 'var(--text-main)', textDecoration: 'none' }}>LinkedIn</a>
                    <a href="#" style={{ color: 'var(--text-main)', textDecoration: 'none' }}>Contact</a>
                </div>
                <p style={{ color: 'var(--text-muted)', fontSize: '0.8rem' }}>
                    &copy; {new Date().getFullYear()} South Solutions. All rights reserved.
                </p>
            </div>
        </footer>
    );
};

export default Footer;
