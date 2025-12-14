import React from "react";

const IntroSection = ({ title, content }) => (
  <section className="intro fade-in">
    <h2>{title}</h2>
    <p>{content}</p>
  </section>
);

export default IntroSection;
