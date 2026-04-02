"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";
import Overlay from "./Overlay";

const FRAME_COUNT = 73;

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [imagesLoaded, setImagesLoaded] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    const loadedImages: HTMLImageElement[] = [];
    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      const num = (i + 1).toString().padStart(3, "0");
      img.src = `/sequence/ezgif-frame-${num}.png`;
      img.onload = () => {
        setImagesLoaded((prev) => prev + 1);
      };
      loadedImages.push(img);
    }
    setImages(loadedImages);
  }, []);

  const drawImage = useCallback((index: number) => {
    if (!canvasRef.current || images.length < FRAME_COUNT) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = images[index];
    if (!img || !img.complete) return;

    const dpr = window.devicePixelRatio || 1;
    const displayW = window.innerWidth;
    const displayH = document.documentElement.clientHeight;
    const isSmallMobile = displayW < 660;

    const needsResize = Math.abs(canvas.width - displayW * dpr) > 2;

    if (needsResize) {
      canvas.width = displayW * dpr;
      canvas.height = displayH * dpr;
      canvas.style.width = `${displayW}px`;
      canvas.style.height = `${displayH}px`;
      canvas.style.left = "0";
      canvas.style.right = "auto";
      ctx.scale(dpr, dpr);
    }

    ctx.clearRect(0, 0, displayW, displayH);
    ctx.fillStyle = "#000";
    ctx.fillRect(0, 0, displayW, displayH);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";

    const srcW = img.width;
    const srcH = img.height;
    const imgRatio = srcW / srcH;
    const screenRatio = displayW / displayH;

    let drawWidth = displayW;
    let drawHeight = displayH;
    let offsetX = 0;
    let offsetY = 0;

    if (screenRatio > imgRatio) {
      drawWidth = displayW;
      drawHeight = displayW / imgRatio;
      offsetY = (displayH - drawHeight) / 2;
    } else {
      drawHeight = displayH;
      drawWidth = displayH * imgRatio;

      if (isSmallMobile) {
        // Show left 60% of image, placed on right side of screen
        // Shift image left so its left 60% fills the right portion of the viewport
        offsetX = displayW - drawWidth * 0.5;
      } else if (displayW < 768) {
        offsetX = (displayW - drawWidth) / 2;
      } else {
        offsetX = (displayW - drawWidth) / 2;
      }
    }

    ctx.drawImage(img, 0, 0, srcW, srcH, offsetX, offsetY, drawWidth, drawHeight);
  }, [images]);

  useEffect(() => {
    if (imagesLoaded > 0 && frameIndex.get() === 0) {
      drawImage(0);
    }
  }, [imagesLoaded, frameIndex, drawImage]);

  // Redraw on resize to handle orientation changes
  useEffect(() => {
    const handleResize = () => {
      // Reset canvas dimensions on resize
      if (canvasRef.current) {
        canvasRef.current.width = 0;
        canvasRef.current.height = 0;
      }
      drawImage(Math.round(frameIndex.get()));
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, drawImage, frameIndex]);

  useMotionValueEvent(frameIndex, "change", (latest) => {
    requestAnimationFrame(() => {
      const safeFrame = Math.max(0, Math.min(Math.round(latest), FRAME_COUNT - 1));
      drawImage(safeFrame);
    });
  });

  return (
    <div ref={containerRef} className="relative h-[500vh] bg-black">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden">
        {imagesLoaded < FRAME_COUNT && (
          <div className="absolute inset-0 z-50 flex items-center justify-center bg-black text-white/50 text-lg font-mono transition-opacity duration-500">
            Loading Showcase<span className="text-[#FFEA00] pl-2">{Math.round((imagesLoaded / FRAME_COUNT) * 100)}%</span>
          </div>
        )}
        <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
        <Overlay scrollYProgress={scrollYProgress} />
      </div>
    </div>
  );
}
