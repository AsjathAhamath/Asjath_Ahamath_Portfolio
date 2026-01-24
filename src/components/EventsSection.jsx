import React, { useState, useEffect, useRef } from "react";

export default function EventsSection() {
  const [isVisible, setIsVisible] = useState(false);
  const [activeFilter, setActiveFilter] = useState("all");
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

  const events = [
    {
      title: "Tech Conference 2024",
      category: "Conference",
      date: "March 2024",
      description:
        "Attended leading tech conference with talks on modern development practices and emerging technologies.",
      icon: "bi-megaphone-fill",
      color: "#00ff9d",
      gradient: "linear-gradient(135deg, #00ff9d 0%, #00d4aa 100%)",
    },
    {
      title: "Hackathon Winner",
      category: "Hackathon",
      date: "January 2024",
      description:
        "Built an innovative solution and placed top 3 in a 24-hour hackathon with a team of developers.",
      icon: "bi-trophy-fill",
      color: "#ffd93d",
      gradient: "linear-gradient(135deg, #ffd93d 0%, #ffb800 100%)",
    },
    {
      title: "Web Development Workshop",
      category: "Workshop",
      date: "December 2023",
      description:
        "Completed intensive workshop on advanced React patterns and performance optimization techniques.",
      icon: "bi-book-fill",
      color: "#00b8ff",
      gradient: "linear-gradient(135deg, #00b8ff 0%, #0091ff 100%)",
    },
    {
      title: "Open Source Contribution",
      category: "Achievement",
      date: "November 2023",
      description:
        "Made significant contributions to popular open-source projects, improving documentation and features.",
      icon: "bi-github",
      color: "#ff6b9d",
      gradient: "linear-gradient(135deg, #ff6b9d 0%, #f54287 100%)",
    },
    {
      title: "Code Sprint Challenge",
      category: "Competition",
      date: "October 2023",
      description:
        "Participated in competitive programming challenge, solving complex algorithms under time constraints.",
      icon: "bi-lightning-charge-fill",
      color: "#a78bfa",
      gradient: "linear-gradient(135deg, #a78bfa 0%, #8b5cf6 100%)",
    },
    {
      title: "AI/ML Bootcamp",
      category: "Workshop",
      date: "September 2023",
      description:
        "Attended comprehensive bootcamp covering machine learning fundamentals and practical AI applications.",
      icon: "bi-robot",
      color: "#fb923c",
      gradient: "linear-gradient(135deg, #fb923c 0%, #f97316 100%)",
    },
  ];

  const categories = [
    "all",
    "Conference",
    "Hackathon",
    "Workshop",
    "Achievement",
    "Competition",
  ];

  const filteredEvents =
    activeFilter === "all"
      ? events
      : events.filter((event) => event.category === activeFilter);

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
        
        .events-section {
          background: #0a0a0a;
          position: relative;
          overflow: hidden;
          padding: 6rem 0;
        }
        
        /* Diagonal lines background */
        .diagonal-bg {
          position: absolute;
          inset: 0;
          background-image: 
            repeating-linear-gradient(
              45deg,
              transparent,
              transparent 50px,
              rgba(0, 255, 157, 0.02) 50px,
              rgba(0, 255, 157, 0.02) 51px
            );
        }
        
        /* Glowing orbs */
        .glow-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(100px);
          opacity: 0.3;
          animation: float 15s ease-in-out infinite;
        }
        
        .orb-1 {
          width: 400px;
          height: 400px;
          background: radial-gradient(circle, rgba(0, 255, 157, 0.4) 0%, transparent 70%);
          top: 10%;
          left: 10%;
        }
        
        .orb-2 {
          width: 300px;
          height: 300px;
          background: radial-gradient(circle, rgba(0, 184, 255, 0.4) 0%, transparent 70%);
          bottom: 10%;
          right: 10%;
          animation-delay: 5s;
        }
        
        @keyframes float {
          0%, 100% {
            transform: translate(0, 0);
          }
          33% {
            transform: translate(30px, -30px);
          }
          66% {
            transform: translate(-30px, 30px);
          }
        }
        
        .events-container {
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
        
        /* Filters */
        .filter-pills {
          display: flex;
          justify-content: center;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
          opacity: ${isVisible ? 1 : 0};
          transform: translateY(${isVisible ? 0 : 20}px);
          transition: all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s;
        }
        
        .filter-pill {
          padding: 0.6rem 1.5rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 30px;
          color: #888;
          font-weight: 500;
          font-size: 0.9rem;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .filter-pill.active {
          background: #00ff9d;
          border-color: #00ff9d;
          color: #0a0a0a;
        }
        
        .filter-pill:not(.active):hover {
          border-color: #00ff9d;
          color: #00ff9d;
          background: rgba(0, 255, 157, 0.1);
        }
        
        /* Events Grid */
        .events-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(350px, 1fr));
          gap: 2rem;
        }
        
        /* Event Card */
        .event-card {
          background: rgba(15, 15, 15, 0.8);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 2.5rem;
          position: relative;
          transition: all 0.4s cubic-bezier(0.16, 1, 0.3, 1);
          overflow: hidden;
          opacity: ${isVisible ? 1 : 0};
          transform: translateY(${isVisible ? 0 : 50}px);
        }
        
        .event-card:nth-child(1) { transition-delay: 0.1s; }
        .event-card:nth-child(2) { transition-delay: 0.2s; }
        .event-card:nth-child(3) { transition-delay: 0.3s; }
        .event-card:nth-child(4) { transition-delay: 0.4s; }
        .event-card:nth-child(5) { transition-delay: 0.5s; }
        .event-card:nth-child(6) { transition-delay: 0.6s; }
        
        /* Gradient accent bar */
        .event-card::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 4px;
          height: 0;
          background: var(--event-gradient);
          transition: height 0.4s ease;
        }
        
        .event-card:hover::before {
          height: 100%;
        }
        
        /* Gradient overlay */
        .event-card::after {
          content: '';
          position: absolute;
          inset: 0;
          background: var(--event-gradient);
          opacity: 0;
          transition: opacity 0.4s ease;
          z-index: 0;
        }
        
        .event-card:hover {
          border-color: var(--event-color);
          transform: translateY(-10px);
          box-shadow: 0 20px 60px rgba(0, 0, 0, 0.5);
        }
        
        .event-card:hover::after {
          opacity: 0.05;
        }
        
        .event-content {
          position: relative;
          z-index: 1;
        }
        
        /* Icon */
        .event-icon-wrapper {
          width: 70px;
          height: 70px;
          background: var(--event-gradient);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1.5rem;
          transition: all 0.4s ease;
        }
        
        .event-card:hover .event-icon-wrapper {
          transform: scale(1.1) rotate(5deg);
        }
        
        .event-icon {
          font-size: 2rem;
          color: #0a0a0a;
        }
        
        /* Category badge */
        .category-badge {
          display: inline-block;
          padding: 0.4rem 1rem;
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(255, 255, 255, 0.2);
          border-radius: 20px;
          color: var(--event-color);
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 1px;
          margin-bottom: 1rem;
        }
        
        /* Title */
        .event-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 0.75rem;
          line-height: 1.3;
        }
        
        /* Date */
        .event-date {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--event-color);
          font-weight: 600;
          margin-bottom: 1rem;
          font-size: 0.95rem;
        }
        
        .date-icon {
          font-size: 1rem;
        }
        
        /* Description */
        .event-description {
          color: #aaa;
          line-height: 1.7;
          font-size: 0.95rem;
        }
        
        /* Decorative elements */
        .corner-dots {
          position: absolute;
          width: 30px;
          height: 30px;
          opacity: 0;
          transition: opacity 0.4s ease;
        }
        
        .corner-top-right {
          top: 1rem;
          right: 1rem;
          background: 
            radial-gradient(circle, var(--event-color) 2px, transparent 2px),
            radial-gradient(circle, var(--event-color) 2px, transparent 2px),
            radial-gradient(circle, var(--event-color) 2px, transparent 2px);
          background-size: 8px 8px;
          background-position: 0 0, 10px 0, 0 10px;
        }
        
        .event-card:hover .corner-dots {
          opacity: 0.3;
        }
        
        @media (max-width: 768px) {
          .events-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          
          .event-card {
            padding: 2rem;
          }
        }
        
        @media (max-width: 576px) {
          .events-section {
            padding: 4rem 0;
          }
          
          .filter-pills {
            gap: 0.5rem;
          }
          
          .filter-pill {
            padding: 0.5rem 1rem;
            font-size: 0.85rem;
          }
        }
      `}</style>

      <section id="events" className="events-section" ref={sectionRef}>
        <div className="diagonal-bg"></div>
        <div className="glow-orb orb-1"></div>
        <div className="glow-orb orb-2"></div>

        <div className="events-container">
          {/* Header */}
          <div className="section-header">
            <div className="section-label">Journey & Milestones</div>
            <h2 className="section-title">
              Events & <span className="gradient-text">Achievements</span>
            </h2>
            <p className="section-subtitle">
              Highlights from my learning journey, competitions, and
              professional development
            </p>
          </div>

          {/* Filters */}
          <div className="filter-pills">
            {categories.map((cat) => (
              <button
                key={cat}
                className={`filter-pill ${
                  activeFilter === cat ? "active" : ""
                }`}
                onClick={() => setActiveFilter(cat)}
              >
                {cat === "all" ? "All Events" : cat}
              </button>
            ))}
          </div>

          {/* Events Grid */}
          <div className="events-grid">
            {filteredEvents.map((event, index) => (
              <div
                key={index}
                className="event-card"
                style={{
                  "--event-color": event.color,
                  "--event-gradient": event.gradient,
                }}
              >
                <div className="corner-dots corner-top-right"></div>

                <div className="event-content">
                  <div className="event-icon-wrapper">
                    <i className={`bi ${event.icon} event-icon`}></i>
                  </div>

                  <span className="category-badge">{event.category}</span>

                  <h3 className="event-title">{event.title}</h3>

                  <div className="event-date">
                    <i className="bi bi-calendar-event date-icon"></i>
                    <span>{event.date}</span>
                  </div>

                  <p className="event-description">{event.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
