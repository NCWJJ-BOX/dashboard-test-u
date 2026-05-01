'use client';
import DashboardLayout from "@/components/DashboardLayout";
import { Settings, Moon, Globe, Lock, Trash2 } from 'lucide-react';

export default function SettingsPage() {
  const sections = [
    {
      title: 'General',
      icon: Settings,
      items: [
        { label: 'Appearance', desc: 'Customize how the app looks', icon: Moon, toggle: true },
        { label: 'Language', desc: 'Choose your preferred language', value: 'English (US)', icon: Globe },
      ]
    },
    {
      title: 'Privacy & Security',
      icon: Lock,
      items: [
        { label: 'Data Usage', desc: 'Control how your data is used', toggle: true },
        { label: 'Public Profile', desc: 'Make your profile visible to others', toggle: false },
      ]
    }
  ];

  return (
    <DashboardLayout>
      <div className="max-w-4xl">
        <h1 className="text-3xl font-bold mb-8">Settings</h1>

        <div className="space-y-8">
          {sections.map((section) => (
            <div key={section.title}>
              <div className="flex items-center gap-2 mb-4 text-gray-400">
                <section.icon size={18} />
                <h2 className="text-sm font-bold uppercase tracking-wider">{section.title}</h2>
              </div>
              <div className="bg-white/5 border border-white/10 rounded-2xl overflow-hidden divide-y divide-white/10">
                {section.items.map((item) => (
                  <div key={item.label} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer">
                    <div className="flex items-center gap-4">
                      {item.icon && <div className="p-2 bg-white/5 rounded-lg border border-white/10"><item.icon size={18} /></div>}
                      <div>
                        <p className="font-medium">{item.label}</p>
                        <p className="text-xs text-gray-400">{item.desc}</p>
                      </div>
                    </div>
                    {item.toggle !== undefined ? (
                      <div className={`w-12 h-6 rounded-full relative transition-colors ${item.toggle ? 'bg-blue-500' : 'bg-white/10'}`}>
                        <div className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all ${item.toggle ? 'right-1' : 'left-1'}`}></div>
                      </div>
                    ) : (
                      <span className="text-sm text-gray-400">{item.value}</span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}

          <div className="pt-8 border-t border-white/10">
            <h2 className="text-sm font-bold uppercase tracking-wider text-red-400 mb-4">Danger Zone</h2>
            <button className="flex items-center gap-2 px-6 py-3 bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 rounded-xl transition-all font-medium">
              <Trash2 size={18} />
              Delete Account
            </button>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}
