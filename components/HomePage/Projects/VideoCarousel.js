"use client";

import { useEffect, useState } from "react";
import "./VideoCarousel.scss";

export default function VideoCarousel({ videos, title, onPlay }) {
  const [active, setActive] = useState(0);
  const [touchStart, setTouchStart] = useState(null);
  const [paused, setPaused] = useState(false);
  const move = (step) => setActive((current) => (current + step + videos.length) % videos.length);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (paused || videos.length < 2 || reducedMotion.matches) return;
    const timer = window.setInterval(() => {
      setActive((current) => (current + 1) % videos.length);
    }, 3200);
    return () => window.clearInterval(timer);
  }, [paused, videos.length]);
  function offsetFor(index) {
    let offset = index - active;
    if (offset > videos.length / 2) offset -= videos.length;
    if (offset < -videos.length / 2) offset += videos.length;
    return offset;
  }

  return (
    <div className="coverflow" role="region" aria-label={`${title} videos`}
      onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)} onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setPaused(false);
      }}
    >
      <div
        className="coverflow-stage"
        onTouchStart={(event) => setTouchStart(event.touches[0].clientX)}
        onTouchEnd={(event) => {
          if (touchStart === null) return;
          const distance = event.changedTouches[0].clientX - touchStart;
          if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1);
          setTouchStart(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight") move(1);
          if (event.key === "ArrowLeft") move(-1);
        }}
      >
        {videos.map((video, index) => {
          const offset = offsetFor(index);
          const visible = Math.abs(offset) <= 2;
          return (
            <div key={video.num} className="coverflow-position" data-offset={offset} aria-hidden={!visible}>
              <button
                type="button"
                className="coverflow-card"
                tabIndex={visible ? 0 : -1}
                aria-label={offset === 0 ? `Play ${video.alt}` : `Show ${video.alt}`}
                onClick={() => offset === 0 ? onPlay(video) : setActive(index)}
              >
                {video.local ? (
                  <video src={`${video.href}#t=0.1`} muted playsInline preload={visible ? "metadata" : "none"} />
                ) : (
                  <img src={video.thumb} alt="" loading="lazy" />
                )}
                <span className="coverflow-play" aria-hidden="true">▶</span>
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}




