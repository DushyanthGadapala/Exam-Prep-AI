import Link from "next/link";
import { BookOpen, Trophy, ArrowRight, Zap, Target } from "lucide-react";

export default function Home() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-violet-600 to-indigo-600 p-8 shadow-2xl">
        <div className="relative z-10">
          <h1 className="text-3xl font-bold text-white mb-2">Welcome back, Student!</h1>
          <p className="text-indigo-100 mb-6 max-w-xl">
            You're on a 3-day streak. Keep up the momentum to reach your goal of mastering Calculus by Friday.
          </p>
          <Link
            href="/learning-path"
            className="inline-flex items-center px-6 py-3 rounded-xl bg-white text-indigo-600 font-semibold hover:bg-indigo-50 transition-colors shadow-lg"
          >
            Continue Learning <ArrowRight className="ml-2 w-4 h-4" />
          </Link>
        </div>
        {/* Decorative background elements */}
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-64 h-64 bg-white/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-20 w-32 h-32 bg-purple-500/20 rounded-full blur-2xl" />
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-lg bg-yellow-500/20 text-yellow-500">
              <Zap className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Current Streak</p>
              <p className="text-2xl font-bold text-gray-100">3 Days</p>
            </div>
          </div>
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-lg bg-green-500/20 text-green-500">
              <Trophy className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Topics Mastered</p>
              <p className="text-2xl font-bold text-gray-100">12</p>
            </div>
          </div>
        </div>
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md">
          <div className="flex items-center gap-4 mb-4">
            <div className="p-3 rounded-lg bg-blue-500/20 text-blue-500">
              <Target className="w-6 h-6" />
            </div>
            <div>
              <p className="text-sm text-gray-400">Next Goal</p>
              <p className="text-2xl font-bold text-gray-100">Physics 101</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity / Recommendations */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-md h-full">
          <h3 className="text-xl font-semibold text-gray-100 mb-4 flex items-center gap-2">
            <BookOpen className="w-5 h-5 text-purple-400" /> Recent Topics
          </h3>
          <div className="space-y-4">
            {[1, 2, 3].map((i) => (
              <div key={i} className="flex items-center justify-between p-4 rounded-xl bg-white/5 hover:bg-white/10 transition-colors border border-white/5 cursor-pointer group">
                <div>
                  <h4 className="font-medium text-gray-200 group-hover:text-purple-400 transition-colors">Derivatives & Integrals</h4>
                  <p className="text-xs text-gray-500">Mathematics • 2 hours ago</p>
                </div>
                <ArrowRight className="w-4 h-4 text-gray-500 group-hover:text-purple-400 opacity-0 group-hover:opacity-100 transition-all" />
              </div>
            ))}
          </div>
        </div>

        {/* Quick Actions Panel */}
        <div className="space-y-4">
          <Link href="/chat" className="block p-6 rounded-2xl bg-gradient-to-br from-pink-500/10 to-rose-500/10 border border-pink-500/20 hover:border-pink-500/40 transition-all group">
            <h3 className="text-xl font-semibold text-pink-100 mb-2">Need Help?</h3>
            <p className="text-gray-400 text-sm mb-4">Talk to your AI Tutor about any subject you're stuck on.</p>
            <span className="text-pink-400 font-medium group-hover:underline">Start Chat &rarr;</span>
          </Link>
          <div className="block p-6 rounded-2xl bg-gradient-to-br from-cyan-500/10 to-blue-500/10 border border-cyan-500/20 hover:border-cyan-500/40 transition-all cursor-pointer">
            <h3 className="text-xl font-semibold text-cyan-100 mb-2">Generate New Path</h3>
            <p className="text-gray-400 text-sm">Create a custom study plan for your next exam.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
