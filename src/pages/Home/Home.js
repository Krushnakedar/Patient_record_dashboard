import React from "react";
import { Link } from "react-router-dom";

const Home = () => {
  return (
    <div className="home-container">
      <div className="hero-section">
        <h1>Welcome to Jarurat Care</h1>
        <p>Comprehensive Patient Management Solution</p>
        <Link to="/patients" className="cta-button">
          View Patient Records
        </Link>
      </div>

      <div className="features-section">
        <h2>Our Features</h2>
        <div className="features-grid">
          <div className="feature-card">
            <h3>Patient Management</h3>
            <p>Efficiently manage patient records and medical history</p>
          </div>
          <div className="feature-card">
            <h3>Quick Search</h3>
            <p>Find patient information instantly with our search system</p>
          </div>
          <div className="feature-card">
            <h3>Secure & Reliable</h3>
            <p>Your patient data is safe and secure with us</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
