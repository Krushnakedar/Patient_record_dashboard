import React, { useState } from "react";

const AddPatientForm = ({ onAddPatient, onClose }) => {
  const [formData, setFormData] = useState({
    name: "",
    age: "",
    contact: "",
    condition: "",
    address: "",
    bloodGroup: "",
    allergies: "",
    medications: "",
  });

  const handleSubmit = (e) => {
    e.preventDefault();

    const newPatient = {
      ...formData,
      age: parseInt(formData.age),
      allergies: formData.allergies
        .split(",")
        .map((a) => a.trim())
        .filter((a) => a),
      medications: formData.medications
        .split(",")
        .map((m) => m.trim())
        .filter((m) => m),
      lastVisit: new Date().toISOString().split("T")[0],
    };

    onAddPatient(newPatient);
    setFormData({
      name: "",
      age: "",
      contact: "",
      condition: "",
      address: "",
      bloodGroup: "",
      allergies: "",
      medications: "",
    });
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  return (
    <div className="form-overlay" onClick={onClose}>
      <div className="form-content" onClick={(e) => e.stopPropagation()}>
        <h2>Add New Patient</h2>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Age</label>
            <input
              type="number"
              name="age"
              value={formData.age}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Contact Information</label>
            <input
              type="text"
              name="contact"
              value={formData.contact}
              onChange={handleChange}
              placeholder="Email | Phone"
              required
            />
          </div>

          <div className="form-group">
            <label>Medical Condition</label>
            <input
              type="text"
              name="condition"
              value={formData.condition}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Address</label>
            <input
              type="text"
              name="address"
              value={formData.address}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label>Blood Group</label>
            <input
              type="text"
              name="bloodGroup"
              value={formData.bloodGroup}
              onChange={handleChange}
              placeholder="e.g., A+, O-"
            />
          </div>

          <div className="form-group">
            <label>Allergies (comma separated)</label>
            <input
              type="text"
              name="allergies"
              value={formData.allergies}
              onChange={handleChange}
              placeholder="Penicillin, Shellfish"
            />
          </div>

          <div className="form-group">
            <label>Medications (comma separated)</label>
            <input
              type="text"
              name="medications"
              value={formData.medications}
              onChange={handleChange}
              placeholder="Medication 1, Medication 2"
            />
          </div>

          <div className="form-actions">
            <button type="button" className="cancel-btn" onClick={onClose}>
              Cancel
            </button>
            <button type="submit" className="submit-btn">
              Add Patient
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddPatientForm;
