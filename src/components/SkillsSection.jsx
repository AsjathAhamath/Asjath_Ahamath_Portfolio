import React, { useState, useEffect, useRef } from "react";

export default function SkillsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeCategory, setActiveCategory] = useState("all");
  const [scrollPosition, setScrollPosition] = useState(0);
  const sectionRef = useRef(null);
  const scrollRef = useRef(null);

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

  useEffect(() => {
    const scrollContainer = scrollRef.current;
    if (!scrollContainer) return;

    const scroll = () => {
      setScrollPosition((prev) => {
        const maxScroll =
          scrollContainer.scrollWidth - scrollContainer.clientWidth;
        const newPosition = prev + 1;

        if (newPosition >= maxScroll) {
          return 0;
        }
        return newPosition;
      });
    };

    const interval = setInterval(scroll, 30);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollLeft = scrollPosition;
    }
  }, [scrollPosition]);

  const skills = [
    {
      icon: "bi-cup-hot-fill",
      label: "Java",
      category: "language",
      color: "#f89820",
      level: 85,
    },
    {
      icon: "bi-microsoft",
      label: "C#",
      category: "language",
      color: "#68217a",
      level: 80,
    },
    {
      icon: "bi-filetype-py",
      label: "Python",
      category: "language",
      color: "#3776ab",
      level: 90,
    },
    {
      icon: "bi-filetype-js",
      label: "JavaScript",
      category: "language",
      color: "#f7df1e",
      level: 95,
    },
    {
      icon: "bi-filetype-tsx",
      label: "TypeScript",
      category: "language",
      color: "#3178c6",
      level: 85,
    },
    {
      icon: "bi-filetype-html",
      label: "HTML",
      category: "language",
      color: "#e34f26",
      level: 95,
    },
    {
      icon: "bi-filetype-css",
      label: "CSS",
      category: "language",
      color: "#1572b6",
      level: 90,
    },
    {
      icon: "bi-database-fill",
      label: "SQL",
      category: "language",
      color: "#4479a1",
      level: 80,
    },

    {
      icon: "bi-react",
      label: "React",
      category: "framework",
      color: "#61dafb",
      level: 90,
    },
    {
      icon: "bi-filetype-jsx",
      label: "Node.js",
      category: "framework",
      color: "#339933",
      level: 85,
    },
    {
      icon: "bi-lightning-charge-fill",
      label: "Express",
      category: "framework",
      color: "#ffffff",
      level: 80,
    },
    {
      icon: "bi-bootstrap-fill",
      label: "Bootstrap",
      category: "framework",
      color: "#7952b3",
      level: 90,
    },

    {
      icon: "bi-git",
      label: "Git",
      category: "tool",
      color: "#f05032",
      level: 85,
    },
    {
      icon: "bi-box-seam-fill",
      label: "Docker",
      category: "tool",
      color: "#2496ed",
      level: 75,
    },
    {
      icon: "bi-cloud-arrow-up-fill",
      label: "AWS",
      category: "tool",
      color: "#ff9900",
      level: 70,
    },
    {
      icon: "bi-rocket-takeoff-fill",
      label: "Firebase",
      category: "tool",
      color: "#ffca28",
      level: 80,
    },
  ];

  const categories = [
    { id: "all", label: "All Skills", icon: "bi-grid-fill" },
    { id: "language", label: "Languages", icon: "bi-code-slash" },
    { id: "framework", label: "Frameworks", icon: "bi-boxes" },
    { id: "tool", label: "Tools", icon: "bi-tools" },
  ];

  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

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
        
        .skills-section {
          background: #0a0a0a;
          position: relative;
          overflow: hidden;
          padding: 6rem 0;
        }
        
        /* Radial gradient background */
        .radial-background {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at 50% 50%, rgba(0, 255, 157, 0.05) 0%, transparent 50%);
        }
        
        /* Floating particles */
        .particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: #00ff9d;
          border-radius: 50%;
          opacity: 0.3;
          animation: float 10s ease-in-out infinite;
        }
        
        .particle:nth-child(1) { top: 10%; left: 20%; animation-delay: 0s; }
        .particle:nth-child(2) { top: 70%; left: 80%; animation-delay: 2s; }
        .particle:nth-child(3) { top: 40%; left: 60%; animation-delay: 4s; }
        .particle:nth-child(4) { top: 80%; left: 30%; animation-delay: 6s; }
        
        @keyframes float {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-20px) translateX(10px);
          }
          50% {
            transform: translateY(-40px) translateX(-10px);
          }
          75% {
            transform: translateY(-20px) translateX(5px);
          }
        }
        
        .skills-container {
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
        
        /* Category filters */
        .category-filters {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
          opacity: ${isVisible ? 1 : 0};
          transform: translateY(${isVisible ? 0 : 20}px);
          transition: all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s;
        }
        
        .filter-btn {
          padding: 0.75rem 1.5rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #888;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          clip-path: polygon(8px 0, 100% 0, 100% calc(100% - 8px), calc(100% - 8px) 100%, 0 100%, 0 8px);
        }
        
        .filter-btn.active {
          background: #00ff9d;
          border-color: #00ff9d;
          color: #0a0a0a;
        }
        
        .filter-btn:not(.active):hover {
          border-color: #00ff9d;
          color: #00ff9d;
          background: rgba(0, 255, 157, 0.1);
        }
        
        /* Skills grid */
        .skills-grid {
          display: flex;
          gap: 1.5rem;
          overflow-x: hidden;
          padding: 1rem 0;
          margin-bottom: 2rem;
        }
        
        .skills-grid::-webkit-scrollbar {
          display: none;
        }
        
        /* Skill card */
        .skill-card {
          background: rgba(15, 15, 15, 0.8);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 2rem 1.5rem;
          text-align: center;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          position: relative;
          cursor: pointer;
          overflow: hidden;
          opacity: ${isVisible ? 1 : 0};
          transform: translateY(${isVisible ? 0 : 30}px);
          flex-shrink: 0;
          width: 160px;
        }
        
        .skill-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--skill-color);
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        
        .skill-card:hover {
          transform: translateY(-10px);
          border-color: var(--skill-color);
          box-shadow: 0 10px 40px rgba(0, 0, 0, 0.3);
        }
        
        .skill-card:hover::before {
          opacity: 0.1;
        }
        
        .skill-icon-wrapper {
          position: relative;
          z-index: 1;
          margin-bottom: 1rem;
        }
        
        .skill-icon {
          font-size: 3rem;
          color: var(--skill-color);
          transition: all 0.4s ease;
          display: inline-block;
        }
        
        .skill-card:hover .skill-icon {
          transform: scale(1.2) rotateY(180deg);
        }
        
        .skill-label {
          position: relative;
          z-index: 1;
          font-weight: 600;
          color: #fff;
          margin-bottom: 0.75rem;
          font-size: 1rem;
        }
        
        /* Progress bar */
        .skill-progress {
          position: relative;
          z-index: 1;
          height: 4px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 2px;
          overflow: hidden;
          margin-top: 0.5rem;
        }
        
        .skill-progress-bar {
          height: 100%;
          background: var(--skill-color);
          width: 0;
          transition: width 1s ease-out 0.5s;
        }
        
        .skill-card:hover .skill-progress-bar {
          width: var(--skill-level);
        }
        
        @media (max-width: 768px) {
          .skills-grid {
            gap: 1rem;
          }
          
          .skill-card {
            padding: 1.5rem 1rem;
            width: 140px;
          }
          
          .skill-icon {
            font-size: 2.5rem;
          }
          
          .category-filters {
            gap: 0.5rem;
          }
          
          .filter-btn {
            padding: 0.5rem 1rem;
            font-size: 0.875rem;
          }
          
          .skill-card {
            width: 120px;
          }
        }
      `}</style>

      <section id="skills" className="skills-section" ref={sectionRef}>
        <div className="radial-background"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>

        <div className="skills-container">
          {/* Header */}
          <div className="section-header">
            <div className="section-label">Technical Expertise</div>
            <h2 className="section-title">
              Skills & <span className="gradient-text">Technologies</span>
            </h2>
            <p className="section-subtitle">
              A comprehensive toolkit built through continuous learning and
              hands-on experience
            </p>
          </div>

          {/* Category Filters */}
          <div className="category-filters">
            {categories.map((cat) => (
              <button
                key={cat.id}
                className={`filter-btn ${
                  activeCategory === cat.id ? "active" : ""
                }`}
                onClick={() => setActiveCategory(cat.id)}
              >
                <i className={`bi ${cat.icon}`}></i>
                <span>{cat.label}</span>
              </button>
            ))}
          </div>

          {/* Skills Grid */}
          <div className="skills-grid" ref={scrollRef}>
            {[...filteredSkills, ...filteredSkills].map((skill, index) => (
              <div
                key={index}
                className="skill-card"
                style={{
                  "--skill-color": skill.color,
                  "--skill-level": `${skill.level}%`,
                  transitionDelay: `${(index % filteredSkills.length) * 0.05}s`,
                }}
              >
                <div className="skill-icon-wrapper">
                  <i className={`bi ${skill.icon} skill-icon`}></i>
                </div>
                <div className="skill-label">{skill.label}</div>
                <div className="skill-progress">
                  <div className="skill-progress-bar"></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
