import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';

// --- Mock Authentication ---
// In a real app, you would import an auth context:
// import { useAuth } from '../context/AuthContext';
const mockAuth = {
  isAuthenticated: true, // !! SET TO false TO TEST REDIRECT !!
  user: {
    role: 'admin', // 'user' or 'admin'
  }
};
// ---------------------------

const ProtectedRoute = ({ children, adminOnly = false }) => {
  const location = useLocation();

  // In a real app, replace mockAuth with this:
  // const { isAuthenticated, user } = useAuth();
  const { isAuthenticated, user } = mockAuth;


  // 1. Check if user is authenticated
  if (!isAuthenticated) {
    // Redirect them to the /login page, but save the location they were
    // trying to go to so we can send them there after they login.
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  // 2. Check if the route is admin-only and if the user is an admin
  if (adminOnly && user.role !== 'admin') {
    // Redirect non-admins to the home page
    return <Navigate to="/" replace />;
  }

  // 3. If authenticated (and admin, if required), render the child component
  return children;
};

export default ProtectedRoute;