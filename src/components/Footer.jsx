import React, { useState } from "react";

export default function Footer() {
  const [email, setEmail] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    // Handle newsletter subscription
    console.log("Subscribing:", email);
    setEmail("");
  };

  const quickLinks = [
    { label: "About", href: "#about" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Education", href: "#education" },
    { label: "Events", href: "#events" },
  ];

  const socialLinks = [
    {
      icon: "bi-linkedin",
      href: "https://linkedin.com",
      label: "LinkedIn",
      color: "#0A66C2",
    },
    {
      icon: "bi-github",
      href: "https://github.com",
      label: "GitHub",
      color: "#333",
    },
    {
      icon: "bi-twitter",
      href: "https://twitter.com",
      label: "Twitter",
      color: "#1DA1F2",
    },
    {
      icon: "bi-instagram",
      href: "https://instagram.com",
      label: "Instagram",
      color: "#E4405F",
    },
  ];

  const contactInfo = [
    {
      icon: "bi-envelope-fill",
      text: "asjath@example.com",
      href: "mailto:asjath@example.com",
    },
    { icon: "bi-geo-alt-fill", text: "Sri Lanka" },
    {
      icon: "bi-phone-fill",
      text: "+94 XXX XXX XXX",
      href: "tel:+94XXXXXXXXX",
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
        
        .footer {
          background: #0a0a0a;
          position: relative;
          overflow: hidden;
          border-top: 1px solid rgba(0, 255, 157, 0.1);
        }
        
        /* Gradient background */
        .footer-bg {
          position: absolute;
          inset: 0;
          background: 
            radial-gradient(circle at 20% 50%, rgba(0, 255, 157, 0.03) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(0, 184, 255, 0.03) 0%, transparent 50%);
        }
        
        /* Grid pattern */
        .footer-grid {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(0, 255, 157, 0.02) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 157, 0.02) 1px, transparent 1px);
          background-size: 30px 30px;
        }
        
        .footer-container {
          position: relative;
          z-index: 2;
          max-width: 1400px;
          margin: 0 auto;
          padding: 4rem 2rem 2rem;
        }
        
        /* Main Footer Content */
        .footer-main {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr 1.5fr;
          gap: 3rem;
          margin-bottom: 3rem;
          padding-bottom: 3rem;
          border-bottom: 1px solid rgba(255, 255, 255, 0.1);
        }
        
        /* Brand Section */
        .footer-brand {
          max-width: 400px;
        }
        
        .brand-logo {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 2rem;
          font-weight: 700;
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
          display: inline-block;
        }
        
        .brand-tagline {
          color: #888;
          line-height: 1.7;
          margin-bottom: 1.5rem;
          font-size: 0.95rem;
        }
        
        /* Social Links */
        .social-links {
          display: flex;
          gap: 1rem;
        }
        
        .social-icon {
          width: 45px;
          height: 45px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #888;
          text-decoration: none;
          transition: all 0.3s ease;
          font-size: 1.25rem;
        }
        
        .social-icon:hover {
          background: var(--social-color);
          border-color: var(--social-color);
          color: #fff;
          transform: translateY(-5px);
        }
        
        /* Footer Sections */
        .footer-section {
          
        }
        
        .footer-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.25rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 1.5rem;
          position: relative;
          padding-left: 1rem;
        }
        
        .footer-title::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 4px;
          height: 20px;
          background: #00ff9d;
        }
        
        /* Quick Links */
        .quick-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .quick-links li {
          margin-bottom: 0.75rem;
        }
        
        .quick-link {
          color: #888;
          text-decoration: none;
          transition: all 0.3s ease;
          display: inline-flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 0.95rem;
        }
        
        .quick-link::before {
          content: '';
          width: 0;
          height: 2px;
          background: #00ff9d;
          transition: width 0.3s ease;
        }
        
        .quick-link:hover {
          color: #00ff9d;
          padding-left: 0.5rem;
        }
        
        .quick-link:hover::before {
          width: 1rem;
        }
        
        /* Contact Info */
        .contact-list {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 1.25rem;
          color: #888;
          font-size: 0.95rem;
        }
        
        .contact-icon {
          width: 35px;
          height: 35px;
          background: rgba(0, 255, 157, 0.1);
          border: 1px solid rgba(0, 255, 157, 0.2);
          border-radius: 8px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #00ff9d;
          flex-shrink: 0;
        }
        
        .contact-link {
          color: #888;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .contact-link:hover {
          color: #00ff9d;
        }
        
        /* Newsletter */
        .newsletter-form {
          display: flex;
          gap: 0.5rem;
          margin-top: 1rem;
        }
        
        .newsletter-input {
          flex: 1;
          padding: 0.875rem 1.25rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          color: #fff;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          outline: none;
        }
        
        .newsletter-input::placeholder {
          color: #666;
        }
        
        .newsletter-input:focus {
          background: rgba(255, 255, 255, 0.08);
          border-color: #00ff9d;
        }
        
        .newsletter-btn {
          padding: 0.875rem 1.75rem;
          background: #00ff9d;
          border: none;
          color: #0a0a0a;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          white-space: nowrap;
        }
        
        .newsletter-btn:hover {
          background: #00b8ff;
          transform: translateY(-2px);
        }
        
        /* Bottom Bar */
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 2rem;
          flex-wrap: wrap;
          gap: 1rem;
        }
        
        .copyright {
          color: #666;
          font-size: 0.9rem;
        }
        
        .copyright-link {
          color: #00ff9d;
          text-decoration: none;
          transition: color 0.3s ease;
        }
        
        .copyright-link:hover {
          color: #00b8ff;
        }
        
        .footer-links {
          display: flex;
          gap: 2rem;
        }
        
        .footer-link {
          color: #666;
          text-decoration: none;
          font-size: 0.9rem;
          transition: color 0.3s ease;
        }
        
        .footer-link:hover {
          color: #00ff9d;
        }
        
        /* Scroll to Top Button */
        .scroll-top {
          position: fixed;
          bottom: 2rem;
          right: 2rem;
          width: 50px;
          height: 50px;
          background: #00ff9d;
          border: none;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #0a0a0a;
          font-size: 1.5rem;
          cursor: pointer;
          transition: all 0.3s ease;
          z-index: 1000;
          box-shadow: 0 4px 20px rgba(0, 255, 157, 0.3);
        }
        
        .scroll-top:hover {
          background: #00b8ff;
          transform: translateY(-5px);
          box-shadow: 0 6px 30px rgba(0, 184, 255, 0.4);
        }
        
        @media (max-width: 1024px) {
          .footer-main {
            grid-template-columns: 1fr 1fr;
            gap: 2rem;
          }
        }
        
        @media (max-width: 768px) {
          .footer-main {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }
          
          .footer-brand {
            max-width: 100%;
          }
          
          .footer-bottom {
            flex-direction: column;
            text-align: center;
          }
          
          .footer-links {
            flex-direction: column;
            gap: 1rem;
          }
        }
        
        @media (max-width: 576px) {
          .footer-container {
            padding: 3rem 1.5rem 1.5rem;
          }
          
          .newsletter-form {
            flex-direction: column;
          }
          
          .newsletter-btn {
            width: 100%;
          }
          
          .scroll-top {
            bottom: 1.5rem;
            right: 1.5rem;
            width: 45px;
            height: 45px;
          }
        }
      `}</style>

      <footer className="footer">
        <div className="footer-bg"></div>
        <div className="footer-grid"></div>

        <div className="footer-container">
          <div className="footer-main">
            {/* Brand Section */}
            <div className="footer-brand">
              <h2 className="brand-logo">Asjath Ahamath</h2>
              <p className="brand-tagline">
                Passionate software engineer crafting elegant solutions to
                complex problems. Building the future, one line of code at a
                time.
              </p>
              <div className="social-links">
                {socialLinks.map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="social-icon"
                    aria-label={social.label}
                    style={{ "--social-color": social.color }}
                  >
                    <i className={`bi ${social.icon}`}></i>
                  </a>
                ))}
              </div>
            </div>

            {/* Quick Links */}
            <div className="footer-section">
              <h3 className="footer-title">Quick Links</h3>
              <ul className="quick-links">
                {quickLinks.map((link, index) => (
                  <li key={index}>
                    <a href={link.href} className="quick-link">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contact Info */}
            <div className="footer-section">
              <h3 className="footer-title">Contact</h3>
              <ul className="contact-list">
                {contactInfo.map((contact, index) => (
                  <li key={index} className="contact-item">
                    <div className="contact-icon">
                      <i className={`bi ${contact.icon}`}></i>
                    </div>
                    {contact.href ? (
                      <a href={contact.href} className="contact-link">
                        {contact.text}
                      </a>
                    ) : (
                      <span>{contact.text}</span>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Newsletter */}
            <div className="footer-section">
              <h3 className="footer-title">Newsletter</h3>
              <p className="brand-tagline">
                Subscribe to get updates on my latest projects and articles.
              </p>
              <div className="newsletter-form">
                <input
                  type="email"
                  className="newsletter-input"
                  placeholder="Enter your email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button onClick={handleSubscribe} className="newsletter-btn">
                  Subscribe
                </button>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="footer-bottom">
            <div className="copyright">
              © {new Date().getFullYear()}{" "}
              <a href="#home" className="copyright-link">
                Asjath Ahamath
              </a>
              . All rights reserved.
            </div>
            <div className="footer-links">
              <a href="#privacy" className="footer-link">
                Privacy Policy
              </a>
              <a href="#terms" className="footer-link">
                Terms of Service
              </a>
              <a href="#sitemap" className="footer-link">
                Sitemap
              </a>
            </div>
          </div>
        </div>

        {/* Scroll to Top Button */}
        <button
          className="scroll-top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Scroll to top"
        >
          <i className="bi bi-arrow-up"></i>
        </button>
      </footer>
    </>
  );
}
