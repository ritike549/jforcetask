import React, { useState, useEffect } from 'react';
import './Admin.css';

export default function Admin() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [editText, setEditText] = useState('');
  const [viewingFeedback, setViewingFeedback] = useState(null);
  const [showViewModal, setShowViewModal] = useState(false);

  const API_URL = 'http://localhost:8000/api/feedback';


  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      setLoading(true);
      const response = await fetch(API_URL);
      const result = await response.json();
      if (result.success) {
        setFeedbackList(result.data);
      } else {
        console.error('Failed to fetch feedback');
      }
    } catch (error) {
      console.error('Error fetching feedback:', error);
    } finally {
      setLoading(false);
    }
  };


  const handleView = (feedback) => {
    setViewingFeedback(feedback);
    setShowViewModal(true);
  };


  const handleEdit = (feedback) => {
    setEditingId(feedback._id);
    setEditText(feedback.feedback);
    setShowModal(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this feedback?')) {
      try {
        const response = await fetch(`${API_URL}/${id}`, {
          method: 'DELETE',
        });
        const result = await response.json();
        if (result.success) {
          alert('Feedback deleted successfully');
          fetchFeedback(); // Refresh the list
        } else {
          alert('Failed to delete feedback');
        }
      } catch (error) {
        console.error('Error deleting feedback:', error);
        alert('Error deleting feedback');
      }
    }
  };

  
  const handleUpdate = async () => {
    if (!editText.trim()) {
      alert('Please enter feedback text');
      return;
    }

    try {
      const response = await fetch(`${API_URL}/${editingId}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ feedback: editText }),
      });
      const result = await response.json();
      if (result.success) {
        alert('Feedback updated successfully');
        setShowModal(false);
        setEditingId(null);
        setEditText('');
        fetchFeedback(); // Refresh the list
      } else {
        alert('Failed to update feedback');
      }
    } catch (error) {
      console.error('Error updating feedback:', error);
      alert('Error updating feedback');
    }
  };

  if (loading) {
    return <div className="admin-container"><p>Loading feedback...</p></div>;
  }

  return (
    <div className="admin-container">
      <h1>Feedback Management</h1>

      {feedbackList.length === 0 ? (
        <p className="no-feedback">No feedback available</p>
      ) : (
        <div className="table-wrapper">
          <table className="feedback-table">
            <thead>
              <tr>
                <th>Feedback</th>
                <th>User ID</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {feedbackList.map((feedback) => (
                <tr key={feedback._id}>
                  <td>{feedback.feedback.substring(0, 50)}...</td>
                  <td>{feedback.userId || 'N/A'}</td>
                  <td className="action-buttons">
                    <button
                      className="btn btn-view"
                      onClick={() => handleView(feedback)}
                      title="View"
                    >
                      View
                    </button>
                    <button
                      className="btn btn-edit"
                      onClick={() => handleEdit(feedback)}
                      title="Edit"
                    >
                      Edit
                    </button>
                    <button
                      className="btn btn-delete"
                      onClick={() => handleDelete(feedback._id)}
                      title="Delete"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}


      {showViewModal && viewingFeedback && (
        <div className="modal-overlay" onClick={() => setShowViewModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>View Feedback</h2>
              <button
                className="close-btn"
                onClick={() => setShowViewModal(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <p><strong>Feedback:</strong></p>
              <p className="feedback-text">{viewingFeedback.feedback}</p>
             
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-close"
                onClick={() => setShowViewModal(false)}
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      
      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Edit Feedback</h2>
              <button
                className="close-btn"
                onClick={() => setShowModal(false)}
              >
                ✕
              </button>
            </div>
            <div className="modal-body">
              <label htmlFor="feedback-input">Feedback:</label>
              <textarea
                id="feedback-input"
                className="feedback-input"
                value={editText}
                onChange={(e) => setEditText(e.target.value)}
                placeholder="Enter feedback text"
                rows="5"
              />
            </div>
            <div className="modal-footer">
              <button
                className="btn btn-cancel"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
              <button className="btn btn-save" onClick={handleUpdate}>
                Save Changes
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
