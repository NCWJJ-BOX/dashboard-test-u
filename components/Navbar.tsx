'use client';
import { Bell, Search, User as UserIcon } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="h-16 bg-white/5 backdrop-blur-md border-b border-white/10 flex items-center justify-between px-8 text-white sticky top-0 z-10 ml-64">
      <div className="flex items-center gap-4 bg-white/5 px-4 py-2 rounded-full border border-white/10 w-96">
        <Search size={18} className="text-gray-400" />
        <input 
          type="text" 
          placeholder="Search something..." 
          className="bg-transparent border-none outline-none text-sm w-full placeholder:text-gray-500"
        />
      </div>

      <div className="flex items-center gap-6">
        <button className="relative p-2 hover:bg-white/5 rounded-full transition-colors text-gray-400 hover:text-white">
          <Bell size={20} />
          <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-[#0f172a]"></span>
        </button>
        
        <div className="flex items-center gap-3 pl-4 border-l border-white/10">
          <div className="text-right">
            <p className="text-sm font-semibold">Test User</p>
            <p className="text-xs text-gray-400">Premium Plan</p>
          </div>
          <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-blue-500 to-purple-500 flex items-center justify-center border-2 border-white/20">
            <UserIcon size={20} />
          </div>
        </div>
      </div>
    </header>
  );
}
