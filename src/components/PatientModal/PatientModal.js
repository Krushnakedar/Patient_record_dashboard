import React from "react";

const PatientModal = ({ patient, onClose }) => {
  if (!patient) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="modal-close" onClick={onClose}>
          ×
        </button>

        <div className="modal-header">
          <h2>{patient.name}</h2>
          <p>Patient ID: {patient.id}</p>
        </div>

        <div className="patient-details">
          <div className="patient-detail">
            <span className="detail-label">Age</span>
            <span className="detail-value">{patient.age} years</span>
          </div>

          <div className="patient-detail">
            <span className="detail-label">Contact</span>
            <span className="detail-value">{patient.contact}</span>
          </div>

          <div className="patient-detail">
            <span className="detail-label">Medical Condition</span>
            <span className="detail-value">{patient.condition}</span>
          </div>

          <div className="patient-detail">
            <span className="detail-label">Address</span>
            <span className="detail-value">{patient.address}</span>
          </div>

          <div className="patient-detail">
            <span className="detail-label">Last Visit</span>
            <span className="detail-value">{patient.lastVisit}</span>
          </div>

          <div className="patient-detail">
            <span className="detail-label">Blood Group</span>
            <span className="detail-value">{patient.bloodGroup}</span>
          </div>

          <div className="patient-detail">
            <span className="detail-label">Allergies</span>
            <span className="detail-value">
              {patient.allergies && patient.allergies.length > 0
                ? patient.allergies.join(", ")
                : "None"}
            </span>
          </div>

          <div className="patient-detail">
            <span className="detail-label">Current Medications</span>
            <span className="detail-value">
              {patient.medications && patient.medications.join(", ")}
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientModal;
