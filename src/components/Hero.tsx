"use client";

import { motion } from "framer-motion";

export default function Hero() {
    return (
        <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-white">
            {/* Background animated gradients */}
            <div className="absolute inset-0 z-0">
                <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-primary-blue/10 rounded-full blur-[120px] animate-pulse" />
                <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-primary-purple/10 rounded-full blur-[120px] animate-pulse" />
            </div>

            <div className="container mx-auto px-6 relative z-10 text-center">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                >
                    <h1 className="text-6xl md:text-8xl font-extrabold tracking-tight mb-6">
                        <span className="block">Stop Reading.</span>
                        <span className="gradient-text">Start Asking.</span>
                    </h1>

                    <p className="text-xl md:text-2xl text-slate-600 max-w-2xl mx-auto mb-10">
                        Upload any policy document and get instant
                        AI-powered answers with source citations.
                    </p>

                    <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                        <button className="bg-primary-blue hover:bg-blue-600 text-white px-8 py-4 rounded-full font-bold text-lg shadow-lg shadow-blue-200 transition-all hover:scale-105 active:scale-95">
                            Upload Your First Document
                        </button>
                        <a
                            href="#demo"
                            className="text-slate-600 hover:text-primary-blue font-bold text-lg px-8 py-4 transition-colors"
                        >
                            Watch Demo
                        </a>
                    </div>
                </motion.div>

                {/* Floating elements decoration */}
                <motion.div
                    className="absolute -bottom-20 left-1/2 -translate-x-1/2 w-full max-w-4xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.5, duration: 1 }}
                >
                    {/* Subtle dash circles or lines can go here */}
                </motion.div>
            </div>
        </section>
    );
}
