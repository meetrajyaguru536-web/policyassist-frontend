"use client";

import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Upload, FileText, CheckCircle2 } from "lucide-react";

export default function UploadSection() {
    const [isDragging, setIsDragging] = useState(false);
    const [uploadStatus, setUploadStatus] = useState<"idle" | "uploading" | "done">("idle");
    const [progress, setProgress] = useState(0);
    const fileInputRef = useRef<HTMLInputElement>(null);

    const simulateUpload = () => {
        setUploadStatus("uploading");
        setProgress(0);
        const interval = setInterval(() => {
            setProgress((prev) => {
                if (prev >= 100) {
                    clearInterval(interval);
                    setUploadStatus("done");
                    return 100;
                }
                return prev + 5;
            });
        }, 100);
    };

    const handleDrop = (e: React.DragEvent) => {
        e.preventDefault();
        setIsDragging(false);
        if (e.dataTransfer.files && e.dataTransfer.files[0]) {
            simulateUpload();
        }
    };

    return (
        <section className="relative py-24 px-6 overflow-hidden">
            {/* Background with overlay */}
            <div className="absolute inset-0 z-0 bg-slate-900">
                <div
                    className="absolute inset-0 opacity-40 bg-cover bg-center"
                    style={{ backgroundImage: 'linear-gradient(135deg, #1e293b 0%, #0f172a 100%)' }}
                />
                <div className="absolute inset-0 bg-primary-blue/10 mix-blend-overlay" />
            </div>

            <div className="max-w-4xl mx-auto relative z-10">
                <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                    className="bg-white rounded-3xl p-8 md:p-12 shadow-2xl overflow-hidden"
                >
                    <div className="text-center mb-8">
                        <h2 className="text-3xl font-bold mb-4">Upload Your Policy</h2>
                        <p className="text-slate-500">Supported formats: PDF, TXT</p>
                    </div>

                    <AnimatePresence mode="wait">
                        {uploadStatus === "idle" ? (
                            <motion.div
                                key="dropzone"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onDragOver={(e) => { e.preventDefault(); setIsDragging(true); }}
                                onDragLeave={() => setIsDragging(false)}
                                onDrop={handleDrop}
                                onClick={() => fileInputRef.current?.click()}
                                className={`
                  border-3 border-dashed rounded-2xl p-12 flex flex-col items-center justify-center cursor-pointer transition-all
                  ${isDragging ? "border-primary-blue bg-blue-50 scale-[1.02]" : "border-slate-200 hover:border-primary-blue hover:bg-slate-50"}
                `}
                            >
                                <input type="file" className="hidden" ref={fileInputRef} onChange={simulateUpload} accept=".pdf,.txt" />

                                <div className="relative mb-6">
                                    <motion.div
                                        animate={{ y: [0, -5, 0] }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="p-4 bg-primary-blue/10 rounded-full"
                                    >
                                        <Upload className="w-12 h-12 text-primary-blue" />
                                    </motion.div>

                                    {/* Floating icons around */}
                                    <motion.div
                                        animate={{ x: [0, 10, 0], y: [0, -10, 0] }}
                                        transition={{ duration: 3, repeat: Infinity }}
                                        className="absolute -top-4 -right-12 p-2 bg-white shadow-lg rounded-lg"
                                    >
                                        <FileText className="w-6 h-6 text-red-400" />
                                    </motion.div>
                                    <motion.div
                                        animate={{ x: [0, -10, 0], y: [0, 10, 0] }}
                                        transition={{ duration: 4, repeat: Infinity }}
                                        className="absolute bottom-0 -left-12 p-2 bg-white shadow-lg rounded-lg"
                                    >
                                        <FileText className="w-6 h-6 text-blue-400" />
                                    </motion.div>
                                </div>

                                <p className="text-lg font-medium">Drag & drop your file here</p>
                                <p className="text-slate-400 text-sm mt-2">or click to browse files</p>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="uploading"
                                initial={{ opacity: 0, scale: 0.95 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="py-12 flex flex-col items-center"
                            >
                                {uploadStatus === "uploading" ? (
                                    <>
                                        <div className="w-full max-w-md bg-slate-100 h-3 rounded-full overflow-hidden mb-6">
                                            <motion.div
                                                className="bg-primary-blue h-full"
                                                initial={{ width: 0 }}
                                                animate={{ width: `${progress}%` }}
                                            />
                                        </div>
                                        <p className="text-lg font-bold animate-pulse">Uploading Document... {progress}%</p>
                                    </>
                                ) : (
                                    <>
                                        <CheckCircle2 className="w-20 h-20 text-green-500 mb-6" />
                                        <h3 className="text-2xl font-bold mb-2">Upload Complete!</h3>
                                        <p className="text-slate-500 mb-8">Your document is ready for analysis.</p>
                                        <button
                                            onClick={() => setUploadStatus("idle")}
                                            className="text-primary-blue font-bold hover:underline"
                                        >
                                            Upload another file
                                        </button>
                                    </>
                                )}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>

            {/* Floating background elements */}
            <div className="absolute top-1/2 left-10 hidden lg:block opacity-20">
                <FileText className="w-24 h-24 text-white animate-float" />
            </div>
            <div className="absolute bottom-20 right-20 hidden lg:block opacity-20">
                <Upload className="w-20 h-20 text-white animate-float" style={{ animationDelay: '1s' }} />
            </div>
        </section>
    );
}
