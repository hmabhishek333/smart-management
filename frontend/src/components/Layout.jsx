import React from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';
import '../styles/dashboard.css';

const Layout = ({ children }) => {
  return (
    <div className="dashboard-container">
      <Sidebar />
      <div className="main-content">
        <Topbar />
        <div className="content-area">
          {children}
        </div>
      </div>
    </div>
  );
};

export default Layout;
