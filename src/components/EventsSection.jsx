import React from "react";

export default function EventsSection() {
  const events = [
    {
      title: "Tech Conference 2024",
      category: "Conference",
      date: "March 2024",
      description:
        "Attended leading tech conference with talks on modern development practices.",
      icon: "🎤",
    },
    {
      title: "Hackathon Winner",
      category: "Hackathon",
      date: "January 2024",
      description:
        "Built an innovative solution and placed top 3 in a 24-hour hackathon.",
      icon: "🏆",
    },
    {
      title: "Web Development Workshop",
      category: "Workshop",
      date: "December 2023",
      description:
        "Completed intensive workshop on advanced React and performance optimization.",
      icon: "📚",
    },
  ];

  return (
    <section id="events" className="py-5 bg-light">
      <div className="container">
        <h2 className="display-5 fw-bold text-dark mb-5">
          Events & Achievements
        </h2>

        <div className="row">
          {events.map((event, index) => (
            <div key={index} className="col-md-6 col-lg-4 mb-4">
              <div
                className="card h-100 border-0 shadow-sm"
                style={{
                  borderLeft: "4px solid #14b8a6",
                  transition: "all 0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 10px 25px rgba(0, 0, 0, 0.1)";
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.boxShadow =
                    "0 0.125rem 0.25rem rgba(0, 0, 0, 0.075)";
                }}
              >
                <div className="card-body">
                  <div style={{ fontSize: "2.5rem", marginBottom: "1rem" }}>
                    {event.icon}
                  </div>

                  <span
                    className="badge mb-3"
                    style={{ backgroundColor: "#14b8a6" }}
                  >
                    {event.category}
                  </span>

                  <h5 className="card-title fw-bold text-dark mb-2">
                    {event.title}
                  </h5>

                  <p className="fw-semibold mb-3" style={{ color: "#14b8a6" }}>
                    {event.date}
                  </p>

                  <p className="card-text text-secondary">
                    {event.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
