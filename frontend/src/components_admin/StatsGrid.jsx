import React from "react";
import { STATS_DATA } from "./data";

export function StatsGrid() {
    return (
        <div className="grid grid-cols-4 gap-6 mb-2">
            {STATS_DATA.map((t, i) => (
                <div key={i} className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm flex items-center justify-between">
                    <div>
                        <p className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-1">{t.label}</p>
                        <h3 className="text-2xl font-bold text-slate-800">{t.val}</h3>
                    </div>
                    <div className={`p-3 rounded-lg ${t.bg}`}>
                        <t.icon className={`w-6 h-6 ${t.color}`} />
                    </div>
                </div>
            ))}
        </div>
    );
}
