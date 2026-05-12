import React, { useContext, useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Layout from '../components/Layout';
import { AuthContext } from '../context/AuthContext';
import api from '../services/api';
import { User as UserIcon, Mail, Shield, Clock, Check, AlertCircle } from 'lucide-react';

const UserDashboard = () => {
  const { user } = useContext(AuthContext);
  const [activities, setActivities] = useState([]);
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    if (user?.id) {
      fetchActivities();
    }
  }, [user]);

  const showNotify = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const fetchActivities = async () => {
    try {
      const response = await api.get(`/activities/user/${user.id}`);
      setActivities(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching activities', err);
      setLoading(false);
    }
  };

  const ActivityLog = () => (
    <div className="table-container mt-4">
      <div className="flex-between">
        <h3>Recent Activity Log</h3>
        <Clock size={18} color="var(--text-secondary)" />
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>Action</th>
            <th>Description</th>
            <th>Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="3" style={{textAlign: 'center', padding: '2rem'}}>Loading activities...</td></tr>
          ) : activities.length === 0 ? (
            <tr><td colSpan="3" style={{textAlign: 'center', padding: '2rem'}}>No activities recorded yet.</td></tr>
          ) : (
            activities.map((activity, index) => (
              <tr key={index}>
                <td style={{fontWeight: 600, color: 'var(--primary-color)'}}>{activity.action}</td>
                <td>{activity.description}</td>
                <td>{new Date(activity.timestamp).toLocaleString()}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );

  return (
    <Layout>
      <div className="dashboard-header flex-between">
        <div>
          <h1>Welcome, {user?.name}</h1>
          <p>Manage your account and view your recent activities.</p>
        </div>
        {notification && (
          <div className={`notification ${notification.type} animate-slide-in`}>
            {notification.type === 'success' ? <Check size={18} /> : <AlertCircle size={18} />}
            <span>{notification.message}</span>
          </div>
        )}
      </div>

      <Routes>
        <Route path="/" element={
          <>
            <div className="stats-grid">
              <div className="card">
                <div className="flex-center" style={{gap: '15px', marginBottom: '1.5rem'}}>
                  <div className="stat-icon bg-primary">
                    <UserIcon size={24} color="white" />
                  </div>
                  <div>
                    <h3 style={{margin: 0, color: 'var(--text-secondary)'}}>Profile Status</h3>
                    <p style={{margin: 0, fontSize: '1.25rem', fontWeight: 700}}>Active</p>
                  </div>
                </div>
                <div className="info-grid">
                  <div className="info-item">
                    <label><Mail size={14} style={{display: 'inline', marginRight: '5px'}}/> Email</label>
                    <p>{user?.email}</p>
                  </div>
                  <div className="info-item">
                    <label><Shield size={14} style={{display: 'inline', marginRight: '5px'}}/> Role</label>
                    <p><span className={`badge ${user?.role}`}>{user?.role?.replace('ROLE_', '')}</span></p>
                  </div>
                </div>
              </div>
            </div>
            <ActivityLog />
          </>
        } />
        <Route path="/activities" element={<ActivityLog />} />
        <Route path="/records" element={
          <div className="card mt-4">
            <h3>My Records</h3>
            <p style={{color: 'var(--text-secondary)'}}>You don't have any private records yet.</p>
          </div>
        } />
      </Routes>
    </Layout>
  );
};

export default UserDashboard;
