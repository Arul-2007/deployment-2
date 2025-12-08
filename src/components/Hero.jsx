// src/components/Hero.jsx
import React from "react";
import Character from "../components/Character";
import HeroGif from "../assets/Welcome.gif";  // Update path as needed


function Hero() {
  return (
    <div className="hero">
      <div className="hero-content">
       
    
        <p className="hero-tagline">Creative Developer & Problem Solver</p>
        <h1>
          Hi, I&apos;m <span className="hero-name">Arul Palanivel</span>
        </h1>
        <p className="hero-description">
        I create dynamic, modern web interfaces using React and JavaScript. My focus is on intuitive user experiences, clean and scalable code, and smooth, performance-optimized interactions that enhance both usability and visual appeal.
        </p>
        <br />
        <br />
       <div className="hero-actions">
  <button
    className="btn-primary"
    onClick={() => {
      document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" });
    }}
  >
    View Projects
  </button>

  <button
    className="btn-secondary"
    onClick={() => {
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    }}
  >
    Contact Me
  </button>
</div>

        <br />
        <br />
        <br />
        <br />
      </div>
      
      <div className="hero-orbit">
  <div className="hero-avatar">
    <img
  src={HeroGif}
  alt="Hero GIF"
  className="hero-gif"
/>

  </div>


        <div className="orbit orbit-1"></div>
        <div className="orbit orbit-2"></div>
        <div className="orbit orbit-3"></div>
      </div>
    </div>
  );
}

export default Hero;
