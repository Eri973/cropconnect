import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Leaf, Users, ShieldCheck, Zap, Globe, Heart, Award, ArrowRight } from 'lucide-react';
import './About.css';

const About = () => {
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const missions = [
        {
            icon: <Leaf size={32} />,
            title: "Sustainable Growth",
            description: "Empowering local farmers with modern tools to scale their production while maintaining eco-friendly practices."
        },
        {
            icon: <Users size={32} />,
            title: "Direct Connection",
            description: "Cutting out the middleman to ensure farmers get fair prices and buyers get the freshest produce possible."
        },
        {
            icon: <Heart size={32} />,
            title: "Community First",
            description: "Building a resilient local food system that supports our neighbors and strengthens community bonds."
        }
    ];

    const values = [
        { icon: <ShieldCheck size={24} />, title: "Transparency", text: "Know exactly where your food comes from and how it was grown." },
        { icon: <Zap size={24} />, title: "Efficiency", text: "Streamlined logistics from farm to doorstep in record time." },
        { icon: <Globe size={24} />, title: "Local Impact", text: "Every purchase directly supports a family farm in your region." },
        { icon: <Award size={24} />, title: "Quality", text: "Only the highest standards for every product listed on our platform." }
    ];

    return (
        <div className="about-container">
            {/* Hero Section */}
            <section className="about-hero">
                <img
                    src="https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=2000"
                    alt="Farmers Market"
                    className="about-hero-image"
                />
                <div className="about-hero-content">
                    <h1>We're Revolutionizing the Way You Eat.</h1>
                    <p>Connecting thousands of local farmers directly to your kitchen, ensuring freshness and fairness in every bite.</p>
                </div>
            </section>

            {/* Mission Section */}
            <section className="mission-section">
                <span className="section-tag">Our Mission</span>
                <h2>Sowing Seeds for a Better Future</h2>
                <div className="mission-grid">
                    {missions.map((m, i) => (
                        <div key={i} className="mission-card">
                            <div className="mission-icon">{m.icon}</div>
                            <h3>{m.title}</h3>
                            <p>{m.description}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* Story Section */}
            <section className="story-section">
                <div className="story-container">
                    <div className="story-content">
                        <span className="section-tag" style={{ background: 'rgba(255,255,255,0.1)', color: 'white' }}>The CropConnect Story</span>
                        <h2>A new vision for local food systems.</h2>
                        <p>
                            CropConnect began with a simple observation: farmers were working harder than ever but earning less,
                            while consumers were paying more for "fresh" food that had spent weeks in transit.
                        </p>
                        <p>
                            Launched recently, our platform is already bridging this gap. We believe that technology should serve
                            the earth, not replace it. Today, we are growing our network of passionate local farmers to ensure
                            freshness reach every home.
                        </p>
                        <div className="story-stats">
                            <div className="stat-item">
                                <h4>Growing</h4>
                                <p>Farmer Network</p>
                            </div>
                            <div className="stat-item">
                                <h4>100%</h4>
                                <p>Local & Fresh</p>
                            </div>
                        </div>
                    </div>
                    <div className="story-visual">
                        <div className="visual-blob"></div>
                        <div className="experience-card">
                            <h3 style={{ marginBottom: '1rem' }}>Driven by Passion</h3>
                            <p style={{ opacity: 0.8, fontSize: '0.95rem' }}>
                                "The response from the community has been overwhelming. CropConnect isn't just a marketplace;
                                it's a movement that puts power back where it belongs—in the hands of the people who grow
                                and eat our food."
                            </p>
                            <div style={{ marginTop: '2rem', display: 'flex', alignItems: 'center', gap: '1rem' }}>
                                <div style={{ width: 50, height: 50, borderRadius: '50%', background: '#74c69d' }}></div>
                                <div>
                                    <strong style={{ display: 'block' }}>Erioluwa Ojo-Adebayo</strong>
                                    <span style={{ fontSize: '0.8rem', opacity: 0.6 }}>Founder & CEO</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values Section */}
            <section className="values-section">
                <div className="values-header">
                    <span className="section-tag">Core Values</span>
                    <h2>How We Operate</h2>
                </div>
                <div className="values-grid">
                    {values.map((v, i) => (
                        <div key={i} className="value-item">
                            <div className="value-icon">{v.icon}</div>
                            <div className="value-text">
                                <h4>{v.title}</h4>
                                <p>{v.text}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* CTA Section */}
            <section className="about-cta">
                <div className="cta-card">
                    <h2>Ready to Join the Revolution?</h2>
                    <p style={{ maxWidth: 600, margin: '0 auto 2rem', opacity: 0.9 }}>
                        Whether you're a farmer looking to grow your business or a buyer seeking the ultimate freshness,
                        there's a place for you in our community.
                    </p>
                    <div className="cta-buttons">
                        <Link to="/signup" className="cta-primary">
                            Get Started Today <ArrowRight size={18} style={{ verticalAlign: 'middle', marginLeft: '8px' }} />
                        </Link>
                        <Link to="/marketplace" className="cta-secondary">
                            Browse Marketplace
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
