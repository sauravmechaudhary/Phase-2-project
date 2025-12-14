import React from "react";
import HomePic from "../assets/home-pic.png";

const Home = () => (
  <div className="home-page">
    <section className="hero">
      <div className="hero-text">
        <h1>Memorable Moments, Planned with Care</h1>
        <p className="lead">
          We design beautiful weddings, joyful baby showers, proud graduations, seamless university events, and curated travel experiences.
        </p>
      </div>
      <div className="hero-image">
        <img src={HomePic} alt="Event Collage - Weddings, Graduations, and Celebrations" />
      </div>
    </section>

    <section className="intro fade-in">
      <h2>Creating Experiences That Last a Lifetime</h2>
      <p>
        At Raditya Films, we believe every moment tells a story worth remembering. 
        Our team helps people celebrate life’s most important milestones through thoughtful planning and storytelling.
      </p>
    </section>
  </div>
);

export default Home;
