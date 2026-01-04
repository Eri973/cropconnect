import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import Navbar from './Navbar';

import CartDrawer from './CartDrawer';

const Layout = () => {
    const location = useLocation();
    const isHome = location.pathname === '/';

    // Footer content
    const Footer = () => (
        <footer style={{
            textAlign: 'center',
            padding: '2rem',
            color: isHome ? 'white' : '#666',
            position: isHome ? 'absolute' : 'relative',
            bottom: 0,
            width: '100%',
            zIndex: 10
        }}>
            &copy; 2025 CropConnect. Support Local.
        </footer>
    );

    return (
        <div className={`app-container ${isHome ? 'home-layout' : ''}`}>
            {/* Pass isHome to Navbar if we want it transparent */}
            <Navbar isTransparent={isHome} />
            <CartDrawer />
            <main style={{ flex: 1 }}>
                <Outlet />
            </main>
            <Footer />
        </div>
    );
};

export default Layout;
