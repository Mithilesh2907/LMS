import React from "react";
import { Clock, TrendingUp, Calendar as CalendarIcon, ChevronRight } from "lucide-react";

export function WidgetCard({ title, icon: Icon, children, className = "" }) {
    return (
        <div className={`bg-white rounded-xl shadow-sm border border-slate-200/60 p-5 flex flex-col ${className}`}>
            <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-2">
                    {Icon && <Icon size={18} className="text-slate-400" />}
                    <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide">{title}</h3>
                </div>
            </div>
            <div className="flex-1">
                {children}
            </div>
        </div>
    );
}

export function RecentActivity() {
    const activities = [
        { text: "Aiony Haust returned '1984'", time: "2m ago", type: "return" },
        { text: "New student registered: John Doe", time: "15m ago", type: "new" },
        { text: "Jimmy Fermin paid fine ₹50", time: "1h ago", type: "payment" },
        { text: "Stock update: +5 copies of 'Clean Code'", time: "3h ago", type: "stock" },
    ];

    return (
        <WidgetCard title="Recent Activity" icon={Clock}>
            <div className="space-y-4">
                {activities.map((act, i) => (
                    <div key={i} className="flex gap-3 items-start">
                        <div className={`w-2 h-2 mt-1.5 rounded-full ${act.type === 'return' ? 'bg-emerald-400' :
                                act.type === 'payment' ? 'bg-blue-400' :
                                    act.type === 'new' ? 'bg-purple-400' : 'bg-slate-300'
                            }`} />
                        <div>
                            <p className="text-sm text-slate-600 leading-snug">{act.text}</p>
                            <p className="text-xs text-slate-400 mt-0.5">{act.time}</p>
                        </div>
                    </div>
                ))}
            </div>
            <button className="w-full mt-4 text-xs font-medium text-blue-600 hover:text-blue-700 text-center py-2 border-t border-slate-50">
                View All History
            </button>
        </WidgetCard>
    );
}

export function TrendingBooks() {
    const books = [
        { title: "Sapiens", author: "Yuval Noah Harari", issues: 42, color: "bg-orange-50 text-orange-600" },
        { title: "Atomic Habits", author: "James Clear", issues: 38, color: "bg-blue-50 text-blue-600" },
        { title: "The Pragmatic Programmer", author: "Andy Hunt", issues: 25, color: "bg-purple-50 text-purple-600" },
    ];

    return (
        <WidgetCard title="Trending Now" icon={TrendingUp}>
            <div className="space-y-3">
                {books.map((b, i) => (
                    <div key={i} className="flex items-center gap-3 p-2 hover:bg-slate-50 rounded-lg transition-colors cursor-pointer group">
                        <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-sm ${b.color}`}>
                            #{i + 1}
                        </div>
                        <div className="flex-1 min-w-0">
                            <h4 className="text-sm font-medium text-slate-900 truncate group-hover:text-blue-600 transition-colors">{b.title}</h4>
                            <p className="text-xs text-slate-500 truncate">{b.author}</p>
                        </div>
                        <div className="text-xs font-semibold text-slate-600">
                            {b.issues}
                        </div>
                    </div>
                ))}

            </div>
        </WidgetCard>
    );
}

export function MiniCalendar() {
    const today = new Date();
    const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa'];

    return (
        <WidgetCard title="Calendar" icon={CalendarIcon}>
            <div className="text-center mb-4">
                <p className="text-3xl font-bold text-slate-800">{today.getDate()}</p>
                <p className="text-sm text-slate-500 uppercase tracking-wide">{today.toLocaleString('default', { month: 'long', year: 'numeric' })}</p>
            </div>
            <div className="grid grid-cols-7 text-center text-xs gap-1">
                {days.map(d => <div key={d} className="text-slate-400 font-medium py-1">{d}</div>)}
                {[...Array(30)].map((_, i) => (
                    <div key={i} className={`py-1 rounded-full ${i + 1 === today.getDate() ? 'bg-blue-600 text-white font-bold' : 'text-slate-600 hover:bg-slate-100'}`}>
                        {i + 1}
                    </div>
                ))}
            </div>
        </WidgetCard>
    );
}
