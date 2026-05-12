import React, { useContext } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthContext } from './context/AuthContext';
import Login from './pages/Login';
import Register from './pages/Register';
import AdminDashboard from './dashboard/AdminDashboard';
import OperatorDashboard from './dashboard/OperatorDashboard';
import UserDashboard from './dashboard/UserDashboard';
import './styles/global.css';

const ProtectedRoute = ({ children, roles }) => {
  const { user } = useContext(AuthContext);
  
  if (!user) {
    return <Navigate to="/login" />;
  }

  if (roles && !roles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
};

function App() {
  const { user } = useContext(AuthContext);

  return (
    <Router>
      <div className="app-container">
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          
          <Route path="/admin/*" element={
            <ProtectedRoute roles={['ROLE_ADMIN']}>
              <AdminDashboard />
            </ProtectedRoute>
          } />
          
          <Route path="/operator/*" element={
            <ProtectedRoute roles={['ROLE_OPERATOR']}>
              <OperatorDashboard />
            </ProtectedRoute>
          } />

          <Route path="/user/*" element={
            <ProtectedRoute roles={['ROLE_USER']}>
              <UserDashboard />
            </ProtectedRoute>
          } />

          <Route path="/unauthorized" element={<div className="unauthorized"><h1>403 - Unauthorized</h1></div>} />

          <Route path="/" element={
            user ? (
              <Navigate to={
                user.role === 'ROLE_ADMIN' ? '/admin' :
                user.role === 'ROLE_OPERATOR' ? '/operator' : '/user'
              } />
            ) : <Navigate to="/login" />
          } />
        </Routes>
      </div>
    </Router>
  );
}

export default App;
