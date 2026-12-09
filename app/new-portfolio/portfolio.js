"use client";

import { useEffect, useRef, useState } from "react";
import { assetPath } from "@/lib/assetPath";
import "./portfolio.scss";

const work = [
  { category: "AI video", title: "IMAGINATION,\nIN MOTION.", description: "AI-generated worlds, brought to life through visual storytelling and a considered edit.", folder: "AiVideoThumbnail", ids: ["1Kue8s-YoHU", "2HO9ZpUgjns", "gdA-MbTdpas", "GF4iU3a1BG0"] },
  { category: "Promotional ads", title: "MADE TO\nGET NOTICED.", description: "Promotional films and brand-led content. From the first frame to the final call to action.", folder: "AdsThumbnail", ids: ["1B9buL4ajiY", "-h9NOe-WsWQ", "6jSjJhCdx-c", "O3FZfwDCJao"] },
  { category: "Motion graphics", title: "GIVE IDEAS\nA LITTLE LIFE.", description: "Design meets movement. Motion graphics that make a message clear, engaging and memorable.", folder: "MotionGraphicsThumbnail", ids: ["RAtOgdckiNo", "3L0UKqgEE3Q"] },
  { category: "Social media", title: "SMALL FORMAT.\nBIG ENERGY.", description: "Reels and social content, edited for a world that never stops scrolling.", folder: "ReelsThumbnail", ids: ["PxhHR3XEOtc", "6pHrA_0R-Lw", "r3pQCyCj6-k", "A6JtqycWYIk"] },
];
const tools = [["Photoshop", "photoshop.webp"], ["Illustrator", "illustrator.webp"], ["Premiere Pro", "premiere.webp"], ["After Effects", "aftereffects.webp"], ["CapCut", "capcut.jpg"], ["Canva", "canva.png"]];
const localVideos = ["drhp-video", "stock-market", "silver", "resume", "ai-tool", "presentation"];
const email = "akshaypatel9513@gmail.com";
const marqueeSkills = ["MOTION GRAPHICS", "BRANDING", "REELS & ADS", "GRAPHIC DESIGN", "VIDEO EDITING"];

export default function Portfolio() {
  const [category, setCategory] = useState("All work");
  const [visibleCount, setVisibleCount] = useState(8);
  const [menu, setMenu] = useState(false);
  const [media, setMedia] = useState(null);
  const [copied, setCopied] = useState(false);
  const dialog = useRef(null);
  const previousFocus = useRef(null);
  const root = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("fp-motion-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    const register = () => {
      root.current.querySelectorAll("h1, h2, h3, p, small, strong, a, button, .fp-section-line > span, .fp-job > span, .fp-tags > span, .fp-tools span, .fp-footer > span, .fp-hero-note").forEach(element => {
        if (element.classList.contains("fp-motion-visible") || element.closest(".fp-ticker, .fp-dialog")) return;
        const type = element.matches("h1, h2, h3") ? "heading" : element.matches("a, button") ? "button" : "copy";
        element.dataset.motion = type;
        element.style.setProperty("--motion-delay", `${Math.min(Array.from(element.parentElement.children).indexOf(element), 4) * 65}ms`);
        observer.observe(element);
      });
    };
    register();
    const updates = new MutationObserver(register);
    updates.observe(root.current, { childList: true, subtree: true });
    return () => { observer.disconnect(); updates.disconnect(); };
  }, []);

  useEffect(() => {
    if (!media) return;
    previousFocus.current = document.activeElement;
    dialog.current.showModal();
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = overflow; previousFocus.current?.focus(); };
  }, [media]);

  const image = (group, index) => assetPath(`/assets/projects/${group.folder}/${group.folder === "ReelsThumbnail" && index === 0 ? "5.png" : `${index + 1}.webp`}`);
  const videoProjects = work.flatMap(group => group.ids.map((id, index) => ({
    category: group.category, title: `${group.category} — ${String(index + 1).padStart(2, "0")}`,
    thumb: image(group, index), id,
  })));
  const editProjects = localVideos.map(name => ({
    category: "Social media", title: ({ "drhp-video": "DRHP explained", "stock-market": "Stock market", silver: "Silver", resume: "Resume", "ai-tool": "AI tools", presentation: "Presentation" })[name],
    thumb: assetPath(`/assets/projects/new-portfolio-posters/${name}.jpg`), src: assetPath(`/assets/projects/${name}.mp4`),
  }));
  const designs = Array.from({ length: 25 }, (_, index) => ({
    category: "Graphic design", title: `Graphic design — ${String(index + 1).padStart(2, "0")}`,
    image: assetPath(`/assets/projects/graphic-design/graphic-${String(index + 1).padStart(2, "0")}.${index >= 20 ? "jpg" : "webp"}`),
  }));
  const featured = [videoProjects[0], videoProjects[4], videoProjects[8], videoProjects[10], editProjects[0], editProjects[1], designs[0], designs[1]];
  const allProjects = [...featured, ...[...videoProjects, ...editProjects, ...designs].filter(item => !featured.includes(item))];
  const filteredProjects = category === "All work" ? allProjects : allProjects.filter(item => item.category === category);
  return <main className="film-portfolio" id="top" ref={root}>
    <header className="fp-header">
      <a href="#top" className="fp-logo">AKSHAY<span>®</span><small>CHHETA / CREATIVE PORTFOLIO</small></a>
      <button className="fp-menu" onClick={() => setMenu(!menu)} aria-expanded={menu} aria-controls="fp-navigation">{menu ? "CLOSE −" : "MENU +"}</button>
      <nav id="fp-navigation" className={menu ? "is-open" : ""} aria-label="Portfolio navigation">{[["Home", "top"], ["Work", "work"], ["About", "about"], ["Skills", "skills"], ["Contact", "contact"]].map(([label, id]) => <a key={id} href={`#${id}`} onClick={() => setMenu(false)}>{label}</a>)}<a className="fp-nav-cta" href={`mailto:${email}`}>Let’s talk ↗</a></nav>
    </header>

    <section className="fp-hero">
      <div className="fp-hero-name" aria-hidden="true">AKSHAY</div>
      <div className="fp-hero-copy"><p className="fp-kicker">01 / FREELANCE DESIGNER & VIDEO EDITOR · SURAT, INDIA</p><h1>GRAPHIC<br/><em>DESIGNER.</em><br/>& VIDEO EDITOR.</h1><p>I build visuals that make people stop.<br/>Brand identities, bold creatives and stories<br/>that move — one frame at a time.</p><div className="fp-actions"><a className="fp-button" href="#work">Explore my work <span>↗</span></a><a className="fp-button fp-outline" href={assetPath("/assets/Akshay-Chheta-Resume.pdf")} target="_blank" rel="noreferrer">Download résumé ↗</a></div></div>
      <img className="fp-hero-person" src={assetPath("/assets/projects/character.webp")} alt="Akshay Chheta, graphic designer and video editor, holding his laptop" fetchPriority="high" width="560" height="1030"/>
      <div className="fp-hero-note"><span className="fp-dot"/> AVAILABLE FOR FREELANCE WORK<br/><span>GOOD DESIGN. REAL CONNECTION.</span></div><a className="fp-scroll" href="#work">SCROLL TO EXPLORE <span>↓</span></a>
    </section>
    <div className="fp-ticker" role="img" aria-label="Motion graphics, branding, reels and ads, graphic design, video editing"><div className="fp-ticker-track" aria-hidden="true">{[0, 1].map(copy => <div className="fp-ticker-group" key={copy}>{[...marqueeSkills, ...marqueeSkills].map((skill, index) => <span className="fp-ticker-item" key={index}><span className="fp-ticker-star">✦</span><span>{skill}</span></span>)}</div>)}</div></div>

    <section id="work" className="fp-section fp-work">
      <div className="fp-section-line"><p className="fp-kicker">02 / SELECTED WORK</p><span>DESIGN YOU CAN SEE. STORIES YOU CAN PLAY.</span></div>
      <div className="fp-work-heading"><h2>THE WORK.<br/><em>UP CLOSE.</em></h2><p>A collection of films, motion graphics and graphic design.<br/>Choose a category. Open a project. See the details.</p></div>
      <div className="fp-work-tabs" aria-label="Filter projects">{["All work", ...work.map(item => item.category), "Graphic design"].map(label => <button key={label} onClick={() => { setCategory(label); setVisibleCount(8); }} aria-pressed={category === label}>{label}<sup>{label === "All work" ? allProjects.length : allProjects.filter(item => item.category === label).length}</sup></button>)}</div>
      <p className="fp-gallery-status" role="status">{category} / {filteredProjects.length} projects</p>
      <div className="fp-project-grid" key={category}>
        {filteredProjects.slice(0, visibleCount).map((item, index) => <button className={`fp-work-card${item.image ? " fp-work-card-design" : ""}`} key={item.id || item.src || item.image} style={{ "--card-delay": `${Math.min(index % 8, 7) * 55}ms` }} onClick={() => setMedia(item)} aria-label={`${item.image ? "Enlarge" : "Play"} ${item.title}`}>
          <div className="fp-card-preview"><img src={item.thumb || item.image} alt={item.title} loading="lazy" width="480" height={item.image ? "480" : "854"}/><span className="fp-card-type">{item.image ? "DESIGN" : "FILM"}</span><span className="fp-card-open">{item.image ? "↗" : "▶"}</span><span className="fp-card-hint">{item.image ? "VIEW FULL DESIGN" : "WATCH PROJECT"}</span></div>
          <div className="fp-card-caption"><div><small>{item.category}</small><h3>{item.title}</h3></div><span>↗</span></div>
        </button>)}
      </div>
      {visibleCount < filteredProjects.length && <div className="fp-gallery-more"><p>Showing {Math.min(visibleCount, filteredProjects.length)} of {filteredProjects.length} projects</p><button className="fp-button fp-outline" onClick={() => setVisibleCount(count => count + 8)}>Show more work <span>↓</span></button></div>}
    </section>

    <section id="about" className="fp-section fp-about"><div className="fp-section-line"><p className="fp-kicker">03 / THE PERSON BEHIND THE PIXELS</p><span>IDEAS FIRST. DETAILS ALWAYS.</span></div><div className="fp-about-grid"><div className="fp-about-portrait"><span aria-hidden="true">CREATE</span><img src={assetPath("/assets/projects/character.webp")} alt="Akshay Chheta" loading="lazy" width="560" height="1030"/><p>AKSHAY CHHETA <span>↗</span></p></div><div className="fp-about-copy"><h2>CREATIVE MIND.<br/><em>VISUAL SOUL.</em></h2><p>I’m Akshay, a freelance Graphic Designer & Video Editor based in Surat, India. I currently work independently with clients on design and video projects. I turn ideas into clean, engaging visuals that feel purposeful, modern and memorable.</p><p>From branding and social creatives to reels, promotional content and motion graphics, I bring design and storytelling together.</p><div className="fp-about-facts"><div><small>BASED IN</small><strong>Surat, Gujarat</strong></div><div><small>LANGUAGES</small><strong>Gujarati · Hindi · English</strong></div></div><a className="fp-text-link" href={assetPath("/assets/Akshay-Chheta-Resume.pdf")} target="_blank" rel="noreferrer">Get my résumé ↗</a></div></div></section>

    <section className="fp-section fp-experience"><div className="fp-section-line"><p className="fp-kicker">04 / EXPERIENCE</p><span>WHERE IDEAS BECOME REAL WORK.</span></div><div className="fp-experience-grid"><h2>REAL WORK.<br/><em>REAL IMPACT.</em></h2><div><div className="fp-job fp-job-current"><span><i className="fp-dot"/> CURRENT / INDEPENDENT</span><h3>FREELANCER</h3><p className="fp-job-role">Graphic Designer & Video Editor</p><p>Currently working independently on branding, social media creatives, video editing and motion graphics. Available for freelance projects and creative collaborations.</p><div className="fp-tags"><span>FREELANCE</span><span>DESIGN & MOTION</span><span>CLIENT PROJECTS</span></div><a className="fp-text-link" href="#contact">Let’s work together ↗</a></div><div className="fp-job"><span>PROFESSIONAL EXPERIENCE</span><h3>REJOICEHUB LLP</h3><p className="fp-job-role">Graphic Designer & Video Editor</p><p>Social media creatives, promotional ads, reels, brand campaigns and motion graphics. Working with marketing teams to take concepts through to final delivery.</p><div className="fp-tags"><span>BRANDING</span><span>VIDEO EDITING</span><span>MOTION GRAPHICS</span></div></div></div></div></section>

    <section id="skills" className="fp-section fp-skills"><div className="fp-section-line"><p className="fp-kicker">05 / THE CREATIVE TOOLKIT</p><span>A LITTLE CRAFT. A LOT OF CURIOSITY.</span></div><h2>DESIGN. EDIT.<br/><em>MAKE IT MOVE.</em></h2><div className="fp-skill-list">{["Graphic Design & Brand Identity", "Video Editing & Promotional Ads", "Motion Graphics & Social Reels", "AI Video Generation"].map((skill, i) => <div key={skill}><span>0{i + 1}</span><h3>{skill}</h3><b>↗</b></div>)}</div><div className="fp-tools">{tools.map(([name, icon]) => <div key={name}><img src={assetPath(`/assets/icons/${icon}`)} alt="" width="44" height="44" loading="lazy"/><span>{name}</span></div>)}</div></section>

    <section id="contact" className="fp-contact"><div className="fp-section-line"><p className="fp-kicker">06 / YOUR NEXT IDEA STARTS HERE</p><span>LET’S MAKE SOMETHING MEANINGFUL.</span></div><div className="fp-contact-content"><h2>LET’S<br/>TALK<span>↗</span></h2><img src={assetPath("/assets/projects/character.webp")} alt="" loading="lazy" width="560" height="1030"/><div className="fp-contact-links"><a href={`mailto:${email}`}>EMAIL ME <span>↗</span></a><a href="https://wa.me/918734839513" target="_blank" rel="noreferrer">WHATSAPP <span>↗</span></a><a href={assetPath("/assets/Akshay-Chheta-Resume.pdf")} target="_blank" rel="noreferrer">RÉSUMÉ <span>↗</span></a><button onClick={async () => { try { await navigator.clipboard.writeText(email); setCopied(true); } catch { window.location.href = `mailto:${email}`; } }}><span aria-live="polite">{copied ? "EMAIL COPIED ✓" : "COPY EMAIL"}</span> ↗</button></div><a className="fp-contact-email" href={`mailto:${email}`}>AKSHAYPATEL9513<br/>@GMAIL.COM</a></div><footer className="fp-footer"><span>© {new Date().getFullYear()} AKSHAY CHHETA / GROWVERA DIGITAL</span><span>SURAT, INDIA</span><a href="#top">BACK TO TOP ↑</a></footer></section>
    {media && <dialog className="fp-dialog" ref={dialog} onCancel={() => setMedia(null)} onClick={e => { if (e.target === e.currentTarget) setMedia(null); }} aria-label={media.title}><button className="fp-dialog-close" onClick={() => setMedia(null)} aria-label="Close project">CLOSE ×</button>{media.image ? <img src={media.image} alt={media.title}/> : media.src ? <video src={media.src} controls autoPlay playsInline aria-label={media.title}/> : <iframe src={`https://www.youtube.com/embed/${media.id}?autoplay=1&rel=0`} title={media.title} allow="autoplay; encrypted-media; picture-in-picture" allowFullScreen/>}</dialog>}
  </main>;
}
