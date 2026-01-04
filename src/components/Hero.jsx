import React from 'react';
import { Link } from 'react-router-dom';
import './Hero.css';

const Hero = () => {
    return (
        <section className="hero">
            <div className="hero-content">
                <h1 className="hero-title">Fresh from the Farm, <br /> Straight to Your Table</h1>
                <p className="hero-subtitle">Connect directly with local farmers and discover the freshest produce in your community.</p>
                <div className="hero-actions">
                    <Link to="/marketplace" className="btn-primary hero-btn">Shop Now</Link>
                    <button className="btn-ghost hero-btn-secondary">Learn More</button>
                </div>
            </div>
        </section>
    );
};

export default Hero;
