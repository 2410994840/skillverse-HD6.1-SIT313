// route wrapper that redirects unauthenticated users to login
import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { currentUser } = useAuth();
  
  // show content if user is logged in, otherwise redirect to login
  return currentUser ? children : <Navigate to="/login" />;
};

export default ProtectedRoute;