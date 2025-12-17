import React from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";

const Home = () => {
  const navigate = useNavigate();

  return (
    <div className="home-container">

      {/* HERO SECTION */}
      <section className="hero-section">
        <h1 className="hero-title">Grow Your Business with Render</h1>
        <p className="hero-subtitle">
          Render is a digital marketing platform that creates stunning ads,
          posters, videos, and content to promote your company or business
          across online platforms.
        </p>

        {/* Get Started button REMOVED */}

        <div className="floating-shapes">
          <div className="shape s1"></div>
          <div className="shape s2"></div>
          <div className="shape s3"></div>
        </div>
      </section>

      {/* SERVICES SECTION */}
      <section className="services-section">
        <h2>What We Create</h2>

        <div className="services-grid">
          <div className="service-card">
            <h3>Digital Ads</h3>
            <p>High-conversion ad designs tailored to your business goals.</p>
          </div>

          <div className="service-card">
            <h3>Posters & Graphics</h3>
            <p>Eye-catching posters, banners, and social media creatives.</p>
          </div>

          <div className="service-card">
            <h3>Video Editing</h3>
            <p>Engaging promotional videos crafted for maximum impact.</p>
          </div>

          <div className="service-card">
            <h3>Content Creation</h3>
            <p>Creative content that builds brand identity and trust.</p>
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="cta-section">
        <h2>Ready to Promote Your Business?</h2>
        <p>
          Let Render help you reach more customers with professional marketing
          content.
        </p>

        {/* Navigate to Contact page */}
        <button
          className="cta-btn"
          onClick={() => navigate("/contact")}
        >
          Contact Us
        </button>
      </section>

    </div>
  );
};

export default Home;
