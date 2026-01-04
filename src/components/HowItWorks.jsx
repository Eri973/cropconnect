import React from 'react';
import { Search, ShoppingCart, Truck } from 'lucide-react';
import './HowItWorks.css';

const HowItWorks = () => {
    const steps = [
        {
            icon: <Search size={40} />,
            title: "Find Your Farm",
            description: "Browse local farmers near you or search for specific fresh produce."
        },
        {
            icon: <ShoppingCart size={40} />,
            title: "Pick Fresh Crop",
            description: "Select the best vegetables, fruits, and grains directly from the source."
        },
        {
            icon: <Truck size={40} />,
            title: "Fast Delivery",
            description: "Get your farm-fresh orders delivered directly to your doorstep or pickup point."
        }
    ];

    return (
        <section className="how-it-works" id="about">
            <div className="container">
                <div className="section-title">
                    <h2>How CropConnect Works</h2>
                    <p>Three simple steps to bridge the gap between farm and table.</p>
                </div>
                <div className="steps-grid">
                    {steps.map((step, index) => (
                        <div key={index} className="step-card">
                            <div className="step-number">{index + 1}</div>
                            <div className="step-icon">{step.icon}</div>
                            <h3>{step.title}</h3>
                            <p>{step.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;
