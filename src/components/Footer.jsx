import React from "react";

export default function Footer() {
  return (
    <footer className="bg-dark text-white py-5">
      <div className="container">
        <div className="row mb-4">
          {/* Brand */}
          <div className="col-md-4 mb-4 mb-md-0">
            <h5 className="fw-bold" style={{ color: "#14b8a6" }}>
              Asjath
            </h5>
            <p className="text-muted mt-2">
              Software Engineering undergraduate passionate about building
              exceptional digital experiences.
            </p>
          </div>

          {/* Quick Links */}
          <div className="col-md-4 mb-4 mb-md-0">
            <h6 className="fw-bold text-white">Quick Links</h6>
            <ul className="list-unstyled mt-3">
              <li>
                <a
                  href="#about"
                  className="text-muted text-decoration-none"
                  style={{
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#14b8a6";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#6c757d";
                  }}
                >
                  About
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="text-muted text-decoration-none"
                  style={{
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#14b8a6";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#6c757d";
                  }}
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  className="text-muted text-decoration-none"
                  style={{
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#14b8a6";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#6c757d";
                  }}
                >
                  Skills
                </a>
              </li>
              <li>
                <a
                  href="#contact"
                  className="text-muted text-decoration-none"
                  style={{
                    transition: "color 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.color = "#14b8a6";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.color = "#6c757d";
                  }}
                >
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Social Links */}
          <div className="col-md-4">
            <h6 className="fw-bold text-white">Connect</h6>
            <div className="mt-3">
              <a
                href="https://github.com"
                className="btn btn-sm me-2"
                style={{
                  backgroundColor: "#14b8a6",
                  border: "none",
                  color: "white",
                }}
              >
                GitHub
              </a>
              <a
                href="https://linkedin.com"
                className="btn btn-sm me-2"
                style={{
                  backgroundColor: "#14b8a6",
                  border: "none",
                  color: "white",
                }}
              >
                LinkedIn
              </a>
              <a
                href="mailto:asjath@example.com"
                className="btn btn-sm"
                style={{
                  backgroundColor: "#14b8a6",
                  border: "none",
                  color: "white",
                }}
              >
                Email
              </a>
            </div>
          </div>
        </div>

        {/* Divider */}
        <hr className="my-4" style={{ borderColor: "#495057" }} />

        {/* Footer Bottom */}
        <div className="row align-items-center">
          <div className="col-md-6">
            <p className="text-muted mb-0 small">
              &copy; 2024 Asjath Ahamath. All rights reserved.
            </p>
          </div>
          <div className="col-md-6 text-md-end">
            <p className="text-muted mb-0 small">
              Designed and built with{" "}
              <span style={{ color: "#14b8a6" }}>❤️</span>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
