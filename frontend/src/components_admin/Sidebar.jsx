import React from "react";
import { LayoutDashboard } from "lucide-react";

export function Sidebar({ labels, active, onNavigate }) {
    return (
        <aside className="w-80 bg-slate-900 text-slate-300 flex flex-col shadow-xl z-10">
            <div className="p-6 border-b border-slate-800">
                <div className="flex items-center gap-3 text-white">
                    <LayoutDashboard className="w-8 h-8 text-blue-500" />
                    <h1 className="text-xl font-bold tracking-tight">SmartLibrary<span className="text-blue-500">AI</span></h1>
                </div>
            </div>

            <nav className="flex-1 overflow-y-auto py-6 px-4 space-y-1">
                {labels.map((item, i) => (
                    <Item
                        key={i}
                        data={item}
                        active={i === active}
                        onClick={() => onNavigate(i)}
                    />
                ))}
            </nav>

            <div className="p-4 border-t border-slate-800">
                <div className="flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-slate-800 cursor-pointer transition-colors">
                    <div className="w-8 h-8 rounded-full bg-blue-600 flex items-center justify-center text-white font-bold text-xs">A</div>
                    <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-white truncate">Admin User</p>
                        <p className="text-xs text-slate-500 truncate">admin@library.ai</p>
                    </div>
                </div>
            </div>
        </aside>
    );
}

function Item({ data, active, onClick }) {
    const Icon = data.icon;
    return (
        <button
            onClick={onClick}
            className={`w-full flex items-center gap-6 px-6 py-5 rounded-lg text-lg font-medium transition-all duration-200 group ${active
                ? "bg-blue-600 text-white shadow-lg shadow-blue-900/20"
                : "hover:bg-slate-800 hover:text-white"
                }`}
        >
            <Icon className={`w-6 h-6 transition-colors ${active ? "text-white" : "text-slate-500 group-hover:text-white"}`} />
            {data.label}
        </button>
    );
}
