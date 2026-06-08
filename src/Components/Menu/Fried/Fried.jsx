import React from "react";
import "./Fried.css";
import img1 from "../../../assets/img1.png";
import img2 from "../../../assets/img2.png";
import img3 from "../../../assets/img3.png";
import img4 from "../../../assets/img4.png";
import img5 from "../../../assets/img5.png";
import img6 from "../../../assets/img6.png";
import img7 from "../../../assets/img7.png";
import img8 from "../../../assets/img8.png";

const Fried = () => {
  return (
    <div className="container5">
      <div className="container3">
        <div className="fried-card">
          <div className="fried-img-box">
            <img src={img1} alt="Fried Eggs" className="fried-img" />
          </div>

          <div className="fried-content">
            <h2 className="fried-price">$ 9.99</h2>

            <h3 className="fried-title">Fried Eggs</h3>

            <p className="fried-desc">
              Made with eggs, lettuce, salt, oil
              <br />
              and other ingredients.
            </p>
          </div>
        </div>

        <div className="fried-card">
          <div className="fried-img-box">
            <img src={img2} alt="Fried Eggs" className="fried-img" />
          </div>

          <div className="fried-content">
            <h2 className="fried-price">$ 15.99</h2>

            <h3 className="fried-title">Hawaiian Pizza</h3>

            <p className="fried-desc">
              Made with eggs, lettuce, salt, oil
              <br />
              and other ingredients.
            </p>
          </div>
        </div>

        <div className="fried-card">
          <div className="fried-img-box">
            <img src={img3} alt="Fried Eggs" className="fried-img" />
          </div>

          <div className="fried-content">
            <h2 className="fried-price">$ 7.25</h2>

            <h3 className="fried-title">Martinez Cocktail</h3>

            <p className="fried-desc">
              Made with eggs, lettuce, salt, oil
              <br />
              and other ingredients.
            </p>
          </div>
        </div>

        <div className="fried-card">
          <div className="fried-img-box">
            <img src={img4} alt="Fried Eggs" className="fried-img" />
          </div>

          <div className="fried-content">
            <h2 className="fried-price">$ 20.99</h2>

            <h3 className="fried-title">Butterscotch Cake</h3>

            <p className="fried-desc">
              Made with eggs, lettuce, salt, oil
              <br />
              and other ingredients.
            </p>
          </div>
        </div>
      </div>

      <div className="container3">
        <div className="fried-card">
          <div className="fried-img-box">
            <img src={img5} alt="Fried Eggs" className="fried-img" />
          </div>

          <div className="fried-content">
            <h2 className="fried-price">$ 5.89</h2>

            <h3 className="fried-title">Mint Lemonade</h3>

            <p className="fried-desc">
              Made with eggs, lettuce, salt, oil
              <br />
              and other ingredients.
            </p>
          </div>
        </div>

        <div className="fried-card">
          <div className="fried-img-box">
            <img src={img6} alt="Fried Eggs" className="fried-img" />
          </div>

          <div className="fried-content">
            <h2 className="fried-price">$ 18.05</h2>

            <h3 className="fried-title">Chocolate Icecre</h3>

            <p className="fried-desc">
              Made with eggs, lettuce, salt, oil
              <br />
              and other ingredients.
            </p>
          </div>
        </div>

        <div className="fried-card">
          <div className="fried-img-box">
            <img src={img7} alt="Fried Eggs" className="fried-img" />
          </div>

          <div className="fried-content">
            <h2 className="fried-price">$ 12.55</h2>

            <h3 className="fried-title">Cheese Burger</h3>

            <p className="fried-desc">
              Made with eggs, lettuce, salt, oil
              <br />
              and other ingredients.
            </p>
          </div>
        </div>

        <div className="fried-card">
          <div className="fried-img-box">
            <img src={img8} alt="Fried Eggs" className="fried-img" />
          </div>

          <div className="fried-content">
            <h2 className="fried-price">$ 12.99</h2>

            <h3 className="fried-title">Classic Waffles</h3>

            <p className="fried-desc">
              Made with eggs, lettuce, salt, oil
              <br />
              and other ingredients.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Fried;
