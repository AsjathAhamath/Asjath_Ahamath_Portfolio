import React, { useState, useEffect } from "react";
import ProfileImage from "../assets/landing.jpg";

export default function HeroSection() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const socialLinks = [
    {
      href: "https://linkedin.com",
      label: "LinkedIn",
      icon: "bi-linkedin",
    },
    {
      href: "https://github.com",
      label: "GitHub",
      icon: "bi-github",
    },
    {
      href: "https://twitter.com",
      label: "Twitter",
      icon: "bi-twitter",
    },
    {
      href: "mailto:asjath@example.com",
      label: "Email",
      icon: "bi-envelope",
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
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&family=Inter:wght@300;400;500;600;700&display=swap');
        
        * {
          margin: 0;
          padding: 0;
          box-sizing: border-box;
        }
        
        body {
          font-family: 'Inter', sans-serif;
          background: #0a0a0a;
        }
        
        .hero-section {
          min-height: 100vh;
          background: #0a0a0a;
          position: relative;
          overflow: hidden;
        }
        
        /* Animated grid background */
        .grid-background {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(0, 255, 157, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 157, 0.03) 1px, transparent 1px);
          background-size: 50px 50px;
          animation: gridMove 20s linear infinite;
        }
        
        @keyframes gridMove {
          0% {
            transform: translate(0, 0);
          }
          100% {
            transform: translate(50px, 50px);
          }
        }
        
        /* Glowing accent lines */
        .accent-line {
          position: absolute;
          height: 2px;
          background: linear-gradient(90deg, transparent, #00ff9d, transparent);
          animation: lineSlide 3s ease-in-out infinite;
        }
        
        .accent-line-1 {
          top: 20%;
          left: -100%;
          width: 40%;
          animation-delay: 0s;
        }
        
        .accent-line-2 {
          bottom: 30%;
          right: -100%;
          width: 50%;
          animation-delay: 1.5s;
        }
        
        @keyframes lineSlide {
          0%, 100% {
            transform: translateX(0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
        }
        
        .accent-line-1 {
          animation-name: lineSlideRight;
        }
        
        .accent-line-2 {
          animation-name: lineSlideLeft;
        }
        
        @keyframes lineSlideRight {
          0% {
            transform: translateX(0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateX(200vw);
            opacity: 0;
          }
        }
        
        @keyframes lineSlideLeft {
          0% {
            transform: translateX(0);
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
          100% {
            transform: translateX(-200vw);
            opacity: 0;
          }
        }
        
        .container-custom {
          position: relative;
          z-index: 10;
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding: 2rem;
        }
        
        /* Split layout */
        .hero-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: center;
          max-width: 1400px;
          margin: 0 auto;
        }
        
        /* Left side - Text content */
        .text-content {
          opacity: ${isVisible ? 1 : 0};
          transform: translateX(${isVisible ? 0 : -50}px);
          transition: all 1s cubic-bezier(0.16, 1, 0.3, 1);
        }
        
        .label {
          display: inline-block;
          color: #00ff9d;
          font-size: 0.875rem;
          font-weight: 600;
          letter-spacing: 3px;
          text-transform: uppercase;
          margin-bottom: 1.5rem;
          position: relative;
          padding-left: 2rem;
        }
        
        .label::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 1.5rem;
          height: 2px;
          background: #00ff9d;
        }
        
        .main-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: clamp(3rem, 8vw, 5.5rem);
          font-weight: 700;
          line-height: 1.1;
          margin-bottom: 1.5rem;
          color: #ffffff;
        }
        
        .gradient-text {
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          display: block;
        }
        
        .subtitle {
          font-size: 1.5rem;
          color: #888;
          margin-bottom: 2rem;
          font-weight: 300;
        }
        
        .description {
          font-size: 1.125rem;
          line-height: 1.8;
          color: #aaa;
          margin-bottom: 3rem;
          max-width: 500px;
        }
        
        .cta-group {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }
        
        .btn-primary-custom {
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
        
        .btn-primary-custom::before {
          content: '';
          position: absolute;
          inset: 0;
          background: #00b8ff;
          transform: translateX(-100%);
          transition: transform 0.3s ease;
        }
        
        .btn-primary-custom:hover::before {
          transform: translateX(0);
        }
        
        .btn-primary-custom span,
        .btn-primary-custom i {
          position: relative;
          z-index: 1;
        }
        
        .btn-secondary-custom {
          padding: 1rem 2.5rem;
          background: transparent;
          color: #00ff9d;
          border: 2px solid #00ff9d;
          font-weight: 600;
          font-size: 1rem;
          text-decoration: none;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
        }
        
        .btn-secondary-custom:hover {
          background: rgba(0, 255, 157, 0.1);
          transform: translateY(-2px);
        }
        
        /* Right side - Image and info */
        .image-content {
          opacity: ${isVisible ? 1 : 0};
          transform: translateX(${isVisible ? 0 : 50}px);
          transition: all 1s cubic-bezier(0.16, 1, 0.3, 1) 0.2s;
          position: relative;
        }
        
        .image-wrapper {
          position: relative;
          max-width: 500px;
          margin: 0 auto;
        }
        
        /* Geometric frame */
        .geometric-frame {
          position: relative;
          aspect-ratio: 1;
          border: 3px solid #00ff9d;
          padding: 1rem;
        }
        
        .geometric-frame::before,
        .geometric-frame::after {
          content: '';
          position: absolute;
          width: 20px;
          height: 20px;
          border: 3px solid #00b8ff;
        }
        
        .geometric-frame::before {
          top: -10px;
          left: -10px;
          border-right: none;
          border-bottom: none;
        }
        
        .geometric-frame::after {
          bottom: -10px;
          right: -10px;
          border-left: none;
          border-top: none;
        }
        
        .image-container {
          position: relative;
          width: 100%;
          height: 100%;
          overflow: hidden;
        }
        
        .image-container img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          filter: grayscale(100%) contrast(1.2);
          transition: all 0.5s ease;
        }
        
        .image-wrapper:hover .image-container img {
          filter: grayscale(0%) contrast(1);
          transform: scale(1.05);
        }
        
        /* Floating info card */
        .info-card {
          position: absolute;
          bottom: -2rem;
          left: -2rem;
          background: rgba(10, 10, 10, 0.95);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(0, 255, 157, 0.2);
          padding: 1.5rem;
          min-width: 280px;
          animation: floatCard 3s ease-in-out infinite;
        }
        
        @keyframes floatCard {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        
        .info-title {
          font-size: 0.875rem;
          color: #888;
          margin-bottom: 0.5rem;
          text-transform: uppercase;
          letter-spacing: 2px;
        }
        
        .info-value {
          font-size: 1.125rem;
          color: #fff;
          font-weight: 600;
          margin-bottom: 1rem;
        }
        
        .info-email {
          color: #00ff9d;
          text-decoration: none;
          font-size: 0.9rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          transition: all 0.3s ease;
        }
        
        .info-email:hover {
          gap: 0.75rem;
        }
        
        /* Social links */
        .social-links {
          position: absolute;
          top: 50%;
          right: -3rem;
          transform: translateY(-50%);
          display: flex;
          flex-direction: column;
          gap: 1rem;
        }
        
        .social-icon {
          width: 45px;
          height: 45px;
          background: rgba(10, 10, 10, 0.8);
          border: 1px solid rgba(0, 255, 157, 0.3);
          display: flex;
          align-items: center;
          justify-content: center;
          color: #00ff9d;
          text-decoration: none;
          transition: all 0.3s ease;
          font-size: 1.25rem;
        }
        
        .social-icon:hover {
          background: #00ff9d;
          color: #0a0a0a;
          border-color: #00ff9d;
          transform: translateX(-5px);
        }
        
        /* Status indicator */
        .status-indicator {
          position: absolute;
          top: -1rem;
          right: -1rem;
          background: rgba(10, 10, 10, 0.95);
          border: 1px solid rgba(0, 255, 157, 0.3);
          padding: 0.75rem 1.25rem;
          font-size: 0.875rem;
          display: flex;
          align-items: center;
          gap: 0.5rem;
        }
        
        .status-dot {
          width: 8px;
          height: 8px;
          background: #00ff9d;
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
        }
        
        @keyframes pulse {
          0%, 100% {
            opacity: 1;
            transform: scale(1);
          }
          50% {
            opacity: 0.5;
            transform: scale(1.2);
          }
        }
        
        .status-text {
          color: #fff;
        }
        
        @media (max-width: 992px) {
          .hero-grid {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
          
          .text-content {
            text-align: center;
          }
          
          .label::before {
            display: none;
          }
          
          .description {
            margin-left: auto;
            margin-right: auto;
          }
          
          .cta-group {
            justify-content: center;
          }
          
          .social-links {
            position: static;
            flex-direction: row;
            justify-content: center;
            transform: none;
            margin-top: 2rem;
          }
          
          .info-card {
            position: static;
            margin-top: 2rem;
          }
          
          .status-indicator {
            position: static;
            margin-bottom: 1rem;
            display: inline-flex;
          }
        }
        
        @media (max-width: 576px) {
          .main-title {
            font-size: 2.5rem;
          }
          
          .subtitle {
            font-size: 1.25rem;
          }
          
          .btn-primary-custom,
          .btn-secondary-custom {
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>

      <section className="hero-section">
        <div className="grid-background"></div>
        <div className="accent-line accent-line-1"></div>
        <div className="accent-line accent-line-2"></div>

        <div className="container-custom">
          <div className="hero-grid">
            {/* Left - Text Content */}
            <div className="text-content">
              <div className="label">Available for Work</div>
              <h1 className="main-title">
                Hi, I'm
                <span className="gradient-text">Asjath Ahamath</span>
              </h1>
              <p className="subtitle">Undergraduate Software Engineer</p>
              <p className="description">
                Crafting digital experiences with clean code and creative
                solutions. Passionate about building scalable applications that
                solve real-world problems.
              </p>

              <div className="cta-group">
                <a href="#projects" className="btn-primary-custom">
                  <span>View Projects</span>
                  <i className="bi bi-arrow-right"></i>
                </a>
                <a href="#contact" className="btn-secondary-custom">
                  <span>Get In Touch</span>
                </a>
              </div>
            </div>

            {/* Right - Image & Info */}
            <div className="image-content">
              <div className="image-wrapper">
                <div className="status-indicator">
                  <span className="status-dot"></span>
                  <span className="status-text">Available Now</span>
                </div>

                <div className="geometric-frame">
                  <div className="image-container">
                    <img src={ProfileImage} alt="Asjath Ahamath" />
                  </div>
                </div>

                <div className="info-card">
                  <div className="info-title">Location</div>
                  <div className="info-value">Sri Lanka</div>
                  <a href="mailto:asjath@example.com" className="info-email">
                    <i className="bi bi-envelope"></i>
                    <span>asjath@example.com</span>
                  </a>
                </div>

                <div className="social-links">
                  {socialLinks.map((link) => (
                    <a
                      key={link.label}
                      href={link.href}
                      target={
                        link.href.startsWith("http") ? "_blank" : undefined
                      }
                      rel={
                        link.href.startsWith("http")
                          ? "noopener noreferrer"
                          : undefined
                      }
                      className="social-icon"
                      aria-label={link.label}
                    >
                      <i className={`bi ${link.icon}`}></i>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
