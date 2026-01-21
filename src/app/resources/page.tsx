import { BookOpen, FileText, Video } from "lucide-react";

export default function ResourcesPage() {
    return (
        <div className="space-y-6">
            <div className="mb-8">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-400 to-teal-500 bg-clip-text text-transparent flex items-center gap-3">
                    <BookOpen className="w-8 h-8 text-teal-500" />
                    Study Resources
                </h1>
                <p className="text-gray-400 mt-2">
                    Curated materials to help you ace your exams.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                    <div key={i} className="group p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-all cursor-pointer">
                        <div className="flex items-start justify-between mb-4">
                            <div className="p-3 rounded-lg bg-teal-500/10 text-teal-400">
                                {i % 2 === 0 ? <Video className="w-6 h-6" /> : <FileText className="w-6 h-6" />}
                            </div>
                            <span className="text-xs font-medium px-2 py-1 rounded-full bg-white/10 text-gray-400">
                                {i % 2 === 0 ? "Video" : "PDF"}
                            </span>
                        </div>
                        <h3 className="text-lg font-semibold text-gray-200 mb-2 group-hover:text-teal-400 transition-colors">
                            {i % 2 === 0 ? "Calculus 101: Limits" : "Organic Chemistry Cheat Sheet"}
                        </h3>
                        <p className="text-sm text-gray-500 line-clamp-2">
                            Comprehensive guide covering all the basics you need to know about this topic.
                        </p>
                    </div>
                ))}
            </div>
        </div>
    );
}
