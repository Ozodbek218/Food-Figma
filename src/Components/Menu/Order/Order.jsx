import React from "react";
import "./Order.css";

const Order = () => {
  const apps = [
    { name: "Uber", green: "Eats" },
    { name: "GRUBHUB" },
    { name: "Postmates" },
    { name: "DOORDASH" },
    { name: "foodpanda" },
    { name: "deliveroo" },
    { name: "instacart" },
    { name: "JUST EAT" },
    { name: "DiDi Food" },
  ];

  return (
    <section className="order">
      <div className="order-left">
        <h2>
          You can order
          <br />
          through apps
        </h2>

        <p>
          Lorem ipsum dolor sit amet consectetur
          <br />
          adipisicing elit enim bibendum sed et aliquet
          <br />
          aliquet risus tempor semper.
        </p>
      </div>

      <div className="order-right">
        {apps.map((app, index) => (
          <div className="app-card" key={index}>
            {app.green ? (
              <>
                <span>{app.name}</span>
                <span className="green">{app.green}</span>
              </>
            ) : (
              app.name
            )}
          </div>
        ))}
      </div>
    </section>
  );
};

export default Order;
