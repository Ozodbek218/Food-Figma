import { useState } from "react";
import './About.css';

const imgs = {
  aboutMain: "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=700&q=80",
  videoBg: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=1400&q=80",
  chef: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=700&q=80",
  av1: "https://i.pravatar.cc/80?img=47",
  av2: "https://i.pravatar.cc/80?img=32",
  av3: "https://i.pravatar.cc/80?img=57",
  insta: [
    "https://images.unsplash.com/photo-1432139555190-58524dae6a55?w=200&q=80",
    "https://images.unsplash.com/photo-1484723091739-30a097e8f929?w=200&q=80",
    "https://images.unsplash.com/photo-1528736235302-52922df5c122?w=200&q=80",
    "https://images.unsplash.com/photo-1606787366850-de6330128bfc?w=200&q=80",
    "https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?w=200&q=80",
    "https://images.unsplash.com/photo-1473093226795-af9932fe5856?w=200&q=80",
  ],
};

export default function AboutPage() {
  const [playing, setPlaying] = useState(false);

  return (
    <>
<main>
        <section style={{background: "var(--cream)", padding: "0 0 60px"}}>
          <div className="about-hero">
            <div className="about-img-wrap">
              <img src={imgs.aboutMain} alt="Restaurant dish" className="about-img-main"/>
              <div className="about-contact-card">
                <h4>Come and visit us</h4>
                <div className="contact-item">
                  <span className="contact-icon">📞</span>
                  <span>(414) 857 - 0107</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">✉️</span>
                  <span>happytummy@restaurant.com</span>
                </div>
                <div className="contact-item">
                  <span className="contact-icon">📍</span>
                  <span>837 W. Marshall Lane Marshalltown, IA 50158, Los Angeles</span>
                </div>
              </div>
            </div>
            <div className="about-text">
              <h1>We provide healthy food for your family.</h1>
              <p>Our story began with a vision to create a unique dining experience that merges fine dining, exceptional service, and a vibrant ambiance. Rooted in city's rich culinary culture, we aim to honor our local roots while infusing a global palate.</p>
              <p>At place, we believe that dining is not just about food but also about the overall experience. Our staff, renowned for their warmth and dedication, strives to make every visit an unforgettable event.</p>
            </div>
          </div>
        </section>

        <section className="video-banner">
          <img src={imgs.videoBg} alt="Restaurant ambiance" className="video-bg"/>
          <div className="video-overlay">
            <button className="play-btn" onClick={() => setPlaying(!playing)}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#E83A2F">
                <polygon points="6,3 20,12 6,21"/>
              </svg>
            </button>
            <h2>Feel the authentic &amp;<br/>original taste from us</h2>
          </div>
        </section>

        <section className="features">
          <div className="features-inner">
            {[
              { icon: "", title: "Multi Cuisine", desc: "In the new era of technology we look in the future with certainty life." },
              { icon: "", title: "Easy To Order", desc: "In the new era of technology we look in the future with certainty life." },
              { icon: "", title: "Fast Delivery", desc: "In the new era of technology we look in the future with certainty life." },
            ].map(f => (
              <div key={f.title} className="feature-item">
                <div className="feature-icon">{f.icon}</div>
                <div className="feature-text">
                  <h4>{f.title}</h4>
                  <p>{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="stats-section">
          <div className="stats-inner">
            <div>
              <h2>A little information for our valuable guest</h2>
              <p>At place, we believe that dining is not just about food but also about the overall experience. Our staff, renowned for their warmth and dedication, strives to make every visit an unforgettable event.</p>
              <div className="stats-grid">
                {[
                  { number: "3", label: "Locations" },
                  { number: "1995", label: "Founded" },
                  { number: "65+", label: "Staff Members" },
                  { number: "100%", label: "Satisfied Customers" },
                ].map(s => (
                  <div key={s.label} className="stat-card">
                    <div className="stat-number">{s.number}</div>
                    <div className="stat-label">{s.label}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="stats-img">
              <img src={imgs.chef} alt="Chef preparing food"/>
            </div>
          </div>
        </section>

        <section className="section section-center" style={{background: "#fff"}}>
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonials-grid">
            {[
              { quote: '"The best restaurant"', text: "Last night, we dined at this place and were simply blown away. From the moment we stepped in, we were enveloped in an inviting atmosphere and greeted with warm smiles.", name: "Sophia Robson", loc: "Los Angeles, CA", img: imgs.av1 },
              { quote: '"Simply delicious"', text: "Place exceeded my expectations on all fronts. The ambiance was cozy and relaxed, making it a perfect venue for our anniversary dinner. Each dish was prepared and beautifully presented.", name: "Matt Cannon", loc: "San Diego, CA", img: imgs.av2 },
              { quote: '"One of a kind restaurant"', text: "The culinary experience at this place is first to none. The atmosphere is vibrant, the food — nothing short of extraordinary. The food was the highlight of our evening. Highly recommended.", name: "Andy Smith", loc: "San Francisco, CA", img: imgs.av3 },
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
      </main>
    </>
  );
}