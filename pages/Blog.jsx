import React, { useState } from "react";
import "./Blog.css";

const Blog = () => {
  const [openBlog, setOpenBlog] = useState(null);

  return (
    <div className="blog-container">

      {/* HERO */}
      <section className="blog-hero">
        <h1>Render Blog</h1>
        <p>Your source for digital marketing tips, creative ideas, and industry insights.</p>
      </section>

      {/* BLOG GRID */}
      <section className="blog-grid">
        <div className="blog-card">
          <h2>The Power of Visual Branding</h2>
          <p>Discover how creative visuals help businesses build strong brand identity.</p>
          <button onClick={() => setOpenBlog(1)}>Read More</button>
        </div>

        <div className="blog-card">
          <h2>5 Ways to Improve Your Ads</h2>
          <p>Learn simple strategies to boost performance and reach more people.</p>
          <button onClick={() => setOpenBlog(2)}>Read More</button>
        </div>

        <div className="blog-card">
          <h2>Why Content Matters in 2025</h2>
          <p>Content is still king — see why businesses can't ignore it.</p>
          <button onClick={() => setOpenBlog(3)}>Read More</button>
        </div>
      </section>

      {/* MODAL OVERLAY */}
      {openBlog && (
        <div className="blog-modal-overlay" onClick={() => setOpenBlog(null)}>
          <div
            className="blog-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <button className="modal-close" onClick={() => setOpenBlog(null)}>
              ✕
            </button>

            {openBlog === 1 && (
              <>
                <h2>The Power of Visual Branding</h2>
                <p>
                  Visual branding plays a crucial role in shaping how customers perceive
                  a business. Strong visuals create instant recognition and trust.
                </p>
                <p>
                  From logos and posters to social media creatives and ads, consistency
                  in design builds a memorable brand identity across platforms.
                </p>
                <p>
                  At Render, we help brands communicate visually with clarity and impact.
                </p>
              </>
            )}

            {openBlog === 2 && (
              <>
                <h2>5 Ways to Improve Your Ads</h2>
                <ul>
                  <li>Use attention-grabbing visuals</li>
                  <li>Write clear and compelling copy</li>
                  <li>Target the right audience</li>
                  <li>A/B test your creatives</li>
                  <li>Track and optimize performance</li>
                </ul>
                <p>
                  Smart ad strategies lead to higher engagement and better conversions.
                </p>
              </>
            )}

            {openBlog === 3 && (
              <>
                <h2>Why Content Matters in 2025</h2>
                <p>
                  Content remains the backbone of digital marketing. In 2025, audiences
                  value authenticity, relevance, and value-driven messaging.
                </p>
                <p>
                  Businesses that invest in high-quality blogs, videos, and social media
                  content gain long-term trust and organic growth.
                </p>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default Blog;
