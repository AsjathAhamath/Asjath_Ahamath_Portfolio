import React, { useState, useEffect, useRef } from "react";
import AboutImage from "../assets/About.jpeg";

export default function AboutSection() {
  const [isVisible, setIsVisible] = useState(false);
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

  const interests = [
    {
      icon: "bi-code-square",
      text: "Full-Stack Web Development",
      color: "#00ff9d",
    },
    { icon: "bi-cloud-fill", text: "Cloud Architecture", color: "#00b8ff" },
    { icon: "bi-phone-fill", text: "Mobile Development", color: "#ff6b9d" },
    {
      icon: "bi-palette-fill",
      text: "User Experience Design",
      color: "#ffd93d",
    },
  ];

  const stats = [
    { number: "3+", label: "Years Learning", icon: "bi-mortarboard-fill" },
    { number: "20+", label: "Projects Built", icon: "bi-folder-fill" },
    { number: "5+", label: "Technologies", icon: "bi-code-slash" },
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
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        .about-section {
          background: #0a0a0a;
          position: relative;
          overflow: hidden;
          padding: 6rem 0;
        }
        
        /* Animated background pattern */
        .pattern-background {
          position: absolute;
          inset: 0;
          opacity: 0.03;
          background-image: 
            radial-gradient(circle at 25% 25%, #00ff9d 2px, transparent 2px),
            radial-gradient(circle at 75% 75%, #00b8ff 2px, transparent 2px);
          background-size: 50px 50px;
          animation: patternMove 20s linear infinite;
        }
        
        @keyframes patternMove {
          0% {
            background-position: 0 0, 25px 25px;
          }
          100% {
            background-position: 50px 50px, 75px 75px;
          }
        }
        
        .about-container {
          position: relative;
          z-index: 2;
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
        }
        
        .about-grid {
          display: grid;
          grid-template-columns: 45% 55%;
          gap: 4rem;
          align-items: center;
        }
        
        /* Left side - Image */
        .image-section {
          opacity: ${isVisible ? 1 : 0};
          transform: translateX(${isVisible ? 0 : -50}px);
          transition: all 1s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .image-frame {
          position: relative;
          max-width: 450px;
          margin: 0 auto;
        }
        
        .frame-border {
          position: relative;
          padding: 1.5rem;
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
          clip-path: polygon(
            0 0,
            calc(100% - 40px) 0,
            100% 40px,
            100% 100%,
            40px 100%,
            0 calc(100% - 40px)
          );
        }
        
        .frame-inner {
          position: relative;
          aspect-ratio: 3/4;
          background: #0a0a0a;
          clip-path: polygon(
            0 0,
            calc(100% - 37px) 0,
            100% 37px,
            100% 100%,
            37px 100%,
            0 calc(100% - 37px)
          );
          overflow: hidden;
        }
        
        .frame-inner img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.5s ease;
        }
        
        .image-frame:hover .frame-inner img {
          transform: scale(1.1);
        }
        
        /* Floating decorative elements */
        .deco-element {
          position: absolute;
          border: 2px solid #00ff9d;
          z-index: 1;
        }
        
        .deco-1 {
          width: 80px;
          height: 80px;
          top: -20px;
          right: -20px;
          animation: float1 4s ease-in-out infinite;
        }
        
        .deco-2 {
          width: 60px;
          height: 60px;
          bottom: -15px;
          left: -15px;
          border-color: #00b8ff;
          animation: float2 5s ease-in-out infinite;
        }
        
        @keyframes float1 {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          50% {
            transform: translate(-10px, -10px) rotate(10deg);
          }
        }
        
        @keyframes float2 {
          0%, 100% {
            transform: translate(0, 0) rotate(0deg);
          }
          50% {
            transform: translate(10px, 10px) rotate(-10deg);
          }
        }
        
        /* Stats overlay */
        .stats-overlay {
          position: absolute;
          bottom: -2rem;
          left: 50%;
          transform: translateX(-50%);
          display: flex;
          gap: 0.5rem;
          width: calc(100% - 2rem);
          max-width: 400px;
        }
        
        .stat-card {
          flex: 1;
          background: rgba(10, 10, 10, 0.95);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(0, 255, 157, 0.2);
          padding: 1rem;
          text-align: center;
          transition: all 0.3s ease;
        }
        
        .stat-card:hover {
          border-color: #00ff9d;
          transform: translateY(-5px);
          background: rgba(0, 255, 157, 0.05);
        }
        
        .stat-icon {
          font-size: 1.5rem;
          color: #00ff9d;
          margin-bottom: 0.5rem;
        }
        
        .stat-number {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.5rem;
          font-weight: 700;
          color: #fff;
          display: block;
        }
        
        .stat-label {
          font-size: 0.75rem;
          color: #888;
          text-transform: uppercase;
          letter-spacing: 1px;
        }
        
        /* Right side - Content */
        .content-section {
          opacity: ${isVisible ? 1 : 0};
          transform: translateX(${isVisible ? 0 : 50}px);
          transition: all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s;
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
          margin-bottom: 2rem;
          line-height: 1.2;
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .description {
          font-family: 'Inter', sans-serif;
          font-size: 1.125rem;
          line-height: 1.8;
          color: #aaa;
          margin-bottom: 1.5rem;
        }
        
        .highlight-box {
          background: rgba(0, 255, 157, 0.05);
          border-left: 3px solid #00ff9d;
          padding: 1.5rem;
          margin: 2rem 0;
        }
        
        .highlight-box p {
          margin: 0;
          color: #ccc;
          font-size: 1.125rem;
          line-height: 1.7;
        }
        
        /* Interests section */
        .interests-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.5rem;
          font-weight: 600;
          color: #fff;
          margin-bottom: 1.5rem;
        }
        
        .interests-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1rem;
        }
        
        .interest-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.1);
          padding: 1.25rem;
          display: flex;
          align-items: center;
          gap: 1rem;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .interest-card::before {
          content: '';
          position: absolute;
          left: 0;
          top: 0;
          width: 3px;
          height: 0;
          background: var(--accent-color);
          transition: height 0.3s ease;
        }
        
        .interest-card:hover {
          background: rgba(255, 255, 255, 0.05);
          border-color: var(--accent-color);
          transform: translateX(5px);
        }
        
        .interest-card:hover::before {
          height: 100%;
        }
        
        .interest-icon {
          font-size: 1.75rem;
          color: var(--accent-color);
          transition: transform 0.3s ease;
        }
        
        .interest-card:hover .interest-icon {
          transform: scale(1.2) rotate(5deg);
        }
        
        .interest-text {
          font-size: 1rem;
          color: #ccc;
          font-weight: 500;
          margin: 0;
        }
        
        /* CTA Button */
        .cta-button {
          margin-top: 2rem;
          padding: 1rem 2.5rem;
          background: #00ff9d;
          color: #0a0a0a;
          border: none;
          font-weight: 600;
          font-size: 1rem;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .cta-button::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #00b8ff;
          transform: translateX(-100%);
          transition: transform 0.3s ease;
        }
        
        .cta-button:hover::before {
          transform: translateX(0);
        }
        
        .cta-button span,
        .cta-button i {
          position: relative;
          z-index: 1;
        }
        
        .cta-button:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 30px rgba(0, 255, 157, 0.3);
        }
        
        @media (max-width: 992px) {
          .about-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          
          .stats-overlay {
            position: static;
            transform: none;
            margin-top: 2rem;
            max-width: 100%;
          }
          
          .interests-grid {
            grid-template-columns: 1fr;
          }
        }
        
        @media (max-width: 576px) {
          .about-section {
            padding: 4rem 0;
          }
          
          .section-title {
            font-size: 2.5rem;
          }
          
          .stats-overlay {
            flex-direction: column;
          }
        }
      `}</style>

      <section id="about" className="about-section" ref={sectionRef}>
        <div className="pattern-background"></div>

        <div className="about-container">
          <div className="about-grid">
            {/* Left - Image Section */}
            <div className="image-section">
              <div className="image-frame">
                <div className="deco-element deco-1"></div>
                <div className="deco-element deco-2"></div>

                <div className="frame-border">
                  <div className="frame-inner">
                    <img src={AboutImage} alt="About me" />
                  </div>
                </div>

                <div className="stats-overlay">
                  {stats.map((stat, index) => (
                    <div
                      key={index}
                      className="stat-card"
                      style={{ animationDelay: `${index * 0.1}s` }}
                    >
                      <div className="stat-icon">
                        <i className={`bi ${stat.icon}`}></i>
                      </div>
                      <span className="stat-number">{stat.number}</span>
                      <span className="stat-label">{stat.label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right - Content Section */}
            <div className="content-section">
              <div className="section-label">Get to Know Me</div>
              <h2 className="section-title">About Me</h2>

              <p className="description">
                I'm a Software Engineering undergraduate with a passion for
                building elegant solutions to complex problems. With hands-on
                experience in modern development practices, I thrive in
                collaborative environments where I can contribute to meaningful
                projects.
              </p>

              <p className="description">
                My journey in tech has been driven by curiosity and a
                problem-solving mindset. I'm particularly interested in
                full-stack development, cloud technologies, and creating
                user-centered applications that make a real impact.
              </p>

              <div className="highlight-box">
                <p>
                  Currently seeking an internship opportunity where I can apply
                  my technical skills, learn from experienced professionals, and
                  contribute to meaningful projects that challenge me to grow.
                </p>
              </div>

              <h3 className="interests-title">Key Interests</h3>
              <div className="interests-grid">
                {interests.map((interest, index) => (
                  <div
                    key={index}
                    className="interest-card"
                    style={{ "--accent-color": interest.color }}
                  >
                    <i className={`bi ${interest.icon} interest-icon`}></i>
                    <p className="interest-text">{interest.text}</p>
                  </div>
                ))}
              </div>

              <a href="#contact" className="cta-button">
                <span>Let's Connect</span>
                <i className="bi bi-arrow-right"></i>
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
