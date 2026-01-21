import { ChatInterface } from "@/components/chat/ChatInterface";

export default function ChatPage() {
    return (
        <div className="h-full flex flex-col">
            <div className="mb-6">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-white to-gray-400 bg-clip-text text-transparent">
                    AI Tutor
                </h1>
                <p className="text-gray-400">Get personalized help with your studies</p>
            </div>
            <ChatInterface />
        </div>
    );
}
