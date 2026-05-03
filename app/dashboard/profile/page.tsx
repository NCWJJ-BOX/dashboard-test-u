'use client';
import DashboardLayout from "@/components/DashboardLayout";
import { User, Mail, Camera, Shield, Bell } from 'lucide-react';

export default function ProfilePage() {
  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">User Profile</h1>

        <div className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden">
          <div className="h-32 bg-gradient-to-r from-blue-600 to-purple-600"></div>
          <div className="px-8 pb-8">
            <div className="relative -mt-12 flex items-end justify-between mb-8">
              <div className="relative">
                <div className="w-32 h-32 rounded-3xl bg-[#0f172a] p-1 border-4 border-[#0f172a]">
                  <div className="w-full h-full rounded-2xl bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center border border-white/20">
                    <User size={48} className="text-white" />
                  </div>
                </div>
                <button className="absolute bottom-2 right-2 p-2 bg-blue-500 rounded-lg border border-white/20 hover:bg-blue-600 transition-colors">
                  <Camera size={16} />
                </button>
              </div>
              <button className="px-6 py-2 bg-white/10 hover:bg-white/20 border border-white/10 rounded-xl font-medium transition-all">
                Edit Profile
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <div>
                  <label className="text-sm text-gray-400 block mb-2">Full Name</label>
                  <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-3 rounded-xl">
                    <User size={18} className="text-gray-400" />
                    <input type="text" defaultValue="Test User" className="bg-transparent outline-none w-full" readOnly />
                  </div>
                </div>
                <div>
                  <label className="text-sm text-gray-400 block mb-2">Email Address</label>
                  <div className="flex items-center gap-3 bg-white/5 border border-white/10 px-4 py-3 rounded-xl">
                    <Mail size={18} className="text-gray-400" />
                    <input type="email" defaultValue="test@example.com" className="bg-transparent outline-none w-full" readOnly />
                  </div>
                </div>
              </div>

              <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
                <h3 className="font-bold mb-4 flex items-center gap-2">
                  <Shield size={18} className="text-blue-400" />
                  Account Security
                </h3>
                <div className="space-y-4">
                  <div className="flex items-center justify-between p-3 bg-white/5 rounded-xl border border-white/10">
                    <div className="flex items-center gap-3">
                      <Bell size={18} className="text-gray-400" />
                      <span className="text-sm">Two-Factor Auth</span>
                    </div>
                    <div className="w-10 h-5 bg-blue-500 rounded-full relative cursor-pointer">
                      <div className="absolute right-1 top-1 w-3 h-3 bg-white rounded-full"></div>
                    </div>
                  </div>
                  <button className="w-full text-sm font-medium text-blue-400 hover:text-blue-300 py-2 transition-colors">
                    Change Password
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
