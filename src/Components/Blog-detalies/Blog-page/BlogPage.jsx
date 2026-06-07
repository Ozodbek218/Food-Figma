import React from "react";
import "./BlogPage.css";

import img1 from "../../../assets/img50.png";
import img2 from "../../../assets/img51.png";
const BlogPage = () => {
  return (
    <div className="blog-container">
      <h1 className="blog-title">
        The secret tips & tricks to prepare a
        <br />
        perfect burger & pizza for our customers
      </h1>

      <img src={img1} alt="Food" className="blog-image" />

      <div className="blog-content">
        <h3>What do you need to prepare a home-made burger?</h3>

        <p>
          Creating the perfect burger and pizza is an art, combining
          ingredients, techniques, and passion to craft dishes that truly
          delight the palate. Today, we'll unveil some closely guarded secrets
          and insider tips for mastering these beloved staples of the culinary
          world.
        </p>

        <ol>
          <li>
            <strong>Quality Beef:</strong> The heart of a perfect burger is
            top-notch beef.
          </li>
          <li>
            <strong>Seasoning:</strong> Simplicity is key here.
          </li>
          <li>
            <strong>Don't Overwork the Meat:</strong> When forming your patties,
            be gentle.
          </li>
          <li>
            <strong>Cooking:</strong> High heat is crucial.
          </li>
          <li>
            <strong>Resting:</strong> Allow your cooked burgers to rest for a
            few minutes.
          </li>
        </ol>

        <h3>What are the right ingredients to make it delicious?</h3>

        <p>
          Creating the perfect burger and pizza is an art, combining
          ingredients, techniques, and passion to craft dishes that truly
          delight the palate.
        </p>

        <ol>
          <li>
            <strong>Quality Beef:</strong> The heart of a perfect burger is
            top-notch beef.
          </li>
          <li>
            <strong>Seasoning:</strong> Simplicity is key here.
          </li>
          <li>
            <strong>Don't Overwork the Meat:</strong> Be gentle.
          </li>
          <li>
            <strong>Cooking:</strong> High heat is crucial.
          </li>
          <li>
            <strong>Resting:</strong> Allow burgers to rest.
          </li>
        </ol>
      </div>

      <img src={img2} alt="Fries" className="blog-image second-image" />

      <div className="blog-content">
        <h3>What are the right ingredients to make it delicious?</h3>

        <p>
          Proin faucibus nec mauris a sodales, sed elementum mi tincidunt. Sed
          eget viverra egestas nulla in consequat. Fusce sodales augue a
          accumsan. Cras sollicitudin, ligula porttitor eu, consequat vitae,
          eleifend ac, enim.
        </p>
      </div>
    </div>
  );
};

export default BlogPage;