"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Play, X } from "lucide-react";

export default function DemoSection() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <section className="py-24 px-6 bg-slate-50 overflow-hidden relative">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row items-center gap-16">
                {/* Left: Text Content */}
                <motion.div
                    initial={{ opacity: 0, x: -30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex-1 text-center lg:text-left"
                >
                    <h2 className="text-4xl md:text-5xl font-bold mb-6 text-slate-900">
                        See PolicyAssist <br />
                        <span className="gradient-text">in Action</span>
                    </h2>
                    <p className="text-xl text-slate-600 mb-10 max-w-xl">
                        Watch how our AI intelligently breaks down complex
                        policy documents into clear, actionable answers in seconds.
                    </p>
                    <button
                        onClick={() => setIsOpen(true)}
                        className="group flex items-center justify-center lg:justify-start gap-4 text-primary-blue font-bold text-lg"
                    >
                        <div className="w-12 h-12 rounded-full border-2 border-primary-blue flex items-center justify-center transition-transform group-hover:scale-110">
                            <Play className="w-5 h-5 fill-current ml-1" />
                        </div>
                        Watch the Walkthrough
                    </button>
                </motion.div>

                {/* Right: Video Thumbnail with Float */}
                <motion.div
                    initial={{ opacity: 0, x: 30 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="flex-1 w-full"
                >
                    <motion.div
                        animate={{ y: [0, -15, 0] }}
                        transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                        className="relative group cursor-pointer aspect-video rounded-3xl overflow-hidden shadow-2xl border border-slate-200"
                        onClick={() => setIsOpen(true)}
                    >
                        <img
                            src="/videos/demo-thumbnail.png"
                            alt="Demo Preview"
                            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />

                        <div className="absolute inset-0 bg-black/20 flex items-center justify-center group-hover:bg-black/10 transition-colors">
                            <div className="w-20 h-20 bg-white/90 backdrop-blur-sm rounded-full flex items-center justify-center shadow-xl">
                                <Play className="w-8 h-8 text-primary-blue fill-current ml-1" />
                            </div>
                        </div>
                    </motion.div>
                </motion.div>
            </div>

            {/* Video Modal */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center p-4 md:p-10"
                    >
                        <button
                            onClick={() => setIsOpen(false)}
                            className="absolute top-10 right-10 text-white/50 hover:text-white transition-colors"
                        >
                            <X className="w-10 h-10" />
                        </button>

                        <motion.div
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.9, opacity: 0 }}
                            className="w-full max-w-6xl aspect-video bg-black rounded-2xl overflow-hidden shadow-2xl"
                        >
                            <video
                                controls
                                autoPlay
                                className="w-full h-full"
                                poster="/videos/demo-thumbnail.png"
                            >
                                <source src="/videos/demo-video.mp4" type="video/mp4" />
                                <source src="/videos/demo-video.webm" type="video/webm" />
                                Your browser does not support the video tag.
                            </video>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
