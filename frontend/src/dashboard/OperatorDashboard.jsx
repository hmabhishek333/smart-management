import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import Layout from '../components/Layout';
import { FileText, Plus, Trash2, Edit2, X, Check, AlertCircle } from 'lucide-react';
import api from '../services/api';

const OperatorDashboard = () => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingRecord, setEditingRecord] = useState(null);
  const [formData, setFormData] = useState({ title: '', description: '' });
  const [notification, setNotification] = useState(null);

  useEffect(() => {
    fetchRecords();
  }, []);

  const showNotify = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 3000);
  };

  const fetchRecords = async () => {
    try {
      const response = await api.get('/records');
      setRecords(response.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching records', err);
      setLoading(false);
    }
  };

  const handleOpenModal = (record = null) => {
    if (record) {
      setEditingRecord(record);
      setFormData({ title: record.title, description: record.description });
    } else {
      setEditingRecord(null);
      setFormData({ title: '', description: '' });
    }
    setShowModal(true);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingRecord) {
        await api.put(`/records/${editingRecord.id}`, formData);
        showNotify('Record updated successfully');
      } else {
        await api.post('/records', formData);
        showNotify('Record created successfully');
      }
      setShowModal(false);
      fetchRecords();
    } catch (err) {
      console.error('Error saving record', err);
      showNotify('Failed to save record', 'error');
    }
  };

  const handleDeleteRecord = async (id) => {
    if (window.confirm('Are you sure you want to delete this record?')) {
      try {
        await api.delete(`/records/${id}`);
        showNotify('Record deleted successfully');
        fetchRecords();
      } catch (err) {
        console.error('Error deleting record', err);
        showNotify('Failed to delete record', 'error');
      }
    }
  };

  const RecordsTable = () => (
    <div className="table-container mt-4">
      <div className="flex-between">
        <h3>Manage Records</h3>
        <button className="btn btn-small flex-center" onClick={() => handleOpenModal()}>
          <Plus size={16} style={{marginRight: '8px'}}/> New Record
        </button>
      </div>
      <table className="data-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Title</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {loading ? (
            <tr><td colSpan="4" style={{textAlign: 'center', padding: '2rem'}}>Loading records...</td></tr>
          ) : records.length === 0 ? (
            <tr><td colSpan="4" style={{textAlign: 'center', padding: '2rem'}}>No records found.</td></tr>
          ) : (
            records.map(record => (
              <tr key={record.id}>
                <td>{record.id}</td>
                <td>{record.title}</td>
                <td>{record.description}</td>
                <td>
                  <div className="action-btns">
                    <button className="icon-btn-small" onClick={() => handleOpenModal(record)} title="Edit">
                      <Edit2 size={16} />
                    </button>
                    <button className="icon-btn-small delete" onClick={() => handleDeleteRecord(record.id)} title="Delete">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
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
        <h1>Operator Dashboard</h1>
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
              <div className="stat-card">
                <div className="stat-icon bg-primary"><FileText color="white" /></div>
                <div className="stat-details">
                  <h3>Total Records</h3>
                  <p>{records.length}</p>
                </div>
              </div>
            </div>
            <RecordsTable />
          </>
        } />
        <Route path="/records" element={<RecordsTable />} />
        <Route path="/activities" element={
          <div className="card mt-4">
            <h3>System Activities</h3>
            <p style={{color: 'var(--text-secondary)'}}>Activity tracking for operators is coming soon.</p>
          </div>
        } />
      </Routes>

      {showModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header flex-between">
              <h2>{editingRecord ? 'Edit Record' : 'Add New Record'}</h2>
              <button className="icon-btn" onClick={() => setShowModal(false)}><X size={24} /></button>
            </div>
            <form onSubmit={handleSubmit}>
              <div className="form-group">
                <label>Title</label>
                <input 
                  type="text" 
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                  placeholder="Enter record title"
                  required
                />
              </div>
              <div className="form-group">
                <label>Description</label>
                <textarea 
                  rows="4"
                  value={formData.description}
                  onChange={(e) => setFormData({...formData, description: e.target.value})}
                  placeholder="Enter record description"
                  required
                ></textarea>
              </div>
              <div className="modal-footer">
                <button type="button" className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
                <button type="submit" className="btn">Save Changes</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Layout>
  );
};

export default OperatorDashboard;
