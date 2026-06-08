import React from "react";
import "./Blog.css";

import img9 from "../../../assets/img9.png";
import img10 from "../../../assets/img10.png";
import img11 from "../../../assets/img11.png";
import img12 from "../../../assets/img12.png";
import img13 from "../../../assets/img13.png";
import img14 from "../../../assets/img14.png";
import img15 from "../../../assets/img15.png";
import img16 from "../../../assets/img16.png";
import img17 from "../../../assets/img17.png";
import img18 from "../../../assets/img18.png";
import img19 from "../../../assets/img19.png";
import img20 from "../../../assets/img20.png";

const blogs = [
  {
    img: img9,
    title: "How to prepare a delicious gluten free sushi",
  },
  {
    img: img10,
    title: "Exclusive baking lessons from the pastry king",
  },
  {
    img: img11,
    title: "How to prepare the perfect fries in an air fryer",
  },
  {
    img: img12,
    title: "How to prepare delicious chicken tenders",
  },
  {
    img: img13,
    title: "5 great cooking gadgets you can buy to save time",
  },
  {
    img: img14,
    title: "The secret tips & tricks to prepare a perfect burger",
  },
  {
    img: img15,
    title: "7 delicious cheesecake recipes you can prepare",
  },
  {
    img: img16,
    title: "5 great pizza restaurants you should visit this city",
  },
  {
    img: img17,
    title: "5 great cooking gadgets you can buy to save time",
  },
  {
    img: img18,
    title: "How to prepare a delicious gluten free sushi",
  },
  {
    img: img19,
    title: "Top 20 simple and quick desserts for kids",
  },
  {
    img: img20,
    title: "Top 20 simple and quick desserts for kids",
  },
];

const Blog = () => {
  return (
    <section className="blog">
      <div className="blog-container">
        <h1>Our Blog & Articles</h1>

        <p className="blog-subtitle">
          We consider all the drivers of change gives you the components you
          need to change to create a truly happens.
        </p>

        <div className="blog-grid">
          {blogs.map((item, index) => (
            <div className="blog-card" key={index}>
              <div className="blog-image2">
                <img src={item.img} alt="" />
              </div>

              <div className="blog-content">
                <span>January 3, 2023</span>
                <h3>{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Blog;