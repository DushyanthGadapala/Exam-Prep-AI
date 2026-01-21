"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAVIGATION_ITEMS } from "@/lib/constants";
import { cn } from "@/lib/utils";

export function Sidebar() {
    const pathname = usePathname();

    return (
        <aside className="hidden md:flex flex-col w-72 fixed inset-y-0 z-50 backdrop-blur-xl bg-white/10 dark:bg-black/10 border-r border-white/20 shadow-xl">
            <div className="p-6">
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">
                    ExamPrepAI
                </h1>
            </div>
            <nav className="flex-1 px-4 space-y-2">
                {NAVIGATION_ITEMS.map((item) => {
                    const isActive = pathname === item.href;
                    return (
                        <Link
                            key={item.name}
                            href={item.href}
                            className={cn(
                                "flex items-center px-4 py-3 text-sm font-medium rounded-xl transition-all duration-200 group",
                                isActive
                                    ? "bg-blue-500/10 text-blue-600 dark:text-blue-400 shadow-sm border border-blue-500/20"
                                    : "text-gray-600 dark:text-gray-300 hover:bg-white/10 dark:hover:bg-white/5 hover:text-blue-500"
                            )}
                        >
                            <item.icon
                                className={cn(
                                    "mr-3 h-5 w-5 transition-colors",
                                    isActive ? "text-blue-600 dark:text-blue-400" : "text-gray-400 group-hover:text-blue-500"
                                )}
                            />
                            {item.name}
                        </Link>
                    );
                })}
            </nav>
            <div className="p-4 border-t border-white/10">
                <div className="flex items-center gap-3 px-2 py-2 rounded-xl bg-white/5 border border-white/10 backdrop-blur-sm">
                    <div className="h-8 w-8 rounded-full bg-gradient-to-tr from-purple-500 to-blue-500 animate-pulse" />
                    <div className="text-sm">
                        <p className="font-medium text-gray-700 dark:text-gray-200">Student</p>
                        <p className="text-xs text-gray-500 dark:text-gray-400">Pro Plan</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}
