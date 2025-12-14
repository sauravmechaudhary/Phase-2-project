import React from "react";

const Packages = () => (
  <div className="packages-page">
    <section className="packages fade-in">
      <h1>Packages & Pricing</h1>
      <div className="packages-box">
        <div className="package">
          <h2>Basic</h2>
          <p className="price">€1,200</p>
          <p>Essential coverage for your special day with high-quality edits.</p>
        </div>
        <div className="package">
          <h2>Premium</h2>
          <p className="price">€3,500</p>
          <p>Full-day coverage, multiple camera angles, and cinematic editing.</p>
        </div>
        <div className="package">
          <h2>Luxury</h2>
          <p className="price">€8,500+</p>
          <p>All-inclusive experience with drones, highlights film, and extras.</p>
        </div>
      </div>
    </section>
  </div>
);

export default Packages;
