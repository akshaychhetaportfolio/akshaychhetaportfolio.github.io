"use client";

import { assetPath } from "@/lib/assetPath";
import { useState } from "react";
import ImageModal from "@/common/ImageModal/ImageModal";
import "./DesignGallery.scss";

const designItems = Array.from({ length: 25 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  const ext = i + 1 >= 21 ? "jpg" : "webp";
  return {
    src: assetPath(`/assets/projects/graphic-design/graphic-${num}.${ext}`),
    title: `Graphic Design ${num}`,
    num,
  };
});

export default function DesignGallery() {
  const [lightbox, setLightbox] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const visibleItems = showAll ? designItems : designItems.slice(0, 9);

  return (
    <>
      <div className="design-gallery-intro">
        <p>A selection of visual ideas, crafted for brands and digital spaces.</p>
        <span>01 — 25 / SELECTED WORK</span>
      </div>
      <div className="design-gallery">
        {visibleItems.map((item) => (
          <button
            key={item.num}
            className="design-item"
            type="button"
            aria-label={`View ${item.title}`}
            onClick={() => setLightbox({ src: item.src, title: item.title })}
          >
            <img src={item.src} alt={item.title} loading="lazy" />
            <span className="design-item-overlay"><span>DESIGN / {item.num}</span><span>VIEW ↗</span></span>
          </button>
        ))}
      </div>
      <div className="design-gallery-actions">
        <span>{String(visibleItems.length).padStart(2, "0")} / 25 WORKS</span>
        <button type="button" className="design-more" onClick={() => setShowAll(!showAll)}>
          {showAll ? "Show less" : "View all designs"} <span aria-hidden="true">{showAll ? "↑" : "↗"}</span>
        </button>
      </div>
      {lightbox && <ImageModal src={lightbox.src} title={lightbox.title} onClose={() => setLightbox(null)} />}
    </>
  );
}

