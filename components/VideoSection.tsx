"use client";

import React, { useRef, useState } from "react";
import { withBasePath } from "@/lib/basePath";

export default function VideoSection() {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play();
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
  };

  return (
    <section
      id="video"
      onClick={togglePlay}
      className="o-video e-reveal e-reveal--clip relative max-h-screen overflow-hidden w-full aspect-video cursor-pointer transition-all duration-700 max-sm:-mt-[15px]"
    >
      <video
        ref={videoRef}
        poster={withBasePath("/images/video-banner.webp")}
        preload="none"
        width={1920}
        height={1080}
        onEnded={() => setIsPlaying(false)}
        className="block w-full h-full min-h-[260px] object-cover"
      >
        <source src={withBasePath("/media/homepage-video.mp4")} type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      <button
        type="button"
        aria-label={isPlaying ? "Pause company video" : "Play company video"}
        className={`icon-play absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[60px] h-[60px] lg:w-[90px] lg:h-[90px] rounded-full bg-transparent text-white border-4 border-white text-[20px] md:text-[30px] inline-flex items-center justify-center cursor-pointer transition-all duration-600 hover:scale-110 ${
          isPlaying ? "opacity-0 pointer-events-none" : "opacity-100"
        }`}
      />
    </section>
  );
}
