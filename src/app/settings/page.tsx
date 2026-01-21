import { User, Bell, Shield, Moon } from "lucide-react";

export default function SettingsPage() {
    return (
        <div className="max-w-2xl">
            <div className="mb-8">
                <h1 className="text-3xl font-bold bg-gradient-to-r from-gray-200 to-gray-400 bg-clip-text text-transparent">
                    Settings
                </h1>
                <p className="text-gray-400 mt-2">
                    Manage your account preferences.
                </p>
            </div>

            <div className="space-y-6">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <h3 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
                        <User className="w-5 h-5 text-blue-500" /> Account
                    </h3>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center py-2 border-b border-white/5">
                            <span className="text-gray-400">Display Name</span>
                            <span className="text-gray-200">Student User</span>
                        </div>
                        <div className="flex justify-between items-center py-2 border-b border-white/5">
                            <span className="text-gray-400">Email</span>
                            <span className="text-gray-200">student@example.com</span>
                        </div>
                    </div>
                </div>

                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                    <h3 className="text-lg font-semibold text-gray-200 mb-4 flex items-center gap-2">
                        <Bell className="w-5 h-5 text-yellow-500" /> Notifications
                    </h3>
                    <div className="flex items-center justify-between py-2">
                        <span className="text-gray-400">Study Reminders</span>
                        <div className="w-10 h-6 rounded-full bg-blue-600 relative cursor-pointer">
                            <div className="absolute right-1 top-1 w-4 h-4 rounded-full bg-white shadow-sm" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
