import React from "react";

const HeroBanner = ({ title, subtitle, buttonText, buttonLink, image }) => (
  <section className="hero fade-in">
    <div className="hero-text">
      <h1>{title}</h1>
      <p className="lead">{subtitle}</p>
      {buttonText && buttonLink && <a className="btn btn-primary" href={buttonLink}>{buttonText}</a>}
    </div>
    {image && (
      <div className="hero-image">
        <img src={image} alt="Hero Banner" />
      </div>
    )}
  </section>
);

export default HeroBanner;
