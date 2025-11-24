import React from 'react';

const ProjectCard = ({ title, category, description }) => (
    <div className="glass-panel" style={{
        padding: '2rem',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.3s ease',
        cursor: 'pointer',
        position: 'relative',
        overflow: 'hidden',
        minHeight: '300px'
    }}>
        <div style={{
            position: 'absolute',
            top: 0,
            left: 0,
            width: '100%',
            height: '100%',
            background: 'linear-gradient(45deg, rgba(0, 243, 255, 0.05), rgba(188, 19, 254, 0.05))',
            zIndex: 0
        }}></div>

        <div style={{ zIndex: 1, position: 'relative' }}>
            <span style={{
                color: 'var(--primary-neon)',
                fontSize: '0.8rem',
                textTransform: 'uppercase',
                letterSpacing: '2px',
                marginBottom: '1rem',
                display: 'block'
            }}>
                {category}
            </span>
            <h3 style={{ fontSize: '1.8rem', marginBottom: '1rem' }}>{title}</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '2rem' }}>{description}</p>
            <button className="btn-primary" style={{ marginTop: 'auto', alignSelf: 'flex-start' }}>View Case Study</button>
        </div>
    </div>
);

const Portfolio = () => {
    const projects = [
        { title: "Neon City", category: "Web Development", description: "A cyberpunk-inspired e-commerce platform with immersive 3D product previews." },
        { title: "Alpha Finance", category: "App Development", description: "Secure fintech dashboard for real-time crypto trading and asset management." },
        { title: "Vortex AI", category: "Digital Marketing", description: "Comprehensive branding and growth strategy for an AI startup, resulting in 300% ROI." },
        { title: "Orbit Health", category: "Web App", description: "Telemedicine portal connecting patients with specialists worldwide." }
    ];

    return (
        <section className="container" style={{ padding: '5rem 20px' }}>
            <h2 className="neon-text" style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '1rem' }}>
                Our Work
            </h2>
            <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginBottom: '4rem', maxWidth: '600px', margin: '0 auto 4rem' }}>
                Showcasing our finest digital creations.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '2rem' }}>
                {projects.map((project, index) => (
                    <ProjectCard key={index} {...project} />
                ))}
            </div>
        </section>
    );
};

export default Portfolio;
