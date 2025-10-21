import React from "react";

const About = () => {
  return (
    <div className="about-container">
      <h1>About Jarurat Care</h1>
      <div className="about-content">
        <p>
          Jarurat Care is a comprehensive patient management system designed to
          streamline healthcare operations and improve patient care quality.
        </p>

        <h2>Our Mission</h2>
        <p>
          To provide healthcare professionals with intuitive tools for efficient
          patient record management, enabling better healthcare outcomes.
        </p>

        <h2>Features</h2>
        <ul>
          <li>Easy patient record management</li>
          <li>Quick search and filtering</li>
          <li>Responsive design for all devices</li>
          <li>Secure data handling</li>
          <li>Add new patient functionality</li>
          <li>Detailed patient information view</li>
        </ul>

        <h2>Technology</h2>
        <p>
          Built with modern React, this application demonstrates state
          management, API integration, responsive design, and user-friendly
          interfaces.
        </p>
      </div>
    </div>
  );
};

export default About;
