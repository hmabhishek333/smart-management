import React, { useContext } from 'react';
import { AuthContext } from '../context/AuthContext';
import { Bell, UserCircle } from 'lucide-react';

const Topbar = () => {
  const { user } = useContext(AuthContext);

  const toggleTheme = () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  return (
    <div className="topbar">
      <div className="topbar-left">
        <h3>Welcome, {user?.name}</h3>
      </div>
      <div className="topbar-right">
        <button className="icon-btn" onClick={toggleTheme}>
          🌓
        </button>
        <button className="icon-btn">
          <Bell size={24} />
        </button>
        <div className="user-profile">
          <UserCircle size={32} />
          <div className="user-info">
            <span className="user-name">{user?.name}</span>
            <span className="user-role">{user?.role.replace('ROLE_', '')}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;
