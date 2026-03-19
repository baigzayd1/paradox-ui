"use client";

import { useRef, useEffect } from "react";
import { useScroll, useMotionValueEvent, useTransform, motion } from "framer-motion";

interface VideoScrollEngineProps {
  videoSrc: string;
  children?: React.ReactNode;
}

export default function VideoScrollEngine({ videoSrc, children }: VideoScrollEngineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Calculate opacity based on scroll progress: fade in and fade out
  // Fade in from 0 -> 0.1, stay fully visible until 0.9, fade out 0.9 -> 1
  const opacity = useTransform(
    scrollYProgress,
    [0, 0.1, 0.9, 1],
    [0, 1, 1, 0]
  );

  // We will keep track of target time vs current video time
  const state = useRef({
    targetTime: 0,
    currentTime: 0,
  });

  // Whenever scroll changes, update targetTime
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (videoRef.current) {
      const duration = videoRef.current.duration;
      if (!isNaN(duration) && duration > 0) {
        state.current.targetTime = latest * duration;
      }
    }
  });

  // Setup requestAnimationFrame loop for smooth scrubbing
  useEffect(() => {
    let animationFrameId: number;

    const lerp = (start: number, end: number, factor: number) => {
      return start + (end - start) * factor;
    };

    const updateVideo = () => {
      if (videoRef.current) {
        // Only run if video is loaded and duration is known
        const duration = videoRef.current.duration;
        if (!isNaN(duration) && duration > 0) {
          // Calculate the interpolated time
          const nextTime = lerp(state.current.currentTime, state.current.targetTime, 0.1);
          state.current.currentTime = nextTime;

          // Avoid assigning out of bounds or uselessly tiny updates
          if (Math.abs(videoRef.current.currentTime - nextTime) > 0.001) {
            videoRef.current.currentTime = Math.max(0, Math.min(nextTime, duration));
          }
        }
      }

      animationFrameId = requestAnimationFrame(updateVideo);
    };

    // Kick off the loop
    animationFrameId = requestAnimationFrame(updateVideo);

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <video
          ref={videoRef}
          src={videoSrc}
          className="w-full h-full object-cover"
          muted
          playsInline
          preload="auto"
          // We disable pointer events so the video cannot be manually clicked/paused
          style={{ pointerEvents: "none" }}
        />
        {/* Overlay Content */}
        <motion.div
          style={{ opacity }}
          className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none"
        >
          {children}
        </motion.div>
      </div>
    </div>
  );
}
