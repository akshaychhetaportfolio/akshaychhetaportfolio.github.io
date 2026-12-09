import Reveal from "@/common/Reveal/Reveal";
import "./AboutTimeline.scss";

const milestones = [
  {
    year: "Present · 8 months",
    phase: "FREELANCE",
    role: "Freelance Video Editor",
    desc: "Editing videos, reels and promotional content for digital and social platforms, with a focus on clear storytelling and engaging visuals.",
    skills: ["Video Editing", "Reels", "Promotional Content"],
  },
  {
    year: "2 years, 5 months",
    phase: "REJOICEHUB LLP",
    role: "Graphic Designer & Video Editor",
    desc: "Created social media designs, promotional ads, reels, motion graphics and branding materials as part of the creative team.",
    skills: ["Graphic Design", "Video Editing", "Motion Graphics", "Branding"],
  },
];
export default function AboutTimeline() {
  return (
    <section className="about-timeline-section section projects">
      <div className="section-label">03 / EXPERIENCE</div>

      <div className="timeline-layout">
        <Reveal className="timeline-header">
          <p className="eyebrow">WORK EXPERIENCE</p>
          <h2>
            Experience that
            <br />
            <span>brings ideas to life.</span>
          </h2>
          <p className="timeline-subtext">
            Over 3 years of experience across graphic design and video editing, including agency work and current freelance projects.
          </p>
        </Reveal>

        <div className="timeline-flow">
          {milestones.map((item) => (
            <Reveal key={item.year} className="timeline-node">
              <div className="timeline-marker">
                <span className="marker-dot"></span>
                <span className="marker-line"></span>
              </div>
              <div className="timeline-content">
                <div className="timeline-top">
                  <span className="timeline-year">{item.year}</span>
                  <span className="timeline-phase">{item.phase}</span>
                </div>
                <h3 className="timeline-role">{item.role}</h3>
                <p className="timeline-desc">{item.desc}</p>
                <div className="timeline-skills">
                  {item.skills.map((s) => (
                    <span key={s} className="skill-chip">
                      {s}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}



