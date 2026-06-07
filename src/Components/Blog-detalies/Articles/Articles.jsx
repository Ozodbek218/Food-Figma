import React from "react";
import "./Articles.css";

import img1 from "../../../assets/img53.png";
import img2 from "../../../assets/img54.png";
import img3 from "../../../assets/img55.png";
import img4 from "../../../assets/img56.png";

const articles = [
  {
    id: 1,
    image: img1,
    date: "January 3, 2023",
    title: "How to prepare a delicious gluten free sushi",
  },
  {
    id: 2,
    image: img2,
    date: "January 3, 2023",
    title: "Exclusive baking lessons from the pastry king",
  },
  {
    id: 3,
    image: img3,
    date: "January 3, 2023",
    title: "How to prepare the perfect fries in an air fryer",
  },
  {
    id: 4,
    image: img4,
    date: "January 3, 2023",
    title: "How to prepare delicious chicken tenders",
  },
];

const Articles = () => {
  return (
    <section className="articles">
      <div className="articles-header">
        <h2>Read More Articles</h2>
        <p>
          We consider all the drivers of change gives you the components you
          need to change to create a truly happens.
        </p>
      </div>

      <div className="articles-grid">
        {articles.map((item) => (
          <div className="article-card" key={item.id}>
            <img src={item.image} alt={item.title} />

            <div className="article-content">
              <span>{item.date}</span>
              <h3>{item.title}</h3>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Articles;