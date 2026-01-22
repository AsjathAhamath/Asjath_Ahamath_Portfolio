import React from "react";

export default function EducationSection() {
  const education = [
    {
      year: "2022 - Present",
      degree: "BEng Software Engineer",
      institute: "University Name",
      status: "Currently Pursuing",
    },
    {
      year: "2020 - 2022",
      degree: "HND Computing",
      institute: "College Name",
      status: "Completed",
    },
    {
      year: "2018 - 2020",
      degree: "NVQ Graphic Design",
      institute: "Institute Name",
      status: "Completed",
    },
  ];

  return (
    <section id="education" className="py-5 bg-dark text-white">
      <div className="container">
        <h2 className="display-5 fw-bold mb-5">Education</h2>

        {/* Timeline */}
        <div className="row">
          <div className="col-lg-8 offset-lg-2">
            {education.map((item, index) => (
              <div key={index} className="d-flex mb-4 position-relative">
                {/* Timeline dot */}
                <div className="d-flex flex-column align-items-center">
                  <div
                    className="rounded-circle"
                    style={{
                      width: "16px",
                      height: "16px",
                      backgroundColor: "#14b8a6",
                      marginTop: "8px",
                    }}
                  ></div>
                  {index !== education.length - 1 && (
                    <div
                      style={{
                        width: "2px",
                        height: "100px",
                        backgroundColor: "rgba(20, 184, 166, 0.3)",
                        margin: "8px 0",
                      }}
                    ></div>
                  )}
                </div>

                {/* Content card */}
                <div className="ms-4 flex-grow-1">
                  <div
                    className="card bg-dark border border-secondary p-4"
                    style={{ borderColor: "#14b8a6 !important" }}
                  >
                    <div className="d-flex justify-content-between align-items-start mb-2">
                      <h5 className="card-title fw-bold text-white mb-0">
                        {item.degree}
                      </h5>
                      <span
                        className="badge"
                        style={{ backgroundColor: "#14b8a6" }}
                      >
                        {item.year}
                      </span>
                    </div>
                    <p className="text-secondary mb-2">{item.institute}</p>
                    <p className="text-muted small">{item.status}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
