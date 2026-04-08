import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <section
      id="about"
      className="py-5 text-light min-vh-100 d-flex align-items-center"
      style={{ backgroundColor: "#0d1117" }}
    >
      <div className="container">
        <div className="row align-items-center">
          {/* Profile Image */}
          <div className="col-md-4 text-center mb-4 mb-md-0">
            <img
              src="./image.jpg" // <-- put your profile image here
              alt="Profile"
              className="img-fluid rounded-circle shadow"
              style={{ border: "4px solid #161b22", maxWidth: "220px" }}
            />
          </div>

          {/* About Text */}
          <div className="col-md-8">
            <h1 className="fw-bold text-white">Hi, I’m Smit Fataniya 👋</h1>
            <p className="lead" style={{ color: "#c9d1d9" }}>
              I’m a passionate <span className="fw-semibold text-info">Web Developer</span> who loves building
              modern web applications and exploring new technologies. My goal is
              to craft clean, efficient, and user-friendly digital experiences.
            </p>
            <p style={{ color: "#8b949e" }}>
              I specialize in technologies like <strong>React, Node.js, PHP, and Databases</strong>.
              When I’m not coding, you’ll find me exploring music, gaming, or traveling ✈️.
            </p>
            <Link to="/project" className="btn btn-outline-info mt-3">
              View My Projects
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
