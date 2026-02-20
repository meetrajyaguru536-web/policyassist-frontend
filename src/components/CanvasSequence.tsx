"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, motion, AnimatePresence } from "framer-motion";

interface CanvasSequenceProps {
    basePath: string; // e.g. "/images/story/"
    frameCount: number;
    containerHeight: string; // e.g. "300vh"
    children?: React.ReactNode;
    textSequence?: {
        range: [number, number];
        text: string;
    }[];
}

export default function CanvasSequence({
    basePath,
    frameCount,
    containerHeight,
    children,
    textSequence,
}: CanvasSequenceProps) {
    const containerRef = useRef<HTMLDivElement>(null);
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [images, setImages] = useState<HTMLImageElement[]>([]);
    const [isLoaded, setIsLoaded] = useState(false);

    const { scrollYProgress } = useScroll({
        target: containerRef,
        offset: ["start start", "end end"],
    });

    // Map scroll progress (0-1) to frame index (1-frameCount)
    const frameIndex = useTransform(scrollYProgress, [0, 1], [1, frameCount]);

    // Preload images
    useEffect(() => {
        let loadedCount = 0;
        const loadedImages: HTMLImageElement[] = [];

        for (let i = 1; i <= frameCount; i++) {
            const img = new Image();
            // Adjust path format as needed (e.g. padding zeros)
            img.src = `${basePath}${i}.jpg`;
            img.onload = () => {
                loadedCount++;
                if (loadedCount === frameCount) {
                    setIsLoaded(true);
                }
            };
            loadedImages.push(img);
        }
        setImages(loadedImages);
    }, [basePath, frameCount]);

    // Render loop
    useEffect(() => {
        if (!isLoaded || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext("2d");
        if (!context) return;

        let requestId: number;

        const render = () => {
            // Get current frame index from Framer Motion's MotionValue
            const currentFrame = Math.floor(frameIndex.get());
            const img = images[currentFrame - 1];

            if (img && img.complete) {
                // Clear and draw
                context.clearRect(0, 0, canvas.width, canvas.height);

                // Scale to fit (aspect ratio maintain)
                const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
                const x = (canvas.width / 2) - (img.width / 2) * scale;
                const y = (canvas.height / 2) - (img.height / 2) * scale;
                context.drawImage(img, x, y, img.width * scale, img.height * scale);
            }

            requestId = requestAnimationFrame(render);
        };

        requestId = requestAnimationFrame(render);
        return () => cancelAnimationFrame(requestId);
    }, [isLoaded, images, frameIndex]);

    // Update canvas size on mount/resize
    useEffect(() => {
        const handleResize = () => {
            if (canvasRef.current) {
                canvasRef.current.width = window.innerWidth;
                canvasRef.current.height = window.innerHeight;
            }
        };
        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <div ref={containerRef} style={{ height: containerHeight }} className="relative">
            <div className="sticky top-0 left-0 w-full h-screen overflow-hidden">
                <canvas ref={canvasRef} className="w-full h-full object-cover" />

                {/* Text Overlays */}
                {textSequence && (
                    <div className="absolute inset-0 flex items-center justify-center p-6 text-center z-10">
                        <AnimatePresence>
                            {textSequence.map((seq, idx) => {
                                const isActive = frameIndex.get() >= seq.range[0] && frameIndex.get() <= seq.range[1];
                                if (!isActive) return null;

                                return (
                                    <motion.h2
                                        key={idx}
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        exit={{ opacity: 0, scale: 1.1 }}
                                        className="text-4xl md:text-6xl font-bold text-white drop-shadow-lg max-w-4xl"
                                    >
                                        {seq.text}
                                    </motion.h2>
                                );
                            })}
                        </AnimatePresence>
                    </div>
                )}

                {children}

                {!isLoaded && (
                    <div className="absolute inset-0 flex items-center justify-center bg-slate-900 text-white font-bold">
                        Loading Experience...
                    </div>
                )}
            </div>
        </div>
    );
}
