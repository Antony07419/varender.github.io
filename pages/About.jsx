import React from "react";
import "./About.css";

const About = () => {
  return (
    <div className="about-container">

      <section className="about-hero">
        <h1>About Render</h1>
        <p>
          Render is a digital marketing platform that creates high-quality ads, 
          posters, videos, and content that help businesses grow online. Our mission 
          is to bring creativity and strategy together to build strong brands.
        </p>
      </section>

      <section className="about-mission">
        <h2>Our Mission</h2>
        <p>
          To empower businesses with engaging visuals, powerful storytelling, and 
          modern digital marketing strategies that elevate brand visibility.
        </p>
      </section>

      <section className="about-grid">
        <div className="about-card">
          <h3>Creative Design</h3>
          <p>We produce visually stunning creatives that capture attention instantly.</p>
        </div>

        <div className="about-card">
          <h3>Brand Growth</h3>
          <p>We help businesses grow through strategic marketing and promotions.</p>
        </div>

        <div className="about-card">
          <h3>Performance Ads</h3>
          <p>Our marketing content is crafted to convert and deliver real results.</p>
        </div>
      </section>

    </div>
  );
};

export default About;
