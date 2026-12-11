"use client";

import { assetPath } from "@/lib/assetPath";
import { useState } from "react";
import ImageModal from "@/common/ImageModal/ImageModal";
import "./DesignGallery.scss";

const designItems = Array.from({ length: 25 }, (_, i) => {
  const num = String(i + 1).padStart(2, "0");
  const ext = i + 1 >= 21 ? "jpg" : "webp";
  return { src: assetPath(`/assets/projects/graphic-design/graphic-${num}.${ext}`), title: `Graphic Design ${num}`, num };
});
const rows = [designItems.slice(0, 12), designItems.slice(12)];

export default function DesignGallery() {
  const [lightbox, setLightbox] = useState(null);
  return (
    <>
      <div className="design-gallery-intro">
        <p>A selection of visual ideas, crafted for brands and digital spaces.</p>
        <span>01 — 25 / SELECTED WORK</span>
      </div>
      <div className="design-gallery" aria-label="Graphic design work">
        {rows.map((items, rowIndex) => (
          <div className={`design-marquee design-marquee-${rowIndex + 1}`} key={rowIndex}>
            <div className="design-marquee-track">
              {[0, 1].map((copy) => (
                <div className="design-marquee-group" key={copy} aria-hidden={copy === 1 ? "true" : undefined}>
                  {items.map((item) => (
                    <button key={`${copy}-${item.num}`} className="design-item" type="button"
                      tabIndex={copy === 1 ? -1 : undefined} aria-label={`View ${item.title}`}
                      onClick={() => setLightbox({ src: item.src, title: item.title })}>
                      <img src={item.src} alt="" loading="lazy" />
                    </button>
                  ))}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      {lightbox && <ImageModal src={lightbox.src} title={lightbox.title} onClose={() => setLightbox(null)} />}
    </>
  );
}

