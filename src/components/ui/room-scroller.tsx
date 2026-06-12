"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Bathtub, Bed, ImageSquare, Sparkle } from "@phosphor-icons/react";
import { useLocale } from "next-intl";
import { BookingLink } from "@/components/ui/booking-link";

interface Room {
  key: string;
  title: string;
  description: string;
  price?: number;
  image: string;
  gallery?: string[];
  meta?: string[];
  amenities?: string[];
}

interface RoomScrollerProps {
  rooms: Room[];
  images?: string[];
  hotelSlug?: string;
}

function getRoomImages(room: Room, images: string[]) {
  const unique = new Set<string>([room.image, ...(room.gallery || [])].filter(Boolean));
  for (const image of images) {
    if (unique.size >= 4) break;
    unique.add(image);
  }
  return [...unique];
}

export default function RoomScroller({ rooms, images = [], hotelSlug }: RoomScrollerProps) {
  const locale = useLocale();
  const rootRef = useRef<HTMLDivElement | null>(null);
  const [gallery, setGallery] = useState<Record<number, number>>({});
  const allImages = images.length > 0 ? images : rooms.map((room) => room.image);
  const copy = {
    aria: locale === "fr" ? "Collection de chambres et suites" : locale === "en" ? "Luxury room collection" : "مجموعة الغرف والأجنحة",
    introEyebrow: locale === "fr" ? "Collection privée" : locale === "en" ? "Private Collection" : "مجموعة خاصة",
    introTitle: locale === "fr" ? "Des suites mises en scène comme des résidences cinématographiques." : locale === "en" ? "Suites staged like cinematic residences." : "أجنحة بتجربة راقية تشبه الإقامات السينمائية.",
    introBody: locale === "fr" ? "Chaque chambre est présentée comme une scène raffinée: image, détails et réservation directe immédiate." : locale === "en" ? "Every room is presented as a refined scene: image first, details in a concierge panel, and immediate booking intent." : "كل غرفة تُعرض كمشهد راقٍ: الصورة أولاً، ثم التفاصيل، ثم الحجز المباشر.",
    type: locale === "fr" ? "Type de chambre VIP" : locale === "en" ? "VIP Room Type" : "نوع غرفة VIP",
    luxury: locale === "fr" ? "Luxe marocain" : locale === "en" ? "Moroccan luxury" : "فخامة مغربية",
    directRate: locale === "fr" ? "Tarif direct" : locale === "en" ? "Direct rate" : "سعر مباشر",
    perNight: locale === "fr" ? "par nuit" : locale === "en" ? "per night" : "لليلة",
    reserve: locale === "fr" ? "Réserver" : locale === "en" ? "Reserve" : "احجز",
    showImage: locale === "fr" ? "Afficher l'image" : locale === "en" ? "Show image" : "عرض الصورة",
    forRoom: locale === "fr" ? "pour" : locale === "en" ? "for" : "لـ",
  };

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    let ctx: { revert?: () => void } | undefined;
    let cancelled = false;

    const init = async () => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      const gsapMod = await import("gsap");
      const stMod = await import("gsap/dist/ScrollTrigger");
      if (cancelled) return;

      const gsap = gsapMod.default || gsapMod;
      const ScrollTrigger = stMod.ScrollTrigger || stMod.default;
      gsap.registerPlugin(ScrollTrigger);

      ctx = gsap.context(() => {
        gsap.utils.toArray<HTMLElement>(".room-editorial-scene").forEach((scene) => {
          const image = scene.querySelector(".room-editorial-image");
          const panel = scene.querySelector(".room-editorial-panel");
          const eyebrow = scene.querySelector(".room-editorial-eyebrow");
          const galleryRail = scene.querySelector(".room-editorial-gallery");

          gsap.fromTo(image, { scale: 1.12, y: 60 }, {
            scale: 1,
            y: -30,
            ease: "none",
            scrollTrigger: { trigger: scene, start: "top bottom", end: "bottom top", scrub: 0.8 },
          });

          gsap.fromTo([eyebrow, panel, galleryRail],
            { autoAlpha: 0, y: 48, filter: "blur(10px)" },
            {
              autoAlpha: 1,
              y: 0,
              filter: "blur(0px)",
              duration: 1,
              stagger: 0.12,
              ease: "power3.out",
              scrollTrigger: { trigger: scene, start: "top 66%", once: true },
            }
          );
        });
      }, root);
    };

    if ("requestIdleCallback" in window) {
      window.requestIdleCallback(init, { timeout: 1600 });
    } else {
      globalThis.setTimeout(init, 120);
    }

    return () => {
      cancelled = true;
      ctx?.revert?.();
    };
  }, []);

  if (rooms.length === 0) return null;

  return (
    <div ref={rootRef} className="room-editorial" aria-label={copy.aria}>
      <div className="room-editorial-intro">
        <span>{copy.introEyebrow}</span>
        <h2>{copy.introTitle}</h2>
        <p>{copy.introBody}</p>
      </div>

      {rooms.map((room, index) => {
        const roomImgs = getRoomImages(room, allImages);
        const selected = gallery[index] ?? 0;
        const reversed = index % 2 === 1;
        const features = [...(room.meta || []), ...(room.amenities || [])].slice(0, 6);

        return (
          <section key={room.key} className={`room-editorial-scene ${reversed ? "is-reversed" : ""}`}>
            <div className="room-editorial-bg-orb" />
            <div className="room-editorial-media">
              <div
                className="room-editorial-image"
                style={{ backgroundImage: `url('${roomImgs[selected]}')` }}
              />
              <div className="room-editorial-image-scrim" />
              <div className="room-editorial-arch" />
              <div className="room-editorial-number">{String(index + 1).padStart(2, "0")}</div>
            </div>

            <div className="room-editorial-content">
              <div className="room-editorial-eyebrow">
                <Sparkle size={15} weight="duotone" /> {copy.type}
              </div>

              <article className="room-editorial-panel">
                <div className="room-editorial-panel-top">
                  <span>{copy.luxury}</span>
                  <ImageSquare size={18} weight="duotone" />
                </div>
                <h3>{room.title}</h3>
                <p>{room.description}</p>

                <div className="room-editorial-features">
                  {features.map((amenity, amenityIndex) => (
                    <span key={`${amenity}-${amenityIndex}`}>
                      {amenityIndex % 2 === 0 ? <Bed size={15} weight="duotone" /> : <Bathtub size={15} weight="duotone" />}
                      {amenity}
                    </span>
                  ))}
                </div>

                <div className="room-editorial-price">
                  <div>
                    <strong>{room.price ? `${room.price} DH` : copy.directRate}</strong>
                    <small>{room.price ? copy.perNight : "HotelRunner"}</small>
                  </div>
                  <BookingLink
                    label={`room_${hotelSlug || "mogador"}_${room.key}`}
                    params={{ campaign: "room_scroller", hotel: hotelSlug }}
                    className="btn-primary magnetic inline-flex items-center gap-2"
                  >
                    {copy.reserve} <ArrowRight size={14} weight="bold" />
                  </BookingLink>
                </div>
              </article>

              <div className="room-editorial-gallery" aria-label={`${room.title} images`}>
                {roomImgs.map((img, imageIndex) => (
                  <button
                    key={`${img}-${imageIndex}`}
                    type="button"
                    className={selected === imageIndex ? "active" : ""}
                    onClick={() => setGallery((current) => ({ ...current, [index]: imageIndex }))}
                    aria-label={`${copy.showImage} ${imageIndex + 1} ${copy.forRoom} ${room.title}`}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img src={img} alt="" loading="lazy" />
                  </button>
                ))}
              </div>
            </div>
          </section>
        );
      })}
    </div>
  );
}
