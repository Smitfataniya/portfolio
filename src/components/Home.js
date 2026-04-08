import React from "react";

function About() {
  return (
    <section id="about" className="py-5 bg-light">
      <div className="container">
        <div className="row align-items-center">
          {/* Profile Image */}
          <div className="col-md-4 text-center mb-4 mb-md-0">
            <img
              src="https://via.placeholder.com/250"
              alt="Profile"
              className="img-fluid rounded-circle shadow"
            />
          </div>

          {/* About Text */}
          <div className="col-md-8">
            <h1 className="fw-bold">Hi, I’m [Your Name] 👋</h1>
            <p className="lead text-muted">
              I’m a passionate <span className="fw-semibold">[Your Role]</span> who loves building 
              modern web applications and exploring new technologies. 
              My goal is to craft clean, efficient, and user-friendly digital experiences.
            </p>
            <p>
              I specialize in technologies like <strong>React, Node.js, and Python</strong>. 
              When I’m not coding, you’ll find me exploring music, gaming, or traveling ✈️.
            </p>
            <a href="#projects" className="btn btn-dark mt-3">
              View My Projects
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
