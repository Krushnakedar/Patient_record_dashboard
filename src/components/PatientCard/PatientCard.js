import React from "react";

const PatientCard = ({ patient, onViewDetails }) => {
  return (
    <div className="patient-card">
      <div className="patient-info">
        <h3 className="patient-name">{patient.name}</h3>
        <p className="patient-age">Age: {patient.age}</p>
        <p className="patient-contact">Contact: {patient.contact}</p>
        <p className="patient-condition">Condition: {patient.condition}</p>
      </div>
      <button
        className="view-details-btn"
        onClick={() => onViewDetails(patient)}
      >
        View Details
      </button>
    </div>
  );
};

export default PatientCard;
