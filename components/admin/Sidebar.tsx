'use client';

import { LucideIcon, LayoutDashboard, Type, Briefcase, FileText, UtensilsCrossed, Settings, LogOut } from 'lucide-react';

interface SidebarProps {
    activeTab: string;
    onTabChange: (tab: string) => void;
    onLogout: () => void;
}

export default function Sidebar({ activeTab, onTabChange, onLogout }: SidebarProps) {
    const filters = [
        { id: 'general', label: 'General / Config', icon: Settings },
        { id: 'hero', label: 'Hero & Impact', icon: Type },
        { id: 'portfolio', label: 'Portfolio Projects', icon: Briefcase },
        { id: 'blog', label: 'Blog Posts', icon: FileText },
        { id: 'food', label: 'Food Reviews', icon: UtensilsCrossed },
    ];

    return (
        <aside className="w-full md:w-64 bg-black text-white p-6 flex flex-col h-full min-h-[500px] md:min-h-screen rounded-3xl md:rounded-r-3xl md:rounded-l-none">
            <div className="mb-10 flex items-center gap-2">
                <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
                    <LayoutDashboard className="w-4 h-4 text-black" />
                </div>
                <span className="font-bold text-xl tracking-tight">Admin 2.0</span>
            </div>

            <nav className="flex-1 space-y-2">
                {filters.map((item) => {
                    const Icon = item.icon;
                    return (
                        <button
                            key={item.id}
                            onClick={() => onTabChange(item.id)}
                            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${activeTab === item.id
                                    ? 'bg-white text-black shadow-lg translate-x-1'
                                    : 'text-gray-400 hover:text-white hover:bg-gray-900'
                                }`}
                        >
                            <Icon size={18} />
                            {item.label}
                        </button>
                    )
                })}
            </nav>

            <div className="mt-auto pt-6 border-t border-gray-800">
                <button
                    onClick={onLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-red-400 hover:bg-gray-900 transition-colors"
                >
                    <LogOut size={18} />
                    Log Out
                </button>
            </div>
        </aside>
    );
}
