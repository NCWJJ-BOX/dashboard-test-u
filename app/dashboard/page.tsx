'use client';
import DashboardLayout from "@/components/DashboardLayout";
import { TrendingUp, Users, ShoppingCart, DollarSign } from 'lucide-react';

export default function DashboardPage() {
  const stats = [
    { name: 'Total Users', value: '2,543', change: '+12.5%', icon: Users, color: 'text-blue-500' },
    { name: 'Total Sales', value: '$45,231', change: '+8.2%', icon: ShoppingCart, color: 'text-emerald-500' },
    { name: 'Revenue', value: '$12,430', change: '+23.1%', icon: DollarSign, color: 'text-purple-500' },
    { name: 'Growth', value: '18.4%', change: '+4.3%', icon: TrendingUp, color: 'text-orange-500' },
  ];

  return (
    <DashboardLayout>
      <div className="space-y-8">
        <div>
          <h1 className="text-3xl font-bold">Dashboard Overview</h1>
          <p className="text-gray-400 mt-2">Welcome back! Here's what's happening with your projects today.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat) => (
            <div key={stat.name} className="bg-white/5 backdrop-blur-sm border border-white/10 p-6 rounded-2xl hover:bg-white/10 transition-all duration-300 group">
              <div className="flex justify-between items-start">
                <div className={`p-3 rounded-xl bg-white/5 ${stat.color} group-hover:scale-110 transition-transform`}>
                  <stat.icon size={24} />
                </div>
                <span className="text-xs font-medium text-emerald-400 bg-emerald-400/10 px-2 py-1 rounded-full">{stat.change}</span>
              </div>
              <div className="mt-4">
                <h3 className="text-gray-400 text-sm font-medium">{stat.name}</h3>
                <p className="text-2xl font-bold mt-1">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Charts/Content Mockup */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 bg-white/5 border border-white/10 rounded-2xl p-6 h-[400px]">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold text-lg">Revenue Analytics</h3>
              <select className="bg-white/5 border border-white/10 rounded-lg px-3 py-1 text-sm outline-none">
                <option>Last 7 days</option>
                <option>Last 30 days</option>
              </select>
            </div>
            <div className="w-full h-64 flex items-end justify-between px-4">
               {/* Simple CSS bar chart mockup */}
               {[40, 70, 45, 90, 65, 80, 55].map((h, i) => (
                 <div key={i} className="w-12 bg-blue-500/20 rounded-t-lg relative group transition-all" style={{ height: `${h}%` }}>
                    <div className="absolute inset-0 bg-blue-500 rounded-t-lg scale-y-0 group-hover:scale-y-100 origin-bottom transition-transform duration-500"></div>
                 </div>
               ))}
            </div>
          </div>

          <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
            <h3 className="font-bold text-lg mb-6">Recent Activities</h3>
            <div className="space-y-6">
              {[
                { user: 'Sarah Connor', action: 'signed up', time: '2m ago' },
                { user: 'John Doe', action: 'purchased Premium', time: '15m ago' },
                { user: 'Kyle Reese', action: 'updated profile', time: '1h ago' },
                { user: 'T-800', action: 'failed login', time: '3h ago' },
              ].map((act, i) => (
                <div key={i} className="flex items-center gap-4">
                  <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-xs font-bold">
                    {act.user[0]}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm"><span className="font-bold">{act.user}</span> {act.action}</p>
                    <p className="text-xs text-gray-400">{act.time}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}