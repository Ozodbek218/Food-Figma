import React from 'react'
import Logo from "../../assets/logo.png"
import "./Footer.css"

const Footer = () => {

  const foodImgs = {
  hero1: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600&q=80",
  hero2: "https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400&q=80",
  hero3: "https://images.unsplash.com/photo-1482049016688-2d3e1b311543?w=400&q=80",
  about: "https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=700&q=80",
  catering: "https://images.unsplash.com/photo-1555244162-803834f70033?w=400&q=80",
  birthday: "https://images.unsplash.com/photo-1464349095431-e9a21285b5f3?w=400&q=80",
  wedding: "https://images.unsplash.com/photo-1519225421980-715cb0215aed?w=400&q=80",
  events: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?w=400&q=80",
  del1: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600&q=80",
  del2: "https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?w=400&q=80",
  del3: "https://images.unsplash.com/photo-1565958011703-44f9829ba187?w=400&q=80",
  blog1: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=700&q=80",
  blog2: "https://images.unsplash.com/photo-1576107232684-1279f4c8c41b?w=300&q=80",
  blog3: "https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=300&q=80",
  blog4: "https://images.unsplash.com/photo-1565299507177-b0ac66763828?w=300&q=80",
  insta1: "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=200&q=80",
  insta2: "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=200&q=80",
  insta3: "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=200&q=80",
  insta4: "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=200&q=80",
  insta5: "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=200&q=80",
  insta6: "https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=200&q=80",
  av1: "https://i.pravatar.cc/80?img=47",
  av2: "https://i.pravatar.cc/80?img=32",
  av3: "https://i.pravatar.cc/80?img=57",
};

  return (
    <div>
      <footer>
        <div className="footer-grid">
          <div className="footer-brand">
            <img src={Logo} alt="Logo" className="footer-logo" />
            <div className="footer-logo-text"> Bistro Bliss</div>
            <p>We craft unforgettable dining experiences rooted in local flavor and global inspiration. Come hungry, leave happy.</p>
            <div className="footer-socials">
              {[ "f","t","in","yt"].map(s => (
                <a key={s} href="#" className="social-btn">{s}</a>
              ))}
            </div>
          </div>
          <div className="footer-col">
            <h5>Pages</h5>
            <ul>
              {["Home","About Us","Menu","Blog","Pricing","Gallery","Contact Us"].map(p => (
                <li key={p}><a href="#">{p}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h5>Utility Pages</h5>
            <ul>
              {["Start Here","Styleguide","Password Protected","404 Not Found","Licenses","Changelog","View More"].map(p => (
                <li key={p}><a href="#">{p}</a></li>
              ))}
            </ul>
          </div>
          <div className="footer-col">
            <h5>Follow Us On Instagram</h5>
            <div className="footer-insta">
              {[foodImgs.insta1,foodImgs.insta2,foodImgs.insta3,foodImgs.insta4,foodImgs.insta5,foodImgs.insta6].map((img, i) => (
                <div key={i} className="insta-img"><img src={img} alt="Instagram"/></div>
              ))}
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>Copyright © 2023 Hashtag Developer. All Rights Reserved</span>
        </div>
      </footer>
    </div>
  )
}

export default Footer