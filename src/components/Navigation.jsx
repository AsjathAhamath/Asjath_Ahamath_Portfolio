import React, { useState, useEffect } from "react";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

      // Update active section based on scroll position
      const sections = [
        "home",
        "about",
        "education",
        "projects",
        "skills",
        "events",
        "contact",
      ];
      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 100 && rect.bottom >= 100) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems = [
    { label: "Home", href: "#home" },
    { label: "About", href: "#about" },
    { label: "Education", href: "#education" },
    { label: "Projects", href: "#projects" },
    { label: "Skills", href: "#skills" },
    { label: "Events", href: "#events" },
    { label: "Contact", href: "#contact" },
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
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@300;400;500;600;700&display=swap');

        .custom-navbar {
          font-family: 'Space Grotesk', sans-serif;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          background: rgba(255, 255, 255, 0.95);
          backdrop-filter: blur(10px);
          border-bottom: 1px solid transparent;
        }

        .custom-navbar.scrolled {
          background: rgba(255, 255, 255, 0.98);
          backdrop-filter: blur(20px);
          box-shadow: 0 4px 30px rgba(0, 0, 0, 0.08);
          border-bottom: 1px solid rgba(0, 0, 0, 0.05);
        }

        .navbar-brand-custom {
          font-size: 1.5rem;
          font-weight: 700;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          transition: all 0.3s ease;
          position: relative;
        }

        .navbar-brand-custom::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 3px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          transition: width 0.3s ease;
        }

        .navbar-brand-custom:hover::after {
          width: 100%;
        }

        .nav-link-custom {
          color: #1a1a1a;
          font-weight: 500;
          font-size: 0.95rem;
          padding: 0.5rem 1rem;
          margin: 0 0.2rem;
          position: relative;
          transition: all 0.3s ease;
          text-decoration: none;
        }

        .nav-link-custom::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          transition: width 0.3s ease;
        }

        .nav-link-custom:hover,
        .nav-link-custom.active {
          color: #667eea;
        }

        .nav-link-custom:hover::before,
        .nav-link-custom.active::before {
          width: 80%;
        }

        .navbar-toggler-custom {
          border: none;
          background: transparent;
          padding: 0.5rem;
          position: relative;
          width: 30px;
          height: 30px;
          cursor: pointer;
        }

        .navbar-toggler-custom span {
          display: block;
          width: 25px;
          height: 3px;
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
          margin: 5px auto;
          transition: all 0.3s ease;
          border-radius: 3px;
        }

        .navbar-toggler-custom.active span:nth-child(1) {
          transform: rotate(45deg) translate(6px, 6px);
        }

        .navbar-toggler-custom.active span:nth-child(2) {
          opacity: 0;
        }

        .navbar-toggler-custom.active span:nth-child(3) {
          transform: rotate(-45deg) translate(6px, -6px);
        }

        @media (max-width: 991px) {
          .navbar-collapse-custom {
            background: rgba(255, 255, 255, 0.98);
            backdrop-filter: blur(20px);
            border-radius: 15px;
            margin-top: 1rem;
            padding: 1rem;
            box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
          }

          .nav-link-custom {
            padding: 0.75rem 1rem;
            margin: 0.2rem 0;
            border-radius: 8px;
          }

          .nav-link-custom:hover {
            background: rgba(102, 126, 234, 0.1);
          }
        }

        .navbar-container {
          max-width: 1200px;
          margin: 0 auto;
          padding: 0.75rem 1.5rem;
        }
      `}</style>

      <nav className={`custom-navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="navbar-container">
          <div className="d-flex justify-content-between align-items-center">
            <a
              className="navbar-brand-custom text-decoration-none"
              href="#home"
            >
              Asjath Ahamath
            </a>
            <button
              className="navbar-toggler-custom d-lg-none"
              type="button"
              data-bs-toggle="collapse"
              data-bs-target="#navbarNav"
              onClick={(e) => e.currentTarget.classList.toggle("active")}
            >
              <span></span>
              <span></span>
              <span></span>
            </button>
            <div
              className="collapse navbar-collapse navbar-collapse-custom"
              id="navbarNav"
            >
              <ul className="navbar-nav ms-auto d-flex align-items-center gap-1">
                {navItems.map((item) => (
                  <li className="nav-item" key={item.label}>
                    <a
                      className={`nav-link-custom ${
                        activeSection === item.href.slice(1) ? "active" : ""
                      }`}
                      href={item.href}
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </nav>

      <script
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
        defer
      ></script>
    </>
  );
}
