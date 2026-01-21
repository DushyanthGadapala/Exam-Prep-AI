"use client";

import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Calendar, BookOpen } from "lucide-react";
import { useState } from "react";

export default function LearningPathPage() {
    const [loading, setLoading] = useState(false);
    const [path, setPath] = useState<any>(null);

    async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
        e.preventDefault();
        setLoading(true);
        setPath(null);

        const formData = new FormData(e.currentTarget);
        const data = {
            subject: formData.get("subject"),
            date: formData.get("date"),
            goal: formData.get("goal"),
        };

        try {
            const res = await fetch("/api/gen-path", {
                method: "POST",
                body: JSON.stringify(data),
            });
            const json = await res.json();
            setPath(json);
        } catch (err) {
            console.error(err);
            alert("Failed to generate path. Please check your API key.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="max-w-4xl mx-auto space-y-8">
            <div className="mb-8">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-amber-200 to-yellow-500 bg-clip-text text-transparent flex items-center gap-3">
                    <Sparkles className="w-8 h-8 text-yellow-500" />
                    Generate Learning Path
                </h1>
                <p className="text-gray-400 mt-2">
                    Tell AI what you want to learn, and we'll build a custom curriculum for you.
                </p>
            </div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="rounded-3xl bg-white/5 backdrop-blur-xl border border-white/10 p-8 shadow-2xl"
            >
                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Subject / Topic</label>
                            <div className="relative">
                                <BookOpen className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
                                <input
                                    name="subject"
                                    type="text"
                                    required
                                    placeholder="e.g. Organic Chemistry"
                                    className="w-full pl-12 pr-4 py-3 bg-black/20 border border-white/10 rounded-xl focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500/50 outline-none text-gray-100 placeholder:text-gray-600 transition-all font-medium"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-300">Target Date</label>
                            <div className="relative">
                                <Calendar className="absolute left-4 top-3.5 w-5 h-5 text-gray-500" />
                                <input
                                    name="date"
                                    type="date"
                                    required
                                    className="w-full pl-12 pr-4 py-3 bg-black/20 border border-white/10 rounded-xl focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500/50 outline-none text-gray-100 placeholder:text-gray-600 transition-all [&::-webkit-calendar-picker-indicator]:invert"
                                />
                            </div>
                        </div>
                    </div>

                    <div className="space-y-2">
                        <label className="text-sm font-medium text-gray-300">Goal Description</label>
                        <textarea
                            name="goal"
                            required
                            rows={4}
                            placeholder="I need to prepare for my midterm exam covering chapters 1-5..."
                            className="w-full p-4 bg-black/20 border border-white/10 rounded-xl focus:ring-2 focus:ring-yellow-500/50 focus:border-yellow-500/50 outline-none text-gray-100 placeholder:text-gray-600 transition-all resize-none"
                        />
                    </div>

                    <div className="flex justify-end pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="group relative inline-flex items-center justify-center px-8 py-3.5 font-semibold text-white transition-all duration-200 bg-gradient-to-r from-amber-500 to-orange-600 rounded-xl hover:from-amber-600 hover:to-orange-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-amber-500 hover:shadow-lg hover:shadow-amber-500/20 active:scale-95 disabled:opacity-70 disabled:cursor-not-allowed"
                        >
                            {loading ? (
                                <span className="flex items-center gap-2">Generating...</span>
                            ) : (
                                <>
                                    <span className="mr-2">Generate Path</span>
                                    <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                                </>
                            )}
                        </button>
                    </div>
                </form>
            </motion.div>

            {path && path.error && (
                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500">
                    Error: {path.error}
                </div>
            )}

            {path && path.modules && (
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="space-y-4"
                >
                    <h2 className="text-2xl font-bold text-white">{path.title}</h2>
                    <p className="text-gray-400">{path.description}</p>

                    <div className="grid gap-4">
                        {path.modules.map((mod: any, i: number) => (
                            <div key={i} className="p-6 rounded-2xl bg-white/5 border border-white/10">
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="text-xl font-semibold text-amber-200">Module {i + 1}: {mod.title}</h3>
                                    <span className="px-3 py-1 rounded-full bg-white/10 text-xs text-gray-300">{mod.estimatedHours} hours</span>
                                </div>
                                <ul className="list-disc list-inside space-y-2 text-gray-300">
                                    {mod.topics?.map((topic: string, j: number) => (
                                        <li key={j}>{topic}</li>
                                    )) || <li>No topics details available</li>}
                                </ul>
                            </div>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>
    );
}
