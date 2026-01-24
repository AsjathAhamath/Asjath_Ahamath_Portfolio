import React, { useState, useEffect, useRef } from "react";

export default function EducationSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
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

  const education = [
    {
      year: "2022 - Present",
      degree: "BEng Software Engineer",
      institute: "University Name",
      status: "Currently Pursuing",
      description:
        "Focusing on advanced software development, algorithms, and system design. Building practical skills through projects and collaborative work.",
      highlights: [
        "Software Architecture",
        "Cloud Computing",
        "Agile Development",
      ],
      icon: "bi-mortarboard-fill",
      color: "#00ff9d",
    },
    {
      year: "2020 - 2022",
      degree: "HND Computing",
      institute: "College Name",
      status: "Completed",
      description:
        "Developed foundational knowledge in programming, databases, and web technologies. Completed multiple real-world projects.",
      highlights: ["Web Development", "Database Design", "System Analysis"],
      icon: "bi-pc-display",
      color: "#00b8ff",
    },
    {
      year: "2018 - 2020",
      degree: "NVQ Graphic Design",
      institute: "Institute Name",
      status: "Completed",
      description:
        "Gained expertise in visual communication, UI/UX principles, and creative problem-solving that complements technical skills.",
      highlights: ["UI/UX Design", "Visual Communication", "Creative Tools"],
      icon: "bi-palette-fill",
      color: "#ff6b9d",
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
        
        .education-section {
          background: #0a0a0a;
          position: relative;
          overflow: hidden;
          padding: 6rem 0;
        }
        
        /* Grid background */
        .grid-bg {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(0, 255, 157, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 157, 0.02) 1px, transparent 1px);
          background-size: 40px 40px;
          animation: gridScroll 30s linear infinite;
        }
        
        @keyframes gridScroll {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(40px, 40px);
          }
        }
        
        /* Glowing accent */
        .glow-accent {
          position: absolute;
          width: 600px;
          height: 600px;
          background: radial-gradient(circle, rgba(0, 255, 157, 0.1) 0%, transparent 70%);
          top: 50%;
          left: 50%;
          transform: translate(-50%, -50%);
          pointer-events: none;
          animation: pulse 4s ease-in-out infinite;
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 0.5;
            transform: translate(-50%, -50%) scale(1);
          }
          50% {
            opacity: 0.8;
            transform: translate(-50%, -50%) scale(1.1);
          }
        }
        
        .education-container {
          position: relative;
          z-index: 2;
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        
        /* Header */
        .section-header {
          text-align: center;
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
          margin: 0 auto;
        }
        
        /* Timeline */
        .timeline-wrapper {
          max-width: 1000px;
          margin: 0 auto;
          position: relative;
        }
        
        /* Vertical line */
        .timeline-line {
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 2px;
          background: linear-gradient(180deg, 
            transparent 0%,
            rgba(0, 255, 157, 0.3) 10%,
            rgba(0, 255, 157, 0.3) 90%,
            transparent 100%
          );
          transform: translateX(-50%);
        }
        
        .timeline-item {
          position: relative;
          margin-bottom: 4rem;
          opacity: ${isVisible ? 1 : 0};
          transition: all 0.8s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .timeline-item:nth-child(1) {
          transition-delay: 0.2s;
        }
        
        .timeline-item:nth-child(2) {
          transition-delay: 0.4s;
        }
        
        .timeline-item:nth-child(3) {
          transition-delay: 0.6s;
        }
        
        /* Alternating layout */
        .timeline-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
        }
        
        .timeline-item:nth-child(odd) .timeline-content {
          direction: rtl;
        }
        
        .timeline-item:nth-child(odd) .card-content {
          direction: ltr;
        }
        
        /* Center dot */
        .timeline-dot-wrapper {
          position: absolute;
          left: 50%;
          top: 50%;
          transform: translate(-50%, -50%);
          z-index: 10;
        }
        
        .timeline-dot {
          width: 50px;
          height: 50px;
          background: #0a0a0a;
          border: 3px solid;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 1.5rem;
          transition: all 0.3s ease;
          cursor: pointer;
        }
        
        .timeline-item:hover .timeline-dot {
          transform: scale(1.2);
          box-shadow: 0 0 30px currentColor;
        }
        
        /* Education card */
        .education-card {
          background: rgba(15, 15, 15, 0.8);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 2rem;
          position: relative;
          transition: all 0.4s ease;
          clip-path: polygon(
            0 0,
            calc(100% - 20px) 0,
            100% 20px,
            100% 100%,
            0 100%
          );
        }
        
        .timeline-item:nth-child(odd) .education-card {
          clip-path: polygon(
            20px 0,
            100% 0,
            100% 100%,
            0 100%,
            0 20px
          );
        }
        
        .education-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, var(--card-color) 0%, transparent 100%);
          opacity: 0;
          transition: opacity 0.4s ease;
          clip-path: inherit;
        }
        
        .timeline-item:hover .education-card {
          border-color: var(--card-color);
          transform: translateY(-5px);
        }
        
        .timeline-item:hover .education-card::before {
          opacity: 0.05;
        }
        
        .card-content {
          position: relative;
          z-index: 1;
        }
        
        .card-header {
          display: flex;
          justify-content: space-between;
          align-items: start;
          margin-bottom: 1rem;
          gap: 1rem;
        }
        
        .degree-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #fff;
          margin: 0;
        }
        
        .year-badge {
          padding: 0.5rem 1rem;
          background: rgba(0, 255, 157, 0.1);
          border: 1px solid var(--card-color);
          color: var(--card-color);
          font-size: 0.875rem;
          font-weight: 600;
          white-space: nowrap;
          clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
        }
        
        .institute-name {
          color: #888;
          font-size: 1rem;
          margin-bottom: 0.5rem;
        }
        
        .status-badge {
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.25rem 0.75rem;
          background: rgba(0, 255, 157, 0.1);
          border: 1px solid rgba(0, 255, 157, 0.3);
          border-radius: 20px;
          color: #00ff9d;
          font-size: 0.875rem;
          font-weight: 500;
          margin-bottom: 1rem;
        }
        
        .status-dot {
          width: 6px;
          height: 6px;
          background: #00ff9d;
          border-radius: 50%;
          animation: statusPulse 2s ease-in-out infinite;
        }
        
        @keyframes statusPulse {
          0%, 100% {
            opacity: 1;
          }
          50% {
            opacity: 0.3;
          }
        }
        
        .description {
          color: #aaa;
          line-height: 1.7;
          margin-bottom: 1.5rem;
        }
        
        .highlights {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        
        .highlight-tag {
          padding: 0.4rem 0.8rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #ccc;
          font-size: 0.875rem;
          border-radius: 4px;
          transition: all 0.3s ease;
        }
        
        .highlight-tag:hover {
          background: rgba(255, 255, 255, 0.1);
          border-color: var(--card-color);
          color: var(--card-color);
        }
        
        /* Empty space for alternating layout */
        .empty-space {
          opacity: 0;
        }
        
        @media (max-width: 992px) {
          .timeline-line {
            left: 2rem;
          }
          
          .timeline-content {
            grid-template-columns: 1fr;
            gap: 0;
            padding-left: 5rem;
          }
          
          .timeline-item:nth-child(even) .timeline-content {
            direction: ltr;
          }
          
          .timeline-dot-wrapper {
            left: 2rem;
          }
          
          .empty-space {
            display: none;
          }
          
          .education-card {
            clip-path: polygon(
              0 0,
              calc(100% - 20px) 0,
              100% 20px,
              100% 100%,
              0 100%
            );
          }
        }
        
        @media (max-width: 576px) {
          .education-section {
            padding: 4rem 0;
          }
          
          .timeline-content {
            padding-left: 4rem;
          }
          
          .timeline-line,
          .timeline-dot-wrapper {
            left: 1.5rem;
          }
          
          .timeline-dot {
            width: 40px;
            height: 40px;
            font-size: 1.25rem;
          }
          
          .education-card {
            padding: 1.5rem;
          }
          
          .degree-title {
            font-size: 1.25rem;
          }
          
          .card-header {
            flex-direction: column;
            align-items: start;
          }
        }
      `}</style>

      <section id="education" className="education-section" ref={sectionRef}>
        <div className="grid-bg"></div>
        <div className="glow-accent"></div>

        <div className="education-container">
          {/* Header */}
          <div className="section-header">
            <div className="section-label">Academic Journey</div>
            <h2 className="section-title">
              My <span className="gradient-text">Education</span>
            </h2>
            <p className="section-subtitle">
              A continuous journey of learning and growth, building a strong
              foundation in technology and design
            </p>
          </div>

          {/* Timeline */}
          <div className="timeline-wrapper">
            <div className="timeline-line"></div>

            {education.map((item, index) => (
              <div
                key={index}
                className="timeline-item"
                style={{
                  "--card-color": item.color,
                  transform: isVisible ? "translateY(0)" : "translateY(50px)",
                }}
              >
                <div className="timeline-content">
                  {index % 2 === 1 ? (
                    <>
                      <div className="education-card">
                        <div className="card-content">
                          <div className="card-header">
                            <h3 className="degree-title">{item.degree}</h3>
                            <div className="year-badge">{item.year}</div>
                          </div>

                          <p className="institute-name">
                            <i className="bi bi-building me-2"></i>
                            {item.institute}
                          </p>

                          <div className="status-badge">
                            <span className="status-dot"></span>
                            {item.status}
                          </div>

                          <p className="description">{item.description}</p>

                          <div className="highlights">
                            {item.highlights.map((highlight, idx) => (
                              <span key={idx} className="highlight-tag">
                                {highlight}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="empty-space"></div>
                    </>
                  ) : (
                    <>
                      <div className="empty-space"></div>
                      <div className="education-card">
                        <div className="card-content">
                          <div className="card-header">
                            <h3 className="degree-title">{item.degree}</h3>
                            <div className="year-badge">{item.year}</div>
                          </div>

                          <p className="institute-name">
                            <i className="bi bi-building me-2"></i>
                            {item.institute}
                          </p>

                          <div className="status-badge">
                            <span className="status-dot"></span>
                            {item.status}
                          </div>

                          <p className="description">{item.description}</p>

                          <div className="highlights">
                            {item.highlights.map((highlight, idx) => (
                              <span key={idx} className="highlight-tag">
                                {highlight}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </>
                  )}
                </div>

                <div className="timeline-dot-wrapper">
                  <div
                    className="timeline-dot"
                    style={{
                      borderColor: item.color,
                      color: item.color,
                    }}
                  >
                    <i className={`bi ${item.icon}`}></i>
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
