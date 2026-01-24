import React, { useState, useEffect } from "react";

export default function Navigation() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);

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
          if (rect.top <= 120 && rect.bottom >= 120) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu when a link is clicked
  const handleNavClick = () => {
    const navbarCollapse = document.getElementById("navbarNav");
    const navbarToggler = document.querySelector(".navbar-toggler-custom");

    if (navbarCollapse && window.bootstrap) {
      const instance =
        window.bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
      instance.hide();
    }

    if (navbarToggler) {
      navbarToggler.classList.remove("active");
    }
  };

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
      {/* Bootstrap CSS */}
      <link
        href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/css/bootstrap.min.css"
        rel="stylesheet"
      />

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@400;500;600;700&display=swap');

        .custom-navbar {
          font-family: 'Space Grotesk', sans-serif;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.3s ease;
          background: rgba(10, 10, 10, 0.85);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(0, 255, 157, 0.1);
        }

        .custom-navbar.scrolled {
          background: rgba(10, 10, 10, 0.95);
          box-shadow: 0 4px 20px rgba(0, 255, 157, 0.1);
        }

        .navbar-container {
          max-width: 1400px;
          margin: 0 auto;
          padding: 1rem 1.5rem;
        }

        .navbar-brand-custom {
          font-size: 1.6rem;
          font-weight: 700;
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          text-decoration: none;
        }

        .nav-link-custom {
          color: #888;
          font-weight: 500;
          font-size: 0.95rem;
          padding: 0.5rem 1.1rem;
          transition: all 0.3s ease;
          text-decoration: none;
          border-radius: 8px;
        }

        .nav-link-custom:hover,
        .nav-link-custom.active {
          color: #00ff9d;
          background: rgba(0, 255, 157, 0.08);
        }

        /* Hamburger */
        .navbar-toggler-custom {
          border: none;
          background: transparent;
          width: 36px;
          height: 36px;
          padding: 0;
          position: relative;
          cursor: pointer;
          z-index: 10;
        }

        .navbar-toggler-custom span {
          display: block;
          width: 26px;
          height: 3px;
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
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

        /* Mobile collapse panel */
        @media (max-width: 991px) {
          .navbar-collapse-custom.show {
            background: rgba(10, 10, 10, 0.98);
            backdrop-filter: blur(30px);
            border-radius: 14px;
            margin-top: 1rem;
            padding: 1.25rem;
            box-shadow: 0 10px 40px rgba(0, 255, 157, 0.2);
          }

          .navbar-nav {
            flex-direction: column;
            width: 100%;
          }

          .nav-link-custom {
            display: block;
            width: 100%;
            text-align: left;
            padding: 0.75rem 1rem;
            margin: 0.25rem 0;
          }
        }

        /* Desktop */
        @media (min-width: 992px) {
          .navbar-nav {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 50px;
            padding: 0.3rem 0.5rem;
            display: flex;
            gap: 0.2rem;
          }
        }
      `}</style>

      <nav className={`custom-navbar ${scrolled ? "scrolled" : ""}`}>
        <div className="navbar-container">
          <div className="d-flex justify-content-between align-items-center">
            <a className="navbar-brand-custom" href="#home">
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
              className="navbar-collapse-custom collapse navbar-collapse"
              id="navbarNav"
            >
              <ul className="navbar-nav ms-auto">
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

      {/* Bootstrap JS */}
      <script
        src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.0/dist/js/bootstrap.bundle.min.js"
        defer
      ></script>
    </>
  );
}
