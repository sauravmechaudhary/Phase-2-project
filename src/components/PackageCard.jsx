import React from "react";

const PackageCard = ({ name, price, description }) => (
  <div className="package">
    <h2>{name}</h2>
    <p className="price">{price}</p>
    <p>{description}</p>
  </div>
);

export default PackageCard;
