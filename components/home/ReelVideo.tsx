"use client";

import { useEffect, useRef, useState } from "react";

type NetworkInfo = { saveData?: boolean; effectiveType?: string };

/**
 * Plays a CatalogFlow sample over its still image, but only once the reel is on
 * screen, and only when the visitor allows motion and is not saving data or on a
 * slow connection. Until then (or if any of that is false) the still image is all
 * that loads. It pauses again when scrolled away.
 */
export function ReelVideo({ src }: { src: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  const [load, setLoad] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (!video || !("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const net = (navigator as Navigator & { connection?: NetworkInfo }).connection;
    if (net?.saveData || /(^|-)(2g|3g)$/.test(net?.effectiveType ?? "")) return;

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          // The first time, setting src with autoPlay starts it; after that, resume.
          setLoad(true);
          if (video.currentSrc) video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return (
    <video
      ref={ref}
      className={playing ? "reel-video on" : "reel-video"}
      src={load ? src : undefined}
      autoPlay={load}
      muted
      loop
      playsInline
      preload="none"
      aria-hidden="true"
      tabIndex={-1}
      onPlaying={() => setPlaying(true)}
    />
  );
}
