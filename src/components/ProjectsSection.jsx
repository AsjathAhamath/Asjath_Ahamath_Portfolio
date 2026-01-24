import React, { useState, useEffect, useRef } from "react";

export default function ProjectsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const sectionRef = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const projects = [
    {
      title: "E-Commerce Platform",
      description:
        "Full-stack e-commerce application with product management, shopping cart, and secure payment integration.",
      tags: ["React", "Node.js", "MongoDB", "Stripe"],
      gradient: "linear-gradient(135deg, #667eea 0%, #764ba2 100%)",
      icon: "bi-cart-fill",
      color: "#667eea",
    },
    {
      title: "Task Management App",
      description:
        "Collaborative task management tool with real-time updates, user authentication, and team features.",
      tags: ["React", "Firebase", "Tailwind CSS"],
      gradient: "linear-gradient(135deg, #f093fb 0%, #f5576c 100%)",
      icon: "bi-list-check",
      color: "#f093fb",
    },
    {
      title: "Weather Dashboard",
      description:
        "Real-time weather application with location-based forecasts and interactive maps.",
      tags: ["JavaScript", "API", "Chart.js"],
      gradient: "linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)",
      icon: "bi-cloud-sun-fill",
      color: "#4facfe",
    },
  ];

  return (
    <>
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.0/font/bootstrap-icons.css"
        rel="stylesheet"
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&family=Inter:wght@300;400;500;600&display=swap');
        
        .projects-section {
          background: #0a0a0a;
          position: relative;
          overflow: hidden;
          padding: 6rem 0;
        }
        
        /* Animated mesh background */
        .mesh-background {
          position: absolute;
          inset: 0;
          background-image: 
            radial-gradient(at 40% 20%, rgba(102, 126, 234, 0.1) 0px, transparent 50%),
            radial-gradient(at 80% 0%, rgba(240, 147, 251, 0.1) 0px, transparent 50%),
            radial-gradient(at 0% 50%, rgba(79, 172, 254, 0.1) 0px, transparent 50%),
            radial-gradient(at 80% 50%, rgba(0, 255, 157, 0.1) 0px, transparent 50%),
            radial-gradient(at 0% 100%, rgba(118, 75, 162, 0.1) 0px, transparent 50%),
            radial-gradient(at 80% 100%, rgba(0, 184, 255, 0.1) 0px, transparent 50%);
          animation: meshMove 20s ease-in-out infinite;
        }
        
        @keyframes meshMove {
          0%, 100% {
            transform: scale(1) translate(0, 0);
          }
          33% {
            transform: scale(1.1) translate(2%, 2%);
          }
          66% {
            transform: scale(0.9) translate(-2%, 1%);
          }
        }
        
        .projects-container {
          position: relative;
          z-index: 2;
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        
        /* Header */
        .section-header {
          margin-bottom: 4rem;
          opacity: ${isVisible ? 1 : 0};
          transform: translateY(${isVisible ? 0 : 30}px);
          transition: all 1s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .section-label {
          display: inline-block;
          color: #00ff9d;
          font-size: 0.875rem;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 1rem;
          position: relative;
          padding-left: 2rem;
        }
        
        .section-label::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 1.5rem;
          height: 2px;
          background: #00ff9d;
        }
        
        .section-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(2.5rem, 5vw, 4rem);
          font-weight: 700;
          color: #fff;
          margin-bottom: 1rem;
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .section-subtitle {
          font-size: 1.125rem;
          color: #888;
          max-width: 600px;
        }
        
        /* Projects grid */
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
        }
        
        /* Project card */
        .project-card {
          background: rgba(15, 15, 15, 0.8);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 0;
          overflow: hidden;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          opacity: ${isVisible ? 1 : 0};
          transform: translateY(${isVisible ? 0 : 50}px);
          clip-path: polygon(
            0 0,
            calc(100% - 30px) 0,
            100% 30px,
            100% 100%,
            30px 100%,
            0 calc(100% - 30px)
          );
        }
        
        .project-card:nth-child(1) {
          transition-delay: 0.1s;
        }
        
        .project-card:nth-child(2) {
          transition-delay: 0.2s;
        }
        
        .project-card:nth-child(3) {
          transition-delay: 0.3s;
        }
        
        .project-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--project-gradient);
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: 0;
        }
        
        .project-card:hover {
          transform: translateY(-10px);
          border-color: var(--project-color);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        }
        
        .project-card:hover::before {
          opacity: 0.1;
        }
        
        /* Image section */
        .project-image {
          position: relative;
          height: 250px;
          background: var(--project-gradient);
          overflow: hidden;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        
        .project-image::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(10, 10, 10, 0.3);
          transition: background 0.4s ease;
        }
        
        .project-card:hover .project-image::after {
          background: rgba(10, 10, 10, 0);
        }
        
        .project-icon {
          font-size: 5rem;
          color: rgba(255, 255, 255, 0.9);
          position: relative;
          z-index: 1;
          transition: all 0.4s ease;
        }
        
        .project-card:hover .project-icon {
          transform: scale(1.2) rotate(5deg);
        }
        
        /* Overlay on hover */
        .project-overlay {
          position: absolute;
          inset: 0;
          background: rgba(10, 10, 10, 0.95);
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 1rem;
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: 2;
        }
        
        .project-card:hover .project-overlay {
          opacity: 1;
        }
        
        .overlay-btn {
          padding: 0.75rem 1.5rem;
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(255, 255, 255, 0.3);
          color: #fff;
          font-weight: 600;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
          backdrop-filter: blur(10px);
          cursor: pointer;
        }
        
        .overlay-btn:hover {
          background: var(--project-color);
          border-color: var(--project-color);
          transform: translateY(-2px);
        }
        
        /* Content section */
        .project-content {
          padding: 2rem;
          position: relative;
          z-index: 1;
        }
        
        .project-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 1rem;
          display: flex;
          align-items: center;
          gap: 0.75rem;
        }
        
        .title-accent {
          width: 4px;
          height: 24px;
          background: var(--project-color);
        }
        
        .project-description {
          color: #aaa;
          line-height: 1.7;
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
        }
        
        /* Tags */
        .tags-container {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 1.5rem;
        }
        
        .tag {
          padding: 0.4rem 0.9rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #ccc;
          font-size: 0.85rem;
          font-weight: 500;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .tag::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: var(--project-color);
          transition: left 0.3s ease;
          opacity: 0.2;
        }
        
        .tag:hover {
          border-color: var(--project-color);
          color: var(--project-color);
        }
        
        .tag:hover::before {
          left: 0;
        }
        
        /* Action buttons */
        .project-actions {
          display: flex;
          gap: 1rem;
        }
        
        .action-btn {
          flex: 1;
          padding: 0.75rem;
          background: transparent;
          border: 1px solid rgba(255, 255, 255, 0.2);
          color: #fff;
          font-weight: 600;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
          gap: 0.5rem;
          text-decoration: none;
        }
        
        .action-btn-primary {
          background: var(--project-color);
          border-color: var(--project-color);
        }
        
        .action-btn-primary:hover {
          background: transparent;
          box-shadow: 0 0 20px var(--project-color);
        }
        
        .action-btn-secondary:hover {
          border-color: var(--project-color);
          color: var(--project-color);
        }
        
        /* Corner accents */
        .corner-accent {
          position: absolute;
          width: 30px;
          height: 30px;
          border: 2px solid var(--project-color);
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        
        .corner-top-left {
          top: -1px;
          left: -1px;
          border-right: none;
          border-bottom: none;
        }
        
        .corner-bottom-right {
          bottom: -1px;
          right: -1px;
          border-left: none;
          border-top: none;
        }
        
        .project-card:hover .corner-accent {
          opacity: 1;
        }
        
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          
          .project-image {
            height: 200px;
          }
          
          .project-icon {
            font-size: 4rem;
          }
          
          .section-title {
            font-size: 2.5rem;
          }
        }
        
        @media (max-width: 576px) {
          .projects-section {
            padding: 4rem 0;
          }
          
          .project-content {
            padding: 1.5rem;
          }
        }
      `}</style>

      <section id="projects" className="projects-section" ref={sectionRef}>
        <div className="mesh-background"></div>

        <div className="projects-container">
          {/* Header */}
          <div className="section-header">
            <div className="section-label">Portfolio Showcase</div>
            <h2 className="section-title">
              Featured <span className="gradient-text">Projects</span>
            </h2>
            <p className="section-subtitle">
              A collection of my recent work showcasing creativity, technical
              skills, and problem-solving abilities
            </p>
          </div>

          {/* Projects Grid */}
          <div className="projects-grid">
            {projects.map((project, index) => (
              <div
                key={index}
                className="project-card"
                style={{
                  "--project-gradient": project.gradient,
                  "--project-color": project.color,
                }}
                onMouseEnter={() => setHoveredIndex(index)}
                onMouseLeave={() => setHoveredIndex(null)}
              >
                <div className="corner-accent corner-top-left"></div>
                <div className="corner-accent corner-bottom-right"></div>

                {/* Image Section */}
                <div className="project-image">
                  <i className={`bi ${project.icon} project-icon`}></i>

                  <div className="project-overlay">
                    <a href="#view" className="overlay-btn">
                      <i className="bi bi-eye"></i>
                      <span>View Live</span>
                    </a>
                    <a href="#code" className="overlay-btn">
                      <i className="bi bi-github"></i>
                      <span>Source</span>
                    </a>
                  </div>
                </div>

                {/* Content Section */}
                <div className="project-content">
                  <h3 className="project-title">
                    <div className="title-accent"></div>
                    {project.title}
                  </h3>

                  <p className="project-description">{project.description}</p>

                  <div className="tags-container">
                    {project.tags.map((tag, idx) => (
                      <span key={idx} className="tag">
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="project-actions">
                    <a href="#view" className="action-btn action-btn-primary">
                      <i className="bi bi-box-arrow-up-right"></i>
                      <span>View Project</span>
                    </a>
                    <a href="#code" className="action-btn action-btn-secondary">
                      <i className="bi bi-code-slash"></i>
                      <span>Code</span>
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
