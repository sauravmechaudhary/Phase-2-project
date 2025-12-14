import React from "react";
import { NavLink } from "react-router-dom";

const Header = () => (
  <header>
    <div className="brand">
      <div className="logo">R</div> Raditya Films
    </div>
    <nav>
      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/categories">Categories</NavLink>
      <NavLink to="/packages">Packages</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/contact">Contact</NavLink>
    </nav>
  </header>
);

export default Header;
