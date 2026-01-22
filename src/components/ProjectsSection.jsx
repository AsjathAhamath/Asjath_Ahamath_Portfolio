import React from "react";

export default function ProjectsSection() {
  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce application with product management, shopping cart, and secure payment integration.",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
    },
    {
      title: "Task Management App",
      description:
        "Collaborative task management tool with real-time updates, user authentication, and team features.",
      tags: ["React", "Firebase", "Tailwind CSS"],
    },
    {
      title: "Weather Dashboard",
      description:
        "Real-time weather application with location-based forecasts and interactive maps.",
      tags: ["JavaScript", "API", "Chart.js"],
    },
  ];

  return (
    <section id="projects" className="py-5 bg-light">
      <div className="container">
        <h2 className="display-5 fw-bold text-dark mb-5">Projects</h2>

        <div className="row">
          {projects.map((project, index) => (
            <div key={index} className="col-md-6 col-lg-4 mb-4">
              <div
                className="card h-100 border-0 shadow-sm"
                style={{
                  borderTop: "4px solid #14b8a6",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.transform = "translateY(-5px)";
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0, 0, 0, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow =
                    "0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)";
                }}
              >
                {/* Project thumbnail placeholder */}
                <div
                  style={{
                    height: "200px",
                    background:
                      "linear-gradient(135deg, #c2fce2 0%, #14b8a6 100%)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "3rem",
                  }}
                >
                  💻
                </div>

                {/* Project details */}
                <div className="card-body">
                  <h5 className="card-title fw-bold text-dark">
                    {project.title}
                  </h5>

                  <p className="card-text text-secondary small">
                    {project.description}
                  </p>

                  {/* Tags */}
                  <div className="mb-3">
                    {project.tags.map((tag, idx) => (
                      <span
                        key={idx}
                        className="badge me-2 mb-2"
                        style={{ backgroundColor: "#14b8a6" }}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Actions */}
                  <div className="d-grid gap-2 d-md-flex">
                    <button
                      className="btn btn-sm flex-grow-1"
                      style={{
                        backgroundColor: "#14b8a6",
                        color: "white",
                        border: "none",
                      }}
                    >
                      View Project
                    </button>
                    <button className="btn btn-sm btn-outline-secondary flex-grow-1">
                      Code
                    </button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
