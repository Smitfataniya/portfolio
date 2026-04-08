import React from "react";

function Project() {
  const projects = [
    {
      title: "Portfolio Website",
      description:
        "A personal portfolio built using React, Bootstrap, and React Router to showcase my skills and projects.",
      tech: "React, Bootstrap, JavaScript",
      link: "./showcase.jsx",
    },
    {
      title: "E-Commerce Backend",
      description:
        "An API built with PHP and MySQL to handle authentication, product management, and orders.",
      tech: "PHP, MySQL, REST API",
    },
    {
      title: "Study Material Hub",
      description:
        "A full-stack app for storing and sharing study materials, with file upload and search functionality.",
      tech: "HTML, CSS, JavaScript, PHP, MySQL",
    },

    {
      title: "Hotel Booking System",
      description:
        "A full-stack app for managing hotel bookings, with user authentication and admin panel.",
      tech: "HTML, CSS, JavaScript, PHP, MySQL",
    },
  ];

  return (
    <section
      id="projects"
      className="py-5 min-vh-100 text-light"
      style={{ backgroundColor: "#0d1117" }}
    >
      <div className="container">
        <h2 className="text-center fw-bold mb-5">
          🚀 My <span className="text-info">Projects</span>
        </h2>
        <div className="row g-4">
          {projects.map((project, index) => (
            <div className="col-md-4" key={index}>
              <div
                className="card h-100 shadow-lg border-0"
                style={{ backgroundColor: "#161b22", color: "#c9d1d9" }}
              >
                <div className="card-body d-flex flex-column">
                  <h5 className="card-title fw-bold text-white">
                    {project.title}
                  </h5>
                  <p className="card-text" style={{ color: "#8b949e" }}>
                    {project.description}
                  </p>
                  <p className="mt-auto">
                    <strong className="text-info">Tech:</strong> {project.tech}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Project;
