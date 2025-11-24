import React from 'react';

const PlanCard = ({ title, price, features }) => (
    <div className="glass-panel" style={{ padding: '2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', transition: 'transform 0.3s' }}>
        <h3 style={{ color: 'var(--primary-neon)', marginBottom: '1rem' }}>{title}</h3>
        <div style={{ fontSize: '2rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>{price}</div>
        <ul style={{ listStyle: 'none', padding: 0, width: '100%', marginBottom: '2rem' }}>
            {features.map((feature, index) => (
                <li key={index} style={{ marginBottom: '0.5rem', color: 'var(--text-muted)', borderBottom: '1px solid rgba(255,255,255,0.05)', paddingBottom: '0.5rem' }}>
                    {feature}
                </li>
            ))}
        </ul>
        <button className="btn-primary" style={{ marginTop: 'auto' }}>Choose Plan</button>
    </div>
);

const DigitalMarketing = () => {
    const plans = [
        { title: "Starter", price: "$TBD", features: ["Social Media Management", "2 Posts/Week", "Monthly Report"] },
        { title: "Growth", price: "$TBD", features: ["Social Media + Ads", "4 Posts/Week", "Bi-weekly Report", "Community Management"] },
        { title: "Pro", price: "$TBD", features: ["Full Digital Strategy", "Daily Posts", "Weekly Report", "SEO Basics", "Content Creation"] },
        { title: "Enterprise", price: "$TBD", features: ["Custom Strategy", "Unlimited Support", "Advanced SEO", "PPC Campaigns", "Dedicated Manager"] }
    ];

    return (
        <section id="marketing" className="container" style={{ padding: '5rem 20px' }}>
            <h2 className="neon-text" style={{ textAlign: 'center', fontSize: '2.5rem', marginBottom: '3rem' }}>
                Digital Marketing Plans
            </h2>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
                {plans.map((plan, index) => (
                    <PlanCard key={index} {...plan} />
                ))}
            </div>
        </section>
    );
};

export default DigitalMarketing;
