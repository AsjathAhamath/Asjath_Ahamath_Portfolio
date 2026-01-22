import React from "react";

export default function AboutSection() {
  return (
    <section id="about" className="py-5 bg-white">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-lg-5 mb-4 mb-lg-0 text-center">
            <div
              className="rounded"
              style={{
                width: "100%",
                maxWidth: "300px",
                height: "380px",
                background: "linear-gradient(135deg, #c2fce2 0%, #14b8a6 100%)",
                margin: "0 auto",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "4rem",
                boxShadow: "0 10px 30px rgba(0, 0, 0, 0.1)",
              }}
            >
              📷
            </div>
          </div>

          <div className="col-lg-7">
            <h2 className="display-5 fw-bold text-dark mb-4">About Me</h2>

            <p className="lead text-secondary mb-3">
              I'm a Software Engineering undergraduate with a passion for
              building elegant solutions to complex problems. With hands-on
              experience in modern development practices, I thrive in
              collaborative environments where I can contribute to meaningful
              projects.
            </p>

            <p className="lead text-secondary mb-3">
              My journey in tech has been driven by curiosity and a
              problem-solving mindset. I'm particularly interested in full-stack
              development, cloud technologies, and creating user-centered
              applications that make a real impact.
            </p>

            <p className="lead text-secondary mb-4">
              Currently seeking an internship opportunity where I can apply my
              technical skills, learn from experienced professionals, and
              contribute to meaningful projects that challenge me to grow.
            </p>

            <div>
              <h4 className="fw-bold text-dark mb-3">Key Interests:</h4>
              <ul className="list-unstyled text-secondary">
                <li className="mb-2">✓ Full-Stack Web Development</li>
                <li className="mb-2">✓ Cloud Architecture</li>
                <li className="mb-2">✓ Mobile Development</li>
                <li className="mb-2">✓ User Experience Design</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
