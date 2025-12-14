import React from "react";

const About = () => (
  <div className="about-page">
    <section className="hero-banner">
      <h1>About Us</h1>
      <p>Capturing life’s most beautiful moments with creativity and care.</p>
    </section>

    <main>
      <div className="card glass fade-in">
        <p>
          At <strong>Raditya Films</strong>, we believe every moment tells a story worth remembering.
          Our creative studio helps people celebrate life’s milestones with thoughtful planning and beautiful storytelling.
        </p>
      </div>

      <h2 style={{ marginTop: "40px" }}>Our Team</h2>
      <section className="team fade-in">
        <div className="person">
          <div className="avatar" aria-label="Raditya Dahal">SC</div>
          <div><strong>Raditya Dahal</strong> — Director</div>
        </div>
        <div className="person">
          <div className="avatar" aria-label="Saurav Chaudhary">BP</div>
          <div><strong>Saurav Chaudhary</strong> — Video Editor</div>
        </div>
        <div className="person">
          <div className="avatar" aria-label="Binaya Maharjan">BM</div>
          <div><strong>Binaya Maharjan</strong> — Styling</div>
        </div>
      </section>
    </main>
  </div>
);

export default About;
