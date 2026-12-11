import { assetPath } from "@/lib/assetPath";
import "./Hero.scss";

const specialties = ["Graphic Design", "Video Editing", "Motion Graphics", "Social Media Reels", "Brand Visuals"];

export default function Hero() {
  return (
    <section id="home" className="hero section">
      <div className="hero-topline">Graphic Designer <span>&amp;</span> Video Editor</div>
      <div className="hero-word" aria-hidden="true">PORTFOLIO</div>
      <div className="hero-person">
        <img src={assetPath("/assets/projects/hero-laptop-character.webp")} alt="Creative character holding a laptop" width="765" height="1360" />
      </div>
      <div className="hero-intro">
        <p>Hi, I am</p>
        <h1>Akshay Chheta</h1>
      </div>
      <div className="hero-experience"><strong>3+</strong><span>years</span><span className="hero-experience-label">Experience</span></div>
      <div className="hero-summary">
        <h2>Professional Summary</h2>
        <p>Graphic Designer &amp; Video Editor creating social media creatives, reels, promotional videos, brand visuals and motion graphics. Available for freelance and remote projects.</p>
        <div className="hero-actions">
          <a href="#projects" className="btn btn-primary">View My Work <span>↗</span></a>
          <a href={assetPath("/assets/Akshay-Chheta-Resume.pdf")} className="btn btn-ghost" target="_blank" rel="noopener noreferrer">View Resume</a>
        </div>
      </div>
      <ul className="hero-specialties" aria-label="Creative specialties">
        {specialties.map((specialty) => <li key={specialty}><span aria-hidden="true">✦</span>{specialty}</li>)}
      </ul>
    </section>
  );
}


