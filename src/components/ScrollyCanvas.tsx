'use client';

import { useEffect, useRef, useState } from 'react';
import { useScroll, useTransform, useMotionValueEvent } from 'framer-motion';
import Overlay from './Overlay';

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  const [mounted, setMounted] = useState(false);

  const lastWidth = useRef(0);
  const lastHeight = useRef(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, 119]);

  // Preload images sequentially/normally
  useEffect(() => {
    setMounted(true);
    let isMounted = true;
    const loadedImages: HTMLImageElement[] = [];

    for (let i = 0; i <= 119; i++) {
      const img = new Image();
      const numStr = i.toString().padStart(3, '0');
      img.src = `/sequence/frame_${numStr}_delay-0.066s.webp`;
      
      img.onload = () => {
        if (i === 0 && canvasRef.current && isMounted) {
          renderFrame(img);
        }
      };
      
      loadedImages.push(img);
    }
    
    setImages(loadedImages);

    return () => {
      isMounted = false;
    };
  }, []);

  const resizeCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    // Fix mobile scroll stutter: bypass resize computations if the width hasn't changed 
    // and height changes are minimal (ignoring sliding address-bar changes)
    if (window.innerWidth === lastWidth.current && Math.abs(window.innerHeight - lastHeight.current) < 120) {
      return;
    }
    lastWidth.current = window.innerWidth;
    lastHeight.current = window.innerHeight;

    const dpr = window.devicePixelRatio || 1;
    canvas.width = window.innerWidth * dpr;
    canvas.height = window.innerHeight * dpr;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;
  };

  const renderFrame = (img: HTMLImageElement) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Allocate canvas size safely and performant
    resizeCanvas();

    // Handle object-fit: cover for canvas
    const canvasRatio = canvas.width / canvas.height;
    const imageRatio = img.width / img.height;

    let renderWidth, renderHeight, x, y;

    if (canvasRatio > imageRatio) {
      renderWidth = canvas.width;
      renderHeight = canvas.width / imageRatio;
      x = 0;
      y = (canvas.height - renderHeight) / 2;
    } else {
      renderWidth = canvas.height * imageRatio;
      renderHeight = canvas.height;
      x = (canvas.width - renderWidth) / 2;
      y = 0;
    }

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, x, y, renderWidth, renderHeight);
  };

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (images.length > 0) {
      const index = Math.min(Math.round(latest), images.length - 1);
      if (images[index] && images[index].complete) {
        renderFrame(images[index]);
      }
    }
  });

  // Handle window resize dynamically
  useEffect(() => {
    const handleResize = () => {
      if (images.length > 0) {
        const index = Math.min(Math.round(frameIndex.get()), images.length - 1);
        if (images[index] && images[index].complete) {
           renderFrame(images[index]);
        }
      }
    };

    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [images, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#050505]">
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#050505]">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 block w-full h-full"
        />
        <Overlay scrollProgress={scrollYProgress} />
      </div>
    </div>
  );
}
