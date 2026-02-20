"use client";

import { motion } from "framer-motion";
import { MessageSquare, FileJson, Search } from "lucide-react";

const features = [
    {
        title: "Ask Questions",
        description: "Get instant answers based on your documents",
        example: '"Show me the parental leave policy"',
        icon: <MessageSquare className="w-10 h-10 text-primary-blue" />,
    },
    {
        title: "Smart Summaries",
        description: "Summarize complex sections in seconds",
        example: '"Summarize the benefits section"',
        icon: <FileJson className="w-10 h-10 text-primary-purple" />,
    },
    {
        title: "View Sources",
        description: "See exactly where answers come from",
        example: '"Show me the source"',
        icon: <Search className="w-10 h-10 text-blue-500" />,
    },
];

export default function FeaturesGrid() {
    return (
        <section id="features" className="py-24 px-6 bg-slate-50">
            <div className="max-w-7xl mx-auto">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold mb-4">Powerful Features</h2>
                    <p className="text-slate-500 max-w-2xl mx-auto text-lg">
                        Experience the next generation of document management with AI.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {features.map((feature, idx) => (
                        <motion.div
                            key={idx}
                            whileHover={{ y: -10, boxShadow: "0 20px 40px rgba(0,0,0,0.08)" }}
                            className="bg-white p-8 rounded-3xl border border-slate-100 transition-all cursor-default"
                        >
                            <div className="mb-6">{feature.icon}</div>
                            <h3 className="text-2xl font-bold mb-4">{feature.title}</h3>
                            <p className="text-slate-500 mb-6">{feature.description}</p>

                            <div className="bg-slate-50 p-4 rounded-xl border border-slate-200">
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-2">Example</p>
                                <p className="text-slate-700 italic">{feature.example}</p>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
