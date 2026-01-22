import React from "react";
import profileImage from "../assets/Pic01.png";

export default function HeroSection() {
  return (
    <section
      id="home"
      className="py-5 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #f5f7fa 0%, #e8ecf1 100%)",
        minHeight: "100vh",
      }}
    >
      <div className="container">
        <div className="row align-items-center">
          {/* Left Side - Social Media */}
          <div className="col-lg-2 col-md-3 mb-4 mb-lg-0">
            <div className="d-flex flex-column gap-3">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-secondary d-flex align-items-center justify-content-center"
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#14b8a6";
                  e.currentTarget.style.borderColor = "#14b8a6";
                  e.currentTarget.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.borderColor = "#6c757d";
                  e.currentTarget.style.color = "#6c757d";
                }}
              >
                <i className="bi bi-github fs-5"></i>
              </a>

              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-secondary d-flex align-items-center justify-content-center"
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#14b8a6";
                  e.currentTarget.style.borderColor = "#14b8a6";
                  e.currentTarget.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.borderColor = "#6c757d";
                  e.currentTarget.style.color = "#6c757d";
                }}
              >
                <i className="bi bi-linkedin fs-5"></i>
              </a>

              <a
                href="mailto:asjath@example.com"
                className="btn btn-outline-secondary d-flex align-items-center justify-content-center"
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#14b8a6";
                  e.currentTarget.style.borderColor = "#14b8a6";
                  e.currentTarget.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.borderColor = "#6c757d";
                  e.currentTarget.style.color = "#6c757d";
                }}
              >
                <i className="bi bi-envelope fs-5"></i>
              </a>

              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-secondary d-flex align-items-center justify-content-center"
                style={{
                  width: "50px",
                  height: "50px",
                  borderRadius: "50%",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = "#14b8a6";
                  e.currentTarget.style.borderColor = "#14b8a6";
                  e.currentTarget.style.color = "white";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = "transparent";
                  e.currentTarget.style.borderColor = "#6c757d";
                  e.currentTarget.style.color = "#6c757d";
                }}
              >
                <i className="bi bi-twitter fs-5"></i>
              </a>
            </div>
          </div>

          {/* Center - Portrait with Brush Background Shape */}
          <div className="col-lg-4 col-md-3 mb-4 mb-lg-0 text-center">
            <div
              className="position-relative mx-auto"
              style={{ width: "280px", height: "280px" }}
            >
              {/* Brush Shape Background */}
              <div
                className="position-absolute top-50 start-50 translate-middle"
                style={{
                  width: "340px",
                  height: "340px",
                  background:
                    "linear-gradient(135deg, rgba(20, 184, 166, 0.15) 0%, rgba(13, 148, 136, 0.2) 100%)",
                  borderRadius: "30% 70% 70% 30% / 30% 30% 70% 70%",
                  filter: "blur(2px)",
                }}
              ></div>

              {/* Profile Image */}
              <div
                className="position-relative rounded-circle mx-auto overflow-hidden"
                style={{
                  width: "280px",
                  height: "280px",
                  boxShadow:
                    "0 20px 50px rgba(20, 184, 166, 0.3), 0 0 0 6px white",
                  border: "6px solid white",
                  zIndex: "2",
                }}
              >
                <img
                  src={profileImage}
                  alt="Asjath Ahamath - Software Engineering Undergraduate"
                  className="w-100 h-100"
                  style={{ objectFit: "cover" }}
                />
              </div>
            </div>
          </div>

          {/* Right Side - Hero Content */}
          <div className="col-lg-6 col-md-6">
            <div>
              {/* Greeting */}
              <p
                className="text-muted mb-2"
                style={{ fontSize: "0.95rem", letterSpacing: "1px" }}
              >
                Hello, I'm
              </p>

              {/* Name - Main Title */}
              <h1
                className="display-4 fw-bold text-dark mb-2"
                style={{ letterSpacing: "-1px" }}
              >
                Asjath Ahamath
              </h1>

              {/* Degree - Academic Status */}
              <h2 className="h4 text-secondary mb-2 fw-semibold">
                BEng Software Engineering
              </h2>

              {/* Role - Current Position */}
              <p className="lead text-secondary fw-normal mb-4">
                Intern Software Engineer
              </p>

              {/* Professional Summary */}
              <p
                className="text-secondary mb-4"
                style={{
                  fontSize: "1.05rem",
                  lineHeight: "1.7",
                  letterSpacing: "0.3px",
                }}
              >
                Passionate about building exceptional digital experiences and
                solving real-world problems through code. Hands-on experience
                with modern web technologies and a keen eye for clean,
                maintainable solutions.
              </p>

              {/* Call-to-Action Buttons */}
              <div className="d-flex gap-3 flex-wrap mt-4">
                <a
                  href="#contact"
                  className="btn btn-lg fw-semibold text-white"
                  style={{
                    backgroundColor: "#14b8a6",
                    border: "none",
                    padding: "12px 32px",
                    boxShadow: "0 4px 12px rgba(20, 184, 166, 0.3)",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.backgroundColor = "#0d9488";
                    e.currentTarget.style.boxShadow =
                      "0 6px 16px rgba(20, 184, 166, 0.4)";
                    e.currentTarget.style.transform = "translateY(-2px)";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.backgroundColor = "#14b8a6";
                    e.currentTarget.style.boxShadow =
                      "0 4px 12px rgba(20, 184, 166, 0.3)";
                    e.currentTarget.style.transform = "translateY(0)";
                  }}
                >
                  Get In Touch
                </a>
                <a
                  href="#projects"
                  className="btn btn-lg fw-semibold"
                  style={{
                    border: "2px solid #6c757d",
                    color: "#212529",
                    padding: "10px 30px",
                    transition: "all 0.3s ease",
                  }}
                  onMouseEnter={(e) => {
                    e.currentTarget.style.borderColor = "#14b8a6";
                    e.currentTarget.style.color = "#14b8a6";
                  }}
                  onMouseLeave={(e) => {
                    e.currentTarget.style.borderColor = "#6c757d";
                    e.currentTarget.style.color = "#212529";
                  }}
                >
                  View My Work
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
