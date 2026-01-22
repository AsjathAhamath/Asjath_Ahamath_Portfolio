import React from "react";

export default function SkillsSection() {
  const skills = [
    { icon: "☕", label: "Java" },
    { icon: "🔷", label: "C#" },
    { icon: "🐍", label: "Python" },
    { icon: "📜", label: "JavaScript" },
    { icon: "⚛️", label: "React" },
    { icon: "🌐", label: "HTML/CSS" },
    { icon: "🗄️", label: "SQL" },
    { icon: "📦", label: "Node.js" },
    { icon: "🎨", label: "Bootstrap" },
    { icon: "📊", label: "Git" },
    { icon: "☁️", label: "Cloud Services" },
    { icon: "🐳", label: "Docker" },
  ];

  return (
    <section id="skills" className="py-5 bg-dark text-white">
      <div className="container">
        <h2 className="display-5 fw-bold mb-5">Skills & Technologies</h2>

        <div className="row row-cols-2 row-cols-sm-3 row-cols-md-4 row-cols-lg-6 g-4 mb-5">
          {skills.map((skill, index) => (
            <div key={index} className="col">
              <div
                className="card bg-secondary border-secondary text-center p-4 h-100"
                style={{
                  transition: "all 0.3s ease",
                  borderRadius: "8px",
                  cursor: "pointer",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.borderColor = "#14b8a6";
                  e.currentTarget.style.backgroundColor = "#495057";
                  e.currentTarget.style.transform = "scale(1.05)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.borderColor = "#6c757d";
                  e.currentTarget.style.backgroundColor = "#6c757d";
                  e.currentTarget.style.transform = "scale(1)";
                }}
              >
                <div style={{ fontSize: "2rem", marginBottom: "0.5rem" }}>
                  {skill.icon}
                </div>
                <p className="text-white fw-semibold small mb-0">
                  {skill.label}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Skill categories summary */}
        <div className="row g-4">
          <div className="col-md-6 col-lg-4">
            <div
              className="card bg-secondary border-0 text-white p-4"
              style={{ borderLeft: "4px solid #14b8a6" }}
            >
              <h5 className="fw-bold mb-3" style={{ color: "#14b8a6" }}>
                Languages
              </h5>
              <p className="text-light">
                Java, C#, Python, JavaScript, TypeScript, HTML, CSS, SQL
              </p>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div
              className="card bg-secondary border-0 text-white p-4"
              style={{ borderLeft: "4px solid #14b8a6" }}
            >
              <h5 className="fw-bold mb-3" style={{ color: "#14b8a6" }}>
                Frameworks
              </h5>
              <p className="text-light">
                React, Node.js, Express, Bootstrap, jQuery
              </p>
            </div>
          </div>
          <div className="col-md-6 col-lg-4">
            <div
              className="card bg-secondary border-0 text-white p-4"
              style={{ borderLeft: "4px solid #14b8a6" }}
            >
              <h5 className="fw-bold mb-3" style={{ color: "#14b8a6" }}>
                Tools
              </h5>
              <p className="text-light">
                Git, Docker, VS Code, MySQL, PostgreSQL, Firebase
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
