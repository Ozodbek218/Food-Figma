import { useState } from "react";
 import heroBg from "../../assets/hero-bg.png";
 import Icon1 from "../../assets/icon1.png";
 import Icon2 from "../../assets/icon2.png";
 import Icon3 from "../../assets/icon3.png";
 import Icon4 from "../../assets/icon4.png";
 import foodimg from "../../assets/foodimg.png";
 import catering from "../../assets/image1.png";
 import birthday from "../../assets/image2.png";
 import wedding from "../../assets/image3.png";
 import events from "../../assets/image4.png";
 import del1 from "../../assets/image5.png";
 import del2 from "../../assets/image6.png";
 import del3 from "../../assets/image7.png";
 import "./Home.css";

const foodImgs = {
  about: foodimg,
  blog1:"https://www.foodandwine.com/thmb/XE8ubzwObCIgMw7qJ9CsqUZocNM=/1500x0/filters:no_upscale():max_bytes(150000):strip_icc()/MSG-Smash-Burger-FT-RECIPE0124-d9682401f3554ef683e24311abdf342b.jpg",
  blog2: "https://i0.wp.com/post.healthline.com/wp-content/uploads/2020/11/fries-fried-fryer-1296x728-header.jpg?w=1155&h=1528",
  blog3: "https://kfc.com.uz/admin/files/medium/medium_5785.png",
  blog4: "https://www.gazeta.uz/media/img/2023/10/Zld6qQ16972202364486_l.jpg",
  av1: "https://dileaders.com/recruitment/wp-content/uploads/sites/8/2024/08/Sophie-Robson-web.jpg",
  av2: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRwxs0-DfHTpvmTBdg19hxZO216WV26FZxD2A&s",
  av3: "https://ichef.bbci.co.uk/ace/standard/3840/cpsprodpb/eaaf/live/e78dcbf0-e277-11ef-bf78-8ba219386e40.jpg",
};



export default function BistroBliss() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
 <main>
  

        <section className="hero" style={{ backgroundImage: `url(${heroBg})` }}>
          <div className="hero-content">
            <h1>Best food for<br/><em>your taste</em></h1>
            <p>Discover delectable cuisine and unforgettable moments in our welcoming culinary haven.</p>
            <div className="hero-btns">
              <button className="btn-primary">Book a Table</button>
              <button className="btn-outline">Explore Menu</button>
            </div>
          </div>

        </section>

        <section className="section section-center">
          <h2 className="section-title">Browse Our Menu</h2>
          <p className="section-sub">From morning breakfasts to late-night desserts — every bite crafted with love.</p>
          <div className="menu-grid">
            {[
              { icon: Icon1, title: "Breakfast", desc: "Start your day with our nourishing and energizing morning selections." },
              { icon: Icon2, title: "Main Dishes", desc: "Hearty mains that celebrate bold flavors and seasonal produce." },
              { icon: Icon3, title: "Drinks", desc: "Refreshing beverages, craft cocktails, and artisan coffee blends." },
              { icon: Icon4, title: "Desserts", desc: "Sweet finales crafted by our in-house pastry artisans." },
            ].map(c => (
              <div key={c.title} className="menu-card">
                <div className="menu-icon"><img src={c.icon} alt={c.title} /></div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
                <a href="#" className="menu-link">Explore Menu →</a>
              </div>
            ))}
          </div>
        </section>

        <section className="section about">
          <div className="about-inner">
            <div className="about-img-wrap">
              <img src={foodImgs.about} alt="Restaurant" className="about-img-main"/>
              <div className="about-contact-card">
                <h4>Come and Visit Us</h4>
                <div className="contact-item">📞 (026) 897-5537</div>
                <div className="contact-item">✉️ hello@bistro.com</div>
                <div className="contact-item">📍 827 W. Central Ave, Los Angeles</div>
              </div>
            </div>
            <div className="about-text">
              <span className="section-label">Our Story</span>
              <h2 className="section-title">We provide healthy food for your family.</h2>
              <p>Our story began with a mission to create a unique dining experience that merges fine dining, exceptional service, and a vibrant ambiance. Rooted in city's rich culinary culture, we aim to honor our local roots while infusing a global palate.</p>
              <p>At Bistro, we believe that dining is not just about food but about the overall experience. Our staff members are known for their friendliness and dedication to creating unforgettable memories.</p>
              <button className="btn-primary">More About Us</button>
            </div>
          </div>
        </section>

        <section className="section">
          <h2 className="section-title">We also offer unique services for your events</h2>
          <div className="events-grid">
            {[
              { img: catering, title: "Caterings", desc: "Professional catering services for corporate and private events." },
              { img: birthday, title: "Birthdays", desc: "Make birthdays special with our curated celebration packages." },
              { img: wedding, title: "Weddings", desc: "Crafting unforgettable wedding dining experiences for both." },
              { img: events, title: "Events", desc: "From galas to intimate gatherings, we handle it all." },
            ].map(e => (
              <div key={e.title} className="event-card">
                <img src={e.img} alt={e.title}/>
                <div className="event-label">
                  <h4>{e.title}</h4>
                  <p>{e.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section delivery">
          <div className="delivery-inner">
            <div className="delivery-imgs">
              <div className="delivery-img">
                <img src={del1} alt="Chef cooking"/>
              </div>
              <div className="delivery-img">
                <img src={del2} alt="Food"/>
              </div>
              <div className="delivery-img">
                <img src={del3} alt="Food"/>
              </div>
            </div>
            <div>
              <span className="section-label" style={{color: "#e87a6a"}}>Delivery</span>
              <h2>Fastest Food Delivery in City</h2>
              <p>Our cloud kitchen gets your food piping hot and fresh to your door in record time using the best routes for both value and speed.</p>
              <ul className="delivery-features">
                <li><span className="feat-dot"/><span>Delivery within 30 minutes</span></li>
                <li><span className="feat-dot"/><span>Best Offer &amp; Prices</span></li>
                <li><span className="feat-dot"/><span>Online Services Available</span></li>
              </ul>
            </div>
          </div>
        </section>

        <section className="section testimonials section-center">
          <span className="section-label">Reviews</span>
          <h2 className="section-title">What Our Customers Say</h2>
          <p className="section-sub">Real stories from real guests who fell in love with Bistro Bliss.</p>
          <div className="testimonials-grid">
            {[
              { quote: '"The best restaurant"', text: "Last night, we dined at this place and were simply blown away. From the moment we stepped in, we were enveloped in an inviting atmosphere and greeted with warm smiles.", name: "Sophia Gibson", loc: "Los Angeles, CA", img: foodImgs.av1 },
              { quote: '"Simply delicious"', text: "Place exceeded my expectations on all fronts. The ambiance was cozy and relaxed, making it a perfect venue for our anniversary dinner. Each dish was well prepared and beautifully presented.", name: "Mike Cannon", loc: "San Diego, CA", img: foodImgs.av2 },
              { quote: '"One of a kind restaurant"', text: "The culinary experience at this place is first to none. The atmosphere is vibrant, the food — cutting art of extraordinary. This food was the highlight of my evening. Highly recommended.", name: "Andy Smith", loc: "San Francisco, CA", img: foodImgs.av3 },
            ].map(t => (
              <div key={t.name} className="testi-card">
                <div className="stars">★★★★★</div>
                <div className="testi-quote">{t.quote}</div>
                <p className="testi-text">{t.text}</p>
                <div className="testi-author">
                  <div className="testi-avatar"><img src={t.img} alt={t.name}/></div>
                  <div>
                    <div className="testi-name">{t.name}</div>
                    <div className="testi-loc">{t.loc}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="section blog">
          <div className="blog-top">
            <div>
              <span className="section-label">Articles</span>
              <h2 className="section-title" style={{marginBottom:0}}>Our Blog &amp; Articles</h2>
            </div>
            <button className="btn-primary">Read All Articles</button>
          </div>
          <div className="blog-grid">
            <div className="blog-main">
              <a href={foodImgs.av1} target="_blank" rel="noopener noreferrer"><img src={foodImgs.blog1} alt="Burger"/></a>
              <div className="blog-body">
                <div className="blog-date">January 5, 2023</div>
                <h3>The secret tips & tricks to prepare a perfect burger & pizza for our customers</h3>
                <p>Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt — follow our recipe instructions.</p>
              </div>
            </div>
            <div className="blog-side">
              {[
                { img: foodImgs.blog2, title: "3 great place restaurants you should visit this city", date: "January 5, 2023" },
                { img: foodImgs.blog3, title: "2 delicious cheesecake recipes you can prepare", date: "January 5, 2023" },
                { img: foodImgs.blog4, title: "How to compare the perfect french fries in air fryer", date: "January 5, 2023" },
              ].map((b, i) => {
                const avatarHref = i === 0 ? foodImgs.av2 : i === 1 ? foodImgs.av3 : foodImgs.av1;
                return (
                  <div key={b.title} className="blog-small">
                    <a href={avatarHref} target="_blank" rel="noopener noreferrer"><img src={b.img} alt={b.title}/></a>
                    <div className="blog-small-body">
                      <div className="blog-date">{b.date}</div>
                      <h4>{b.title}</h4>
                    </div>
                  </div>
                )
              })}
            </div>
            <div className="blog-side" style={{gridColumn: "3"}}>
              {[
                { img: foodImgs.blog3, title: "How to make delicious chicken tenders at home", date: "January 5, 2023" },
                { img: foodImgs.blog4, title: "3 great place restaurants you should visit in this city", date: "January 5, 2023" },
                { img: foodImgs.blog2, title: "5 delicious cheesecake recipes you can prepare tonight", date: "January 5, 2023" },
              ].map((b, i) => {
                const avatarHref = i === 0 ? foodImgs.av3 : i === 1 ? foodImgs.av1 : foodImgs.av2;
                return (
                  <div key={b.title} className="blog-small">
                    <a href={avatarHref} target="_blank" rel="noopener noreferrer"><img src={b.img} alt={b.title}/></a>
                    <div className="blog-small-body">
                      <div className="blog-date">{b.date}</div>
                      <h4>{b.title}</h4>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>
          </section>
      </main>

     
    </>
  );
}