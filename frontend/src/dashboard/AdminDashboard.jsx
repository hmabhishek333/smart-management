import React, { useEffect, useState } from 'react';
import { Routes, Route, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import api from '../services/api';
import { Users, FileText, Activity, Trash2, Edit2, X, Check, AlertCircle, Shield } from 'lucide-react';

const AdminDashboard = () => {
  const [users, setUsers] = useState([]);
  const [stats, setStats] = useState({ totalUsers: 0, totalRecords: 0, totalActivities: 0 });
  const [loading, setLoading] = useState(true);
  const [notification, setNotification] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [editingUser, setEditingUser] = useState(null);
  const [newRole, setNewRole] = useState('');

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [usersRes, statsRes] = await Promise.all([
        api.get('/users'),
        api.get('/admin/stats')
      ]);
      setUsers(usersRes.data);
      setStats(statsRes.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching admin data', err);
      setLoading(false);
    }
  };

  const showNotify = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const handleDeleteUser = async (id) => {
    if (window.confirm('Are you sure you want to delete this user?')) {
      try {
        await api.delete(`/users/${id}`);
        showNotify('User deleted successfully');
        fetchData();
      } catch (err) {
        console.error('Error deleting user', err);
        showNotify('Failed to delete user', 'error');
      }
    }
  };

  const handleOpenEditModal = (user) => {
    setEditingUser(user);
    setNewRole(user.role);
    setShowModal(true);
  };

  const handleUpdateRole = async (e) => {
    e.preventDefault();
    try {
      await api.put(`/users/${editingUser.id}`, { ...editingUser, role: newRole });
      showNotify('User role updated successfully');
      setShowModal(false);
      fetchData();
    } catch (err) {
      console.error('Error updating role', err);
      showNotify('Failed to update role', 'error');
    }
  };

  const Overview = () => (
    <>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon bg-primary"><Users size={24} color="white" /></div>
          <div className="stat-details">
            <h3>Total Users</h3>
            <p>{stats.totalUsers}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-success"><Activity size={24} color="white" /></div>
          <div className="stat-details">
            <h3>Total Activities</h3>
            <p>{stats.totalActivities}</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-warning"><FileText size={24} color="white" /></div>
          <div className="stat-details">
            <h3>Total Records</h3>
            <p>{stats.totalRecords}</p>
          </div>
        </div>
      </div>

      <div className="table-container mt-4">
        <div className="flex-between">
          <h3>Recent Users</h3>
          <Link to="/admin/users" className="btn btn-small btn-secondary">View All</Link>
        </div>
        <UserTable limit={5} />
      </div>
    </>
  );

  const UserTable = ({ limit }) => (
    <table className="data-table">
      <thead>
        <tr>
          <th>Name</th>
          <th>Email</th>
          <th>Role</th>
          <th>Action</th>
        </tr>
      </thead>
      <tbody>
        {loading ? (
          <tr><td colSpan="4" style={{textAlign: 'center', padding: '2rem'}}>Loading users...</td></tr>
        ) : (
          (limit ? users.slice(0, limit) : users).map(u => (
            <tr key={u.id}>
              <td>{u.name}</td>
              <td>{u.email}</td>
              <td><span className={`badge ${u.role}`}>{u.role.replace('ROLE_', '')}</span></td>
              <td>
                <div className="action-btns">
                  <button className="icon-btn-small" onClick={() => handleOpenEditModal(u)} title="Edit Role">
                    <Shield size={16} />
                  </button>
                  <button className="icon-btn-small delete" onClick={() => handleDeleteUser(u.id)} title="Delete User">
                    <Trash2 size={16} />
                  </button>
                </div>
              </td>
            </tr>
          ))
        )}
      </tbody>
    </table>
  );

  return (
    <Layout>
      <div className="dashboard-header flex-between">
        <h1>Admin Overview</h1>
        {notification && (
          <div className={`notification ${notification.type} animate-slide-in`}>
            {notification.type === 'success' ? <Check size={18} /> : <AlertCircle size={18} />}
            <span>{notification.message}</span>
          </div>
        )}
      </div>
      
      <Routes>
        <Route path="/" element={<Overview />} />
        <Route path="/users" element={
          <div className="table-container mt-4">
            <h3>User Management</h3>
            <UserTable />
          </div>
        } />
        <Route path="/reports" element={
          <div className="card mt-4">
            <h3>System Reports</h3>
            <p style={{color: 'var(--text-secondary)'}}>Detailed analytics coming soon.</p>
          </div>
        } />
      </Routes>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header flex-between">
              <h2>Edit User Role</h2>
              <button className="icon-btn" onClick={() => setShowModal(false)}><X size={24} /></button>
            </div>
            <form onSubmit={handleUpdateRole}>
              <div className="form-group">
                <label>User</label>
                <input type="text" value={editingUser.name} disabled />
              </div>
              <div className="form-group">
                <label>Email</label>
                <input type="text" value={editingUser.email} disabled />
              </div>
              <div className="form-group">
                <label>Role</label>
                <select value={newRole} onChange={(e) => setNewRole(e.target.value)}>
                  <option value="ROLE_USER">User</option>
                  <option value="ROLE_OPERATOR">Operator</option>
                  <option value="ROLE_ADMIN">Admin</option>
                </select>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn">Update Role</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default AdminDashboard;
