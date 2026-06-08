import React from "react";
import "./Menu.css";

const Menu = () => {
  return (
    <section className="menu">
      <div className="menu-container">
        <h1 className="menu-title">Our Menu</h1>

        <p className="menu-text">
          We consider all the drivers of change gives you the components
          <br />
          you need to change to create a truly happens.
        </p>

        <div className="menu-buttons">
          <button className="menu-btn active">All</button>
          <button className="menu-btn">Breakfast</button>
          <button className="menu-btn">Main Dishes</button>
          <button className="menu-btn">Drinks</button>
          <button className="menu-btn">Desserts</button>
        </div>
      </div>
    </section>
  );
};

export default Menu;