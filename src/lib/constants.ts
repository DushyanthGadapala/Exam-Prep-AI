import { Home, Sparkles, MessageSquare, BookOpen, Settings } from "lucide-react";

export const NAVIGATION_ITEMS = [
    { name: "Dashboard", href: "/", icon: Home },
    { name: "Learning Path", href: "/learning-path", icon: Sparkles },
    { name: "AI Tutor", href: "/chat", icon: MessageSquare },
    { name: "Resources", href: "/resources", icon: BookOpen },
    { name: "Settings", href: "/settings", icon: Settings },
];
