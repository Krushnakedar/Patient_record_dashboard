import React, { useState, useEffect } from "react";
import PatientCard from "../../components/PatientCard/PatientCard";
import PatientModal from "../../components/PatientModal/PatientModal";
import SearchBar from "../../components/SearchBar/SearchBar";
import AddPatientForm from "../../components/AddPatientForm/AddPatientForm";
import { fetchPatients } from "../../utils/api";

const Patients = () => {
  const [patients, setPatients] = useState([]);
  const [filteredPatients, setFilteredPatients] = useState([]);
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");

  useEffect(() => {
    loadPatients();
  }, []);

  useEffect(() => {
    const filtered = patients.filter((patient) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredPatients(filtered);
  }, [searchTerm, patients]);

  const loadPatients = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await fetchPatients();
      setPatients(data);
      setFilteredPatients(data);
    } catch (err) {
      setError("Failed to fetch patients. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  const handleViewDetails = (patient) => {
    setSelectedPatient(patient);
    setIsModalOpen(true);
  };

  const handleAddPatient = (newPatient) => {
    const patientWithId = {
      ...newPatient,
      id: Date.now(),
    };
    setPatients((prev) => [...prev, patientWithId]);
    setIsFormOpen(false);
  };

  if (loading) {
    return (
      <div className="patients-container">
        <div className="loading">Loading patients...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="patients-container">
        <div className="error">
          <p>{error}</p>
          <button onClick={loadPatients} className="retry-btn">
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="patients-container">
      <div className="patients-header">
        <h1>Patient Records</h1>
        <button className="add-patient-btn" onClick={() => setIsFormOpen(true)}>
          Add New Patient
        </button>
      </div>

      <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />

      <div className="patients-grid">
        {filteredPatients.length > 0 ? (
          filteredPatients.map((patient) => (
            <PatientCard
              key={patient.id}
              patient={patient}
              onViewDetails={handleViewDetails}
            />
          ))
        ) : (
          <div className="no-patients">
            No patients found matching your search.
          </div>
        )}
      </div>

      {isModalOpen && (
        <PatientModal
          patient={selectedPatient}
          onClose={() => setIsModalOpen(false)}
        />
      )}

      {isFormOpen && (
        <AddPatientForm
          onAddPatient={handleAddPatient}
          onClose={() => setIsFormOpen(false)}
        />
      )}
    </div>
  );
};

export default Patients;
