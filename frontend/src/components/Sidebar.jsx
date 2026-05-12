import React, { useContext } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import { Home, Users, FileText, Activity, Settings, LogOut } from 'lucide-react';

const Sidebar = () => {
  const { user, logout } = useContext(AuthContext);
  const location = useLocation();

  const getLinks = () => {
    switch(user?.role) {
      case 'ROLE_ADMIN':
        return [
          { path: '/admin', icon: <Home size={20} />, label: 'Dashboard' },
          { path: '/admin/users', icon: <Users size={20} />, label: 'Manage Users' },
          { path: '/admin/reports', icon: <FileText size={20} />, label: 'Reports' },
          { path: '/admin/settings', icon: <Settings size={20} />, label: 'Settings' }
        ];
      case 'ROLE_OPERATOR':
        return [
          { path: '/operator', icon: <Home size={20} />, label: 'Dashboard' },
          { path: '/operator/records', icon: <FileText size={20} />, label: 'Records' },
          { path: '/operator/activities', icon: <Activity size={20} />, label: 'Activities' }
        ];
      default:
        return [
          { path: '/user', icon: <Home size={20} />, label: 'Dashboard' },
          { path: '/user/records', icon: <FileText size={20} />, label: 'My Records' },
          { path: '/user/activities', icon: <Activity size={20} />, label: 'My Activities' }
        ];
    }
  };

  return (
    <div className="sidebar">
      <div className="sidebar-header">
        <h2>Smart System</h2>
      </div>
      <div className="sidebar-menu">
        {getLinks().map((link) => (
          <Link 
            to={link.path} 
            key={link.path} 
            className={`menu-item ${location.pathname === link.path ? 'active' : ''}`}
          >
            {link.icon}
            <span>{link.label}</span>
          </Link>
        ))}
      </div>
      <div className="sidebar-footer">
        <button onClick={logout} className="logout-btn">
          <LogOut size={20} />
          <span>Logout</span>
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
