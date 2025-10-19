import React, { useState, useEffect } from 'react';
import './PlacementForm.css';

const PlacementForm = ({ fetchPlacements, editingPlacement, setEditingPlacement }) => {
  const [placement, setPlacement] = useState({
    companyName: '',
    role: '',
    packageOffered: '',
    location: '',
    eligibility: '',
    dateOfInterview: '',
    contactEmail: ''
  });

  useEffect(() => {
    if (editingPlacement) {
      setPlacement(editingPlacement);
    }
  }, [editingPlacement]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setPlacement({ ...placement, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingPlacement) {
        await fetch(`http://localhost:8080/placementservice/${placement.p_id}`, {
          method: 'PUT',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(placement)
        });
        setEditingPlacement(null);
      } else {
        await fetch('http://localhost:8080/placementservice', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(placement)
        });
      }
      setPlacement({
        companyName: '',
        role: '',
        packageOffered: '',
        location: '',
        eligibility: '',
        dateOfInterview: '',
        contactEmail: ''
      });
      fetchPlacements();
    } catch (error) {
      console.error('Error saving placement:', error);
    }
  };

  return (
    <div className="placement-form">
      <h2>{editingPlacement ? 'Update Placement' : 'Add Placement'}</h2>
      <form onSubmit={handleSubmit}>
        <input type="text" name="companyName" placeholder="Company Name" value={placement.companyName} onChange={handleChange} required />
        <input type="text" name="role" placeholder="Role" value={placement.role} onChange={handleChange} required />
        <input type="text" name="packageOffered" placeholder="Package" value={placement.packageOffered} onChange={handleChange} required />
        <input type="text" name="location" placeholder="Location" value={placement.location} onChange={handleChange} required />
        <input type="text" name="eligibility" placeholder="Eligibility" value={placement.eligibility} onChange={handleChange} required />
        <input type="date" name="dateOfInterview" placeholder="Date of Interview" value={placement.dateOfInterview} onChange={handleChange} required />
        <input type="email" name="contactEmail" placeholder="Contact Email" value={placement.contactEmail} onChange={handleChange} required />

        {/* Button container ensures button is on new line and centered */}
        <div className="form-button-container">
          <button type="submit">{editingPlacement ? 'Update' : 'Add'} Placement</button>
        </div>
      </form>
    </div>
  );
};

export default PlacementForm;
