"use client";

import { useEffect, useCallback, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CaretLeft, CaretRight } from "@phosphor-icons/react";

export default function Lightbox({
  images,
  index: startIndex = 0,
  onClose,
}: {
  images: string[];
  index?: number;
  onClose: () => void;
}) {
  const [index, setIndex] = useState(startIndex);

  const prev = useCallback(() => {
    setIndex((i) => (i - 1 + images.length) % images.length);
  }, [images.length]);

  const next = useCallback(() => {
    setIndex((i) => (i + 1) % images.length);
  }, [images.length]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, prev, next]);

  if (!images || images.length === 0) return null;

  return (
    <AnimatePresence>
      <motion.div
        key={"lightbox"}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-6"
        role="dialog"
        aria-modal="true"
      >
        <div className="absolute top-6 right-6 z-60">
          <button aria-label="Close" onClick={onClose} className="p-2 rounded-full bg-black/50 text-white hover:bg-black/70">
            <X size={18} />
          </button>
        </div>

        <div className="absolute left-6 top-1/2 -translate-y-1/2">
          <button aria-label="Previous" onClick={prev} className="p-2 rounded-full bg-black/40 text-white hover:bg-black/60">
            <CaretLeft size={28} />
          </button>
        </div>
        <div className="absolute right-6 top-1/2 -translate-y-1/2">
          <button aria-label="Next" onClick={next} className="p-2 rounded-full bg-black/40 text-white hover:bg-black/60">
            <CaretRight size={28} />
          </button>
        </div>

        <motion.div className="max-w-[1400px] w-full max-h-[90vh] flex items-center justify-center overflow-hidden rounded-lg" initial={{ scale: 0.98 }} animate={{ scale: 1 }} exit={{ scale: 0.98 }}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={images[index]}
            alt={`Mogador gallery ${index + 1}`}
            className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
          />
        </motion.div>

        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-center text-white/80">
          <span className="text-sm">{index + 1} / {images.length}</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
