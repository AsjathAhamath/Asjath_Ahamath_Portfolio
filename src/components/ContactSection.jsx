import React, { useState } from "react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form submitted:", formData);
    // Handle form submission
    setFormData({ name: "", email: "", subject: "", message: "" });
  };

  const contactInfo = [
    {
      icon: "bi-envelope-fill",
      title: "Email",
      text: "asjath@example.com",
      href: "mailto:asjath@example.com",
    },
    {
      icon: "bi-geo-alt-fill",
      title: "Location",
      text: "Sri Lanka",
    },
    {
      icon: "bi-phone-fill",
      title: "Phone",
      text: "+94 XXX XXX XXX",
      href: "tel:+94XXXXXXXXX",
    },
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

        .contact-section {
          background: #0a0a0a;
          position: relative;
          overflow: hidden;
          padding: 6rem 0;
        }

        /* Gradient background */
        .contact-bg {
          position: absolute;
          inset: 0;
          background: 
            radial-gradient(circle at 20% 50%, rgba(0, 255, 157, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(0, 184, 255, 0.05) 0%, transparent 50%);
          pointer-events: none;
        }

        /* Grid pattern */
        .contact-grid {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(0, 255, 157, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 157, 0.03) 1px, transparent 1px);
          background-size: 30px 30px;
          pointer-events: none;
        }

        .contact-container {
          position: relative;
          z-index: 2;
          max-width: 1400px;
          margin: 0 auto;
          padding: 0 2rem;
        }

        /* Section Header */
        .contact-header {
          text-align: center;
          margin-bottom: 4rem;
        }

        .contact-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 3rem;
          font-weight: 700;
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 1rem;
        }

        .contact-subtitle {
          color: #888;
          font-size: 1.1rem;
          max-width: 600px;
          margin: 0 auto;
          line-height: 1.7;
        }

        /* Main Content Grid */
        .contact-content {
          display: grid;
          grid-template-columns: 1fr 1.5fr;
          gap: 3rem;
          align-items: start;
        }

        /* Contact Info Section */
        .contact-info-section {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(0, 255, 157, 0.1);
          border-radius: 20px;
          padding: 2.5rem;
          backdrop-filter: blur(10px);
        }

        .info-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.75rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 2rem;
          position: relative;
          padding-left: 1.5rem;
        }

        .info-title::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 5px;
          height: 30px;
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
          border-radius: 3px;
        }

        .contact-info-list {
          list-style: none;
          padding: 0;
          margin: 0 0 2.5rem 0;
        }

        .contact-info-item {
          display: flex;
          align-items: flex-start;
          gap: 1.25rem;
          padding: 1.25rem;
          margin-bottom: 1rem;
          background: rgba(0, 255, 157, 0.03);
          border: 1px solid rgba(0, 255, 157, 0.1);
          border-radius: 12px;
          transition: all 0.3s ease;
        }

        .contact-info-item:hover {
          background: rgba(0, 255, 157, 0.05);
          border-color: rgba(0, 255, 157, 0.2);
          transform: translateX(5px);
        }

        .info-icon {
          width: 45px;
          height: 45px;
          background: rgba(0, 255, 157, 0.1);
          border: 1px solid rgba(0, 255, 157, 0.2);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #00ff9d;
          font-size: 1.25rem;
          flex-shrink: 0;
        }

        .info-content h4 {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1rem;
          font-weight: 600;
          color: #fff;
          margin-bottom: 0.25rem;
        }

        .info-content p {
          color: #888;
          margin: 0;
          font-size: 0.95rem;
        }

        .info-link {
          color: #888;
          text-decoration: none;
          transition: color 0.3s ease;
        }

        .info-link:hover {
          color: #00ff9d;
        }

        /* Social Links */
        .social-section {
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          padding-top: 2rem;
        }

        .social-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.25rem;
          font-weight: 600;
          color: #fff;
          margin-bottom: 1.25rem;
        }

        .social-links {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .social-icon {
          width: 50px;
          height: 50px;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: #888;
          text-decoration: none;
          transition: all 0.3s ease;
          font-size: 1.35rem;
        }

        .social-icon:hover {
          background: var(--social-color);
          border-color: var(--social-color);
          color: #fff;
          transform: translateY(-5px);
          box-shadow: 0 5px 20px rgba(0, 255, 157, 0.3);
        }

        /* Contact Form */
        .contact-form-section {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(0, 255, 157, 0.1);
          border-radius: 20px;
          padding: 2.5rem;
          backdrop-filter: blur(10px);
        }

        .form-title {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1.75rem;
          font-weight: 700;
          color: #fff;
          margin-bottom: 2rem;
          position: relative;
          padding-left: 1.5rem;
        }

        .form-title::before {
          content: '';
          position: absolute;
          left: 0;
          top: 50%;
          transform: translateY(-50%);
          width: 5px;
          height: 30px;
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
          border-radius: 3px;
        }

        .contact-form {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }

        .form-group {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }

        .form-label {
          font-family: 'Space Grotesk', sans-serif;
          font-size: 0.95rem;
          font-weight: 500;
          color: #fff;
        }

        .form-input,
        .form-textarea {
          padding: 1rem 1.25rem;
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 12px;
          color: #fff;
          font-size: 0.95rem;
          transition: all 0.3s ease;
          outline: none;
          font-family: 'Inter', sans-serif;
        }

        .form-input::placeholder,
        .form-textarea::placeholder {
          color: #666;
        }

        .form-input:focus,
        .form-textarea:focus {
          background: rgba(255, 255, 255, 0.08);
          border-color: #00ff9d;
          box-shadow: 0 0 0 3px rgba(0, 255, 157, 0.1);
        }

        .form-textarea {
          resize: vertical;
          min-height: 150px;
        }

        .form-row {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 1.5rem;
        }

        .submit-btn {
          padding: 1.1rem 2.5rem;
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
          border: none;
          border-radius: 12px;
          color: #0a0a0a;
          font-family: 'Space Grotesk', sans-serif;
          font-size: 1rem;
          font-weight: 600;
          cursor: pointer;
          transition: all 0.3s ease;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          align-self: flex-start;
        }

        .submit-btn:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 30px rgba(0, 255, 157, 0.4);
        }

        .submit-btn:active {
          transform: translateY(-1px);
        }

        /* Responsive Design */
        @media (max-width: 1024px) {
          .contact-content {
            grid-template-columns: 1fr;
            gap: 2.5rem;
          }

          .contact-title {
            font-size: 2.5rem;
          }
        }

        @media (max-width: 768px) {
          .contact-section {
            padding: 4rem 0;
          }

          .contact-container {
            padding: 0 1.5rem;
          }

          .contact-header {
            margin-bottom: 3rem;
          }

          .contact-title {
            font-size: 2rem;
          }

          .contact-subtitle {
            font-size: 1rem;
          }

          .contact-info-section,
          .contact-form-section {
            padding: 2rem;
          }

          .form-row {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }

          .submit-btn {
            width: 100%;
          }
        }

        @media (max-width: 576px) {
          .contact-section {
            padding: 3rem 0;
          }

          .contact-container {
            padding: 0 1rem;
          }

          .contact-title {
            font-size: 1.75rem;
          }

          .contact-info-section,
          .contact-form-section {
            padding: 1.5rem;
          }

          .info-title,
          .form-title {
            font-size: 1.5rem;
          }

          .social-links {
            justify-content: center;
          }
        }
      `}</style>

      <section className="contact-section" id="contact">
        <div className="contact-bg"></div>
        <div className="contact-grid"></div>

        <div className="contact-container">
          {/* Section Header */}
          <div className="contact-header">
            <h2 className="contact-title">Get In Touch</h2>
            <p className="contact-subtitle">
              Have a project in mind or just want to chat? Feel free to reach
              out. I'm always open to discussing new projects and opportunities.
            </p>
          </div>

          {/* Main Content */}
          <div className="contact-content">
            {/* Contact Info */}
            <div className="contact-info-section">
              <h3 className="info-title">Contact Information</h3>
              <ul className="contact-info-list">
                {contactInfo.map((info, index) => (
                  <li key={index} className="contact-info-item">
                    <div className="info-icon">
                      <i className={`bi ${info.icon}`}></i>
                    </div>
                    <div className="info-content">
                      <h4>{info.title}</h4>
                      {info.href ? (
                        <a href={info.href} className="info-link">
                          <p>{info.text}</p>
                        </a>
                      ) : (
                        <p>{info.text}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              {/* Social Links */}
              <div className="social-section">
                <h4 className="social-title">Follow Me</h4>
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
            </div>

            {/* Contact Form */}
            <div className="contact-form-section">
              <h3 className="form-title">Send Message</h3>
              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name" className="form-label">
                      Your Name
                    </label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      className="form-input"
                      placeholder="John Doe"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="email" className="form-label">
                      Your Email
                    </label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      className="form-input"
                      placeholder="john@example.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="subject" className="form-label">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    name="subject"
                    className="form-input"
                    placeholder="Project Inquiry"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                  />
                </div>

                <div className="form-group">
                  <label htmlFor="message" className="form-label">
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    className="form-textarea"
                    placeholder="Tell me about your project..."
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-btn">
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
