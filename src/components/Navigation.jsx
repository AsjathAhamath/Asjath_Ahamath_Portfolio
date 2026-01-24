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

  // Close mobile menu when navigation link is clicked
  const handleNavClick = () => {
    const navbarCollapse = document.getElementById("navbarNav");
    const navbarToggler = document.querySelector(".navbar-toggler-custom");

    // Use Bootstrap API only
    if (navbarCollapse && window.bootstrap) {
      const collapseInstance =
        window.bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
      collapseInstance.hide();
    }

    // Remove active animation from hamburger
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

        /* Header Navigation */
        .custom-navbar {
          font-family: 'Space Grotesk', sans-serif;
          position: fixed;
          top: 0;
          left: 0;
          right: 0;
          z-index: 1000;
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
          background: rgba(10, 10, 10, 0.85);
          backdrop-filter: blur(20px);
          border-bottom: 1px solid rgba(0, 255, 157, 0.1);

        }

        /* Gradient background */
        .navbar-bg {
          position: absolute;
          inset: 0;
          background: 
            radial-gradient(circle at 20% 50%, rgba(0, 255, 157, 0.05) 0%, transparent 50%),
            radial-gradient(circle at 80% 50%, rgba(0, 184, 255, 0.05) 0%, transparent 50%);
          pointer-events: none;
        }

        /* Grid pattern */
        .navbar-grid {
          position: absolute;
          inset: 0;
          background-image: 
            linear-gradient(rgba(0, 255, 157, 0.03) 1px, transparent 1px),
            linear-gradient(90deg, rgba(0, 255, 157, 0.03) 1px, transparent 1px);
          background-size: 30px 30px;
          pointer-events: none;
        }

        .custom-navbar.scrolled {
          background: rgba(10, 10, 10, 0.95);
          backdrop-filter: blur(30px);
          box-shadow: 0 4px 30px rgba(0, 255, 157, 0.1);
          border-bottom: 1px solid rgba(0, 255, 157, 0.15);
        }

        .navbar-container {
          position: relative;
          z-index: 2;
          max-width: 1400px;
          margin: 0 auto;
          padding: 1rem 2rem;
        }

        /* Brand Logo */
        .navbar-brand-custom {
          font-size: 1.75rem;
          font-weight: 700;
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          transition: all 0.3s ease;
          position: relative;
          display: inline-block;
        }

        .navbar-brand-custom::after {
          content: '';
          position: absolute;
          bottom: -4px;
          left: 0;
          width: 0;
          height: 3px;
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
          transition: width 0.3s ease;
          border-radius: 2px;
        }

        .navbar-brand-custom:hover::after {
          width: 100%;
        }

        /* Navigation Links */
        .nav-link-custom {
          color: #888;
          font-weight: 500;
          font-size: 0.95rem;
          padding: 0.5rem 1.25rem;
          margin: 0 0.25rem;
          position: relative;
          transition: all 0.3s ease;
          text-decoration: none;
          display: inline-block;
        }

        .nav-link-custom::before {
          content: '';
          position: absolute;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          width: 0;
          height: 2px;
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
          transition: width 0.3s ease;
          border-radius: 2px;
        }

        .nav-link-custom::after {
          content: '';
          position: absolute;
          inset: 0;
          background: rgba(0, 255, 157, 0.05);
          border-radius: 8px;
          opacity: 0;
          transition: opacity 0.3s ease;
          z-index: -1;
        }

        .nav-link-custom:hover,
        .nav-link-custom.active {
          color: #00ff9d;
        }

        .nav-link-custom:hover::before,
        .nav-link-custom.active::before {
          width: 70%;
        }

        .nav-link-custom:hover::after {
          opacity: 1;
        }

        .nav-link-custom.active {
          color: #00ff9d;
          font-weight: 600;
        }

        /* Mobile Menu Toggle */
        .navbar-toggler-custom {
          border: none;
          background: transparent;
          padding: 0.5rem;
          position: relative;
          width: 35px;
          height: 35px;
          cursor: pointer;
          z-index: 10;
        }

        .navbar-toggler-custom span {
          display: block;
          width: 28px;
          height: 3px;
          background: linear-gradient(135deg, #00ff9d 0%, #00b8ff 100%);
          margin: 5px auto;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          border-radius: 3px;
        }

        .navbar-toggler-custom.active span:nth-child(1) {
          transform: rotate(45deg) translate(7px, 7px);
        }

        .navbar-toggler-custom.active span:nth-child(2) {
          opacity: 0;
          transform: translateX(-20px);
        }

        .navbar-toggler-custom.active span:nth-child(3) {
          transform: rotate(-45deg) translate(7px, -7px);
        }

        /* Tablet adjustments (992px - 1199px) */
        @media (max-width: 1199px) and (min-width: 992px) {
          .navbar-container {
            padding: 1rem 1.5rem;
          }

          .nav-link-custom {
            padding: 0.5rem 0.85rem;
            font-size: 0.88rem;
          }
        }

        /* Medium devices (768px - 991px) */
        @media (max-width: 991px) and (min-width: 768px) {
          .navbar-container {
            padding: 1rem 1.5rem;
          }

          .navbar-brand-custom {
            font-size: 1.6rem;
          }

          .navbar-collapse-custom.show,
          .navbar-collapse-custom.collapsing {
            background: rgba(10, 10, 10, 0.98);
            backdrop-filter: blur(30px);
            border: 1px solid rgba(0, 255, 157, 0.15);
            border-radius: 15px;
            margin-top: 1rem;
            padding: 1.5rem;
            box-shadow: 0 10px 40px rgba(0, 255, 157, 0.2);
          }

          .navbar-nav {
            flex-direction: column !important;
            align-items: stretch !important;
            width: 100%;
          }

          .nav-item {
            width: 100%;
          }

          .nav-link-custom {
            padding: 0.875rem 1.25rem;
            margin: 0.3rem 0;
            border-radius: 10px;
            display: block !important;
            width: 100%;
            text-align: left;
          }

          .nav-link-custom::before {
            display: none;
          }

          .nav-link-custom:hover::after,
          .nav-link-custom.active::after {
            opacity: 1;
            background: rgba(0, 255, 157, 0.1);
          }

          .nav-link-custom.active {
            border-left: 3px solid #00ff9d;
          }
        }

        /* Mobile Menu (320px - 767px) */
        @media (max-width: 767px) {
          .navbar-container {
            padding: 0.875rem 1rem;
          }

          .navbar-brand-custom {
            font-size: 1.4rem;
          }

          .navbar-collapse-custom.show,
          .navbar-collapse-custom.collapsing {
            background: rgba(10, 10, 10, 0.98);
            backdrop-filter: blur(30px);
            border: 1px solid rgba(0, 255, 157, 0.15);
            border-radius: 15px;
            margin-top: 1rem;
            padding: 1.25rem;
            box-shadow: 0 10px 40px rgba(0, 255, 157, 0.2);
          }

          .navbar-nav {
            flex-direction: column !important;
            align-items: stretch !important;
            width: 100%;
          }

          .nav-item {
            width: 100%;
          }

          .nav-link-custom {
            padding: 0.75rem 1rem;
            margin: 0.25rem 0;
            border-radius: 8px;
            display: block !important;
            width: 100%;
            text-align: left;
            font-size: 0.9rem;
          }

          .nav-link-custom::before {
            display: none;
          }

          .nav-link-custom:hover::after,
          .nav-link-custom.active::after {
            opacity: 1;
            background: rgba(0, 255, 157, 0.1);
          }

          .nav-link-custom.active {
            border-left: 3px solid #00ff9d;
          }
        }

        /* Desktop adjustments (≥992px) */
        @media (min-width: 992px) {
          .navbar-collapse-custom {
            display: flex !important;
            visibility: visible !important;
            flex-basis: auto;
          }

          .navbar-nav {
            background: rgba(255, 255, 255, 0.02);
            border: 1px solid rgba(255, 255, 255, 0.05);
            border-radius: 50px;
            padding: 0.3rem 0.5rem;
            display: flex !important;
            flex-direction: row !important;
            flex-wrap: nowrap;
            align-items: center;
            gap: 0.15rem;
          }

          .nav-item {
            display: inline-block;
          }

          .nav-link-custom {
            white-space: nowrap;
            display: inline-block !important;
          }
        }

        /* Large Desktop (≥1400px) */
        @media (min-width: 1400px) {
          .navbar-container {
            padding: 1rem 2.5rem;
          }

          .nav-link-custom {
            padding: 0.5rem 1.4rem;
            font-size: 1rem;
          }
        }

        /* Extra small devices (≤320px) */
        @media (max-width: 320px) {
          .navbar-brand-custom {
            font-size: 1.25rem;
          }

          .nav-link-custom {
            font-size: 0.85rem;
            padding: 0.65rem 0.875rem;
          }
        }

        /* Smooth animations */
        * {
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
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
                      onClick={handleNavClick}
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
