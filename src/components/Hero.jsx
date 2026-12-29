
import React from "react";

function Hero() {
  return (
    <section id="home" className="hero section-container">
<div className="hero-content">
<span className="availability">
<span className="availability-dot"></span>
          Available for opportunities
        </span>
<p className="eyebrow">HELLO, I'M</p>
<h1>
          Ruchi Tiwari
          <span>Fullstack Developer</span>
        </h1>

        <p className="hero-description">
          I create modern, responsive and user-friendly web
          applications using React, JavaScript and modern
          frontend & Backend technologies. I enjoy turning ideas into
          meaningful digital experiences.
        </p>

        <div className="hero-actions">

          <a href="#projects" className="primary-button">
            Explore My Work <span>↗</span>
          </a>

          <a href="public/RUCHI TIWARI 2.pdf" download className="outline-button">
            <span>↓</span> Download CV
          </a>

        </div>

        <div className="social-links">

          <a
            href="https://github.com/ruchi14-09"
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
          >
           <img src="images/image.png" alt="" />
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
          >
             <img src="images/image1.png" alt=""/>
          </a>

        </div>

      </div>

      <div className="hero-visual">

        <div className="photo-frame">

          <img
            src="/images/profile.jpg"
            alt="Professional profile"
            className="profile-image"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />

          <div className="photo-placeholder">
           <img
  src="/images/profile.webp"
  alt="Ruchi - Frontend Developer"
  className="profile-image"
/>
          </div>

        </div>

        <div className="floating-card">
          <span>✦</span>

          <div>
            
          </div>
        </div>

      </div>

    </section>
  );
}

export default Hero;
