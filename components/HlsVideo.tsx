"use client";

import Hls from "hls.js";
import { useEffect, useRef } from "react";

type HlsVideoProps = {
  src: string;
  className?: string;
  flipped?: boolean;
};

export function HlsVideo({ src, className = "", flipped = false }: HlsVideoProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (Hls.isSupported()) {
      const hls = new Hls({ enableWorker: true, lowLatencyMode: true });
      hls.loadSource(src);
      hls.attachMedia(video);

      return () => {
        hls.destroy();
      };
    }

    if (video.canPlayType("application/vnd.apple.mpegurl")) {
      video.src = src;
    }
  }, [src]);

  return (
    <video
      ref={videoRef}
      aria-hidden="true"
      autoPlay
      className={`${className} ${flipped ? "scale-y-[-1]" : ""}`}
      loop
      muted
      playsInline
      preload="metadata"
    />
  );
}

