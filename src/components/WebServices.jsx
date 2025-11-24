import React from 'react';

const ServiceCard = ({ title, description, price }) => (
    <div className="glass-panel" style={{ padding: '2rem', marginBottom: '2rem', display: 'flex', flexDirection: 'column', md: { flexDirection: 'row' }, alignItems: 'flex-start' }}>
        <div style={{ flex: 1 }}>
            <h3 style={{ color: 'var(--secondary-neon)', fontSize: '1.8rem', marginBottom: '1rem' }}>{title}</h3>
            <p style={{ color: 'var(--text-muted)', marginBottom: '1rem' }}>{description}</p>
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', minWidth: '200px' }}>
            <span style={{ fontSize: '1.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>{price}</span>
            <button className="btn-primary">Get Quote</button>
        </div>
    </div>
);

const WebServices = () => {
    return (
        <section className="container" style={{ padding: '5rem 20px' }}>
            <h2 className="neon-text" style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>
                Web Development & Apps
            </h2>

            <ServiceCard
                title="Custom Websites"
                description="Responsive, high-performance websites tailored to your brand. Includes landing pages, corporate sites, and portfolios."
                price="Starting at $TBD"
            />

            <ServiceCard
                title="Web Applications"
                description="Complex web applications with custom functionality, databases, and user authentication. Built for scalability."
                price="Custom Quote"
            />
        </section>
    );
};

export default WebServices;
