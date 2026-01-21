"use client";

import { useState } from "react";
import { Menu, X } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Header() {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
    const pathname = usePathname();

    return (
        <>
            <header className="sticky top-0 z-40 flex h-16 w-full items-center justify-between border-b border-white/20 bg-white/5 backdrop-blur-lg px-6 shadow-sm md:pl-80 dark:bg-black/5">
                <div className="flex items-center gap-4">
                    <button
                        className="md:hidden p-2 -ml-2 text-gray-500 hover:text-gray-700 dark:text-gray-400"
                        onClick={() => setIsMobileMenuOpen(true)}
                    >
                        <Menu className="w-6 h-6" />
                    </button>
                    <h2 className="text-lg font-semibold text-gray-800 dark:text-gray-100">
                        {NAVIGATION_ITEMS.find((i) => i.href === pathname)?.name || "Dashboard"}
                    </h2>
                </div>
                <div className="flex items-center gap-4">
                    {/* Header Actions */}
                </div>
            </header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm md:hidden"
                        />
                        <motion.div
                            initial={{ x: "-100%" }}
                            animate={{ x: 0 }}
                            exit={{ x: "-100%" }}
                            transition={{ type: "spring", bounce: 0, duration: 0.3 }}
                            className="fixed inset-y-0 left-0 z-50 w-64 bg-zinc-900/95 border-r border-white/10 backdrop-blur-xl md:hidden p-6 shadow-2xl"
                        >
                            <div className="flex items-center justify-between mb-8">
                                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                                    ExamPrepAI
                                </h1>
                                <button onClick={() => setIsMobileMenuOpen(false)} className="text-gray-400">
                                    <X className="w-6 h-6" />
                                </button>
                            </div>
                            <nav className="space-y-2">
                                {NAVIGATION_ITEMS.map((item) => {
                                    const isActive = pathname === item.href;
                                    return (
                                        <Link
                                            key={item.name}
                                            href={item.href}
                                            onClick={() => setIsMobileMenuOpen(false)}
                                            className={cn(
                                                "flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200",
                                                isActive
                                                    ? "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                                                    : "text-gray-300 hover:bg-white/10 hover:text-blue-400"
                                            )}
                                        >
                                            <item.icon className="mr-3 h-5 w-5" />
                                            {item.name}
                                        </Link>
                                    );
                                })}
                            </nav>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
}
