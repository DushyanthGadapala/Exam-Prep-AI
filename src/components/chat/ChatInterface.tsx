"use client";

import { motion, AnimatePresence } from "framer-motion";
import { Send, Bot, User, Loader2, Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

// Define message type since we are managing it manually
type Message = {
    id: string;
    role: "user" | "assistant";
    content: string;
    createdAt?: Date;
};

export function ChatInterface() {
    // ---- Manual State Management (No Streams) ----
    const [messages, setMessages] = useState<Message[]>([]);
    const [input, setInput] = useState("");
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<Error | null>(null);

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setInput(e.target.value);
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!input.trim() || isLoading) return;

        const userText = input;
        setInput(""); // Clear input
        setError(null);

        // 1. Create User Message
        const userMessage: Message = {
            id: Date.now().toString(),
            role: "user",
            content: userText,
            createdAt: new Date(),
        };

        // 2. Optimistic UI Update
        const newHistory = [...messages, userMessage];
        setMessages(newHistory);
        setIsLoading(true);

        try {
            // 3. Send to Backend (Standard REST API)
            const response = await fetch("/api/chat", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ messages: newHistory }),
            });

            if (!response.ok) {
                const errorData = await response.json().catch(() => ({}));
                console.error("API Error Details:", errorData);
                throw new Error(errorData.error || "Failed to fetch response");
            }

            // 4. Parse JSON (Non-streaming)
            const data = await response.json(); // Expected: { role: 'assistant', content: '...' }

            const botMessage: Message = {
                id: (Date.now() + 1).toString(),
                role: "assistant",
                content: data.content,
                createdAt: new Date(),
            };

            // 5. Update UI with Bot Response
            setMessages((prev) => [...prev, botMessage]);

        } catch (err) {
            console.error("Chat Error:", err);
            setError(err instanceof Error ? err : new Error("Something went wrong"));
            // Optional: Revert optimistic update or show error
        } finally {
            setIsLoading(false);
        }
    };

    const handleRetry = () => {
        // Simple retry: just try submitting the last user message again if possible
        // For now, reload page is safest fallback or user can retype.
        window.location.reload();
    };

    // Auto-scroll logic
    const messagesEndRef = useRef<HTMLDivElement>(null);
    const scrollToBottom = () => {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
    };
    useEffect(() => {
        scrollToBottom();
    }, [messages, isLoading]);

    return (
        <div className="flex flex-col h-[calc(100vh-8rem)] w-full max-w-4xl mx-auto rounded-3xl bg-white/5 backdrop-blur-xl border border-white/20 shadow-2xl overflow-hidden relative">

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-4 md:p-6 space-y-6 scrollbar-hide">
                <AnimatePresence mode="popLayout">
                    {/* Empty State / Welcome Message */}
                    {messages.length === 0 && !isLoading && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex flex-col items-center justify-center h-full text-center space-y-6 p-8"
                        >
                            <div className="relative">
                                <div className="absolute -inset-1 rounded-full bg-gradient-to-r from-blue-600 to-purple-600 blur opacity-40 animate-pulse" />
                                <div className="relative p-5 rounded-full bg-white/10 border border-white/20 backdrop-blur-md">
                                    <Bot className="w-12 h-12 text-blue-400" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-2xl font-bold bg-gradient-to-r from-blue-300 via-purple-300 to-pink-300 bg-clip-text text-transparent">
                                    Your Personalized AI Tutor
                                </h3>
                                <p className="text-gray-400 max-w-sm mx-auto text-sm leading-relaxed">
                                    I can help you build study plans, explain complex topics, or quiz you on any subject.
                                </p>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full max-w-lg mt-4">
                                {["Generate a physics study plan", "Explain quantum entanglement", "Quiz me on world history", "Tips for efficient studying"].map((suggestion, i) => (
                                    <button
                                        key={i}
                                        onClick={() => setInput(suggestion)}
                                        className="p-3 text-xs text-left rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 hover:border-blue-500/30 transition-all text-gray-300 hover:text-white"
                                    >
                                        <Sparkles className="w-3 h-3 inline-block mr-2 text-blue-400" />
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        </motion.div>
                    )}

                    {/* Messages List */}
                    {messages.map((m) => (
                        <motion.div
                            key={m.id}
                            initial={{ opacity: 0, y: 10, scale: 0.98 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            className={cn(
                                "flex w-full",
                                m.role === "user" ? "justify-end" : "justify-start"
                            )}
                        >
                            <div
                                className={cn(
                                    "flex items-start max-w-[85%] md:max-w-[75%] rounded-2xl p-4 shadow-lg",
                                    m.role === "user"
                                        ? "bg-gradient-to-br from-blue-600 to-blue-700 text-white rounded-br-none"
                                        : "bg-white/10 backdrop-blur-md border border-white/10 text-gray-100 rounded-bl-none"
                                )}
                            >
                                <div className="mr-3 mt-1 shrink-0 opacity-80">
                                    {m.role === "user" ? <User size={16} /> : <Bot size={16} className="text-blue-300" />}
                                </div>
                                <div className="prose prose-sm prose-invert leading-relaxed whitespace-pre-wrap break-words">
                                    {m.content}
                                </div>
                            </div>
                        </motion.div>
                    ))}

                    {/* Loading Indicator */}
                    {isLoading && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            className="flex justify-start w-full"
                        >
                            <div className="bg-white/5 backdrop-blur-md p-3 rounded-2xl rounded-bl-none border border-white/10 flex items-center gap-3">
                                <Loader2 className="w-4 h-4 animate-spin text-blue-400" />
                                <span className="text-xs text-gray-400 tracking-wide">Thinking...</span>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
                <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 border-t border-white/10 bg-black/20 backdrop-blur-xl">
                {error && (
                    <div className="mb-4 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-sm flex items-center justify-between">
                        <span className="flex items-center gap-2">⚠️ {error.message || "An error occurred."}</span>
                        <button onClick={handleRetry} className="text-xs underline hover:text-red-400">Retry</button>
                    </div>
                )}

                <form onSubmit={handleSubmit} className="relative flex items-center gap-2 max-w-4xl mx-auto">
                    <input
                        className="flex-1 bg-white/5 border border-white/10 text-white text-sm rounded-xl px-5 py-3.5 focus:outline-none focus:ring-2 focus:ring-blue-500/50 focus:border-transparent placeholder:text-gray-500 transition-all shadow-inner"
                        value={input}
                        onChange={handleInputChange}
                        placeholder="Ask me anything..."
                    />
                    <button
                        type="submit"
                        disabled={isLoading || !input.trim()}
                        className="p-3.5 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-500 hover:to-purple-500 text-white rounded-xl shadow-lg shadow-blue-900/20 disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 group"
                    >
                        <Send className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
                    </button>
                </form>
            </div>
        </div>
    );
}
