"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Lightbox from "@/components/ui/lightbox";

export default function FlipGallery({ images }: { images: string[] }) {
  const [active, setActive] = useState(0);
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const visibleImages = images.filter(Boolean);

  const open = (i: number) => setLightboxIdx(i);
  const close = () => setLightboxIdx(null);

  if (visibleImages.length === 0) return null;

  const activeImage = visibleImages[active] ?? visibleImages[0];

  return (
    <>
      <div className="divine-gallery" aria-label="Mogador cinematic gallery">
        <motion.button
          type="button"
          className="divine-gallery-stage"
          onClick={() => open(active)}
          initial={{ opacity: 0, y: 36, filter: "blur(10px)" }}
          whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <motion.div
            key={activeImage}
            className="divine-gallery-hero"
            initial={{ scale: 1.08, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
            style={{ backgroundImage: `url('${activeImage}')` }}
          />
          <div className="divine-gallery-noise" />
          <div className="divine-gallery-arch" />
          <div className="divine-gallery-caption">
            <span>Private visual diary</span>
            <strong>{`Scene ${String(active + 1).padStart(2, "0")}`}</strong>
            <p>Open the frame and step into the rooms, tables, light and rituals prepared for the stay.</p>
          </div>
          <div className="divine-gallery-count">{String(active + 1).padStart(2, "0")}</div>
        </motion.button>

        <div className="divine-gallery-strip">
          {visibleImages.map((src, i) => (
            <motion.button
              key={`${src}-${i}`}
              type="button"
              className={`divine-gallery-thumb ${active === i ? "active" : ""}`}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => open(i)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.55, delay: i * 0.045, ease: [0.16, 1, 0.3, 1] }}
              aria-label={`Open gallery scene ${i + 1}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={src} alt={`Mogador gallery scene ${i + 1}`} loading="lazy" />
              <span>{String(i + 1).padStart(2, "0")}</span>
            </motion.button>
          ))}
        </div>
      </div>

      {lightboxIdx !== null && (
        <Lightbox images={visibleImages} index={lightboxIdx} onClose={close} />
      )}
    </>
  );
}
