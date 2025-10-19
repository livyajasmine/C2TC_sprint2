import React from 'react';
import './PlacementList.css';

const PlacementList = ({ placements, fetchPlacements, setEditingPlacement }) => {
  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:8080/placementservice/${id}`, { method: 'DELETE' });
      fetchPlacements();
    } catch (error) {
      console.error('Error deleting placement:', error);
    }
  };

  return (
    <div className="placement-list-container">
      <h2>Placement Records</h2>
      {placements.length === 0 ? (
        <p className="no-data">No placements available.</p>
      ) : (
        <div className="placement-grid">
          {placements.map((placement) => (
            <div key={placement.p_id} className="placement-card">
              <h3>{placement.companyName}</h3>
              <p><strong>Role:</strong> {placement.role}</p>
              <p><strong>Package:</strong> {placement.packageOffered}</p>
              <p><strong>Location:</strong> {placement.location}</p>
              <p><strong>Eligibility:</strong> {placement.eligibility}</p>
              <p><strong>Date of Interview:</strong> {placement.dateOfInterview}</p>
              <p><strong>Contact:</strong> {placement.contactEmail}</p>
              <button className="edit-btn" onClick={() => setEditingPlacement(placement)}>Edit</button>
              <button className="delete-btn" onClick={() => handleDelete(placement.p_id)}>Delete</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default PlacementList;
