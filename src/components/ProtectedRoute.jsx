import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

const ProtectedRoute = ({ children, allowedRole }) => {
    const userRole = localStorage.getItem('userRole');
    const userName = localStorage.getItem('userName');
    const location = useLocation();

    if (!userName) {
        // User not logged in
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    if (allowedRole && userRole !== allowedRole) {
        // User does not have the required role
        return <Navigate to="/" replace />;
    }

    return children;
};

export default ProtectedRoute;
