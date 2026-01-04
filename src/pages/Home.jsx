import React from 'react';
import Hero from '../components/Hero';
import FeaturedFarmers from '../components/FeaturedFarmers';
import HowItWorks from '../components/HowItWorks';

const Home = () => {
    return (
        <div className="home-page">
            <Hero />
            <FeaturedFarmers />
            <HowItWorks />
            {/* Future landing page sections can go here */}
        </div>
    );
};

export default Home;
