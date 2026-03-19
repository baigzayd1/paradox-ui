"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

interface FrameScrollEngineProps {
  variant: "dominion" | "equilibrium" | "clarity";
  frameCount: number;
  children?: React.ReactNode;
}

export default function FrameScrollEngine({ variant, frameCount, children }: FrameScrollEngineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);

  // Load all images
  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 1; i <= frameCount; i++) {
      const img = new Image();
      const frameStart = String(i).padStart(3, "0");
      img.src = `/frames/${variant}/ezgif-frame-${frameStart}.webp`;
      
      img.onload = () => {
        loadedCount++;
        setImagesLoaded(loadedCount);
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, [variant, frameCount]);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, frameCount - 1]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (!canvasRef.current || images.length === 0) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Use latest value but ensure it's an integer within bounds
    const roundedIndex = Math.min(Math.floor(latest), frameCount - 1);
    const image = images[roundedIndex];

    if (image && image.complete) {
      // Cover the canvas gracefully
      const { width, height } = canvas;
      const hRatio = width / image.width;
      const vRatio = height / image.height;
      const ratio = Math.max(hRatio, vRatio);
      
      const centerShift_x = (width - image.width * ratio) / 2;
      const centerShift_y = (height - image.height * ratio) / 2;
      
      // ctx.clearRect(0, 0, width, height); // Optionally clear
      ctx.drawImage(
        image,
        0, 0, image.width, image.height,
        centerShift_x, centerShift_y, image.width * ratio, image.height * ratio
      );
    }
  });

  // Draw initial frame if just loaded
  useEffect(() => {
    if (images.length > 0 && images[0].complete && canvasRef.current) {
      const canvas = canvasRef.current;
      const ctx = canvas.getContext("2d");
      const image = images[0];
      if (ctx && image) {
        const { width, height } = canvas;
        const hRatio = width / image.width;
        const vRatio = height / image.height;
        const ratio = Math.max(hRatio, vRatio);
        const centerShift_x = (width - image.width * ratio) / 2;
        const centerShift_y = (height - image.height * ratio) / 2;
        ctx.drawImage(
          image,
          0, 0, image.width, image.height,
          centerShift_x, centerShift_y, image.width * ratio, image.height * ratio
        );
      }
    }
  }, [imagesLoaded, images]);

  // Handle Resize
  useEffect(() => {
    const handleResize = () => {
      if (canvasRef.current) {
        canvasRef.current.width = window.innerWidth;
        canvasRef.current.height = window.innerHeight;
        // Redraw current frame
        frameIndex.set(frameIndex.get() + 0.0001); // trigger motion event
      }
    };
    
    handleResize(); // Initial sizing
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[400vh] w-full bg-black">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="w-full h-full object-cover"
        />
        {/* Overlay Content */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          {children}
        </div>
      </div>
    </div>
  );
}
