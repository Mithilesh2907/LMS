import React from "react";
import { Search, Filter, Download, Plus, MoreVertical } from "lucide-react";
import { AdminCard, AdminTable, StatusBadge } from "./AdminComponents";
import { StatsGrid } from "./StatsGrid";
import { BOOKS } from "./data";

function BigButton({ icon: Icon, label, color, onClick }) {
    return (
        <button
            onClick={onClick}
            className={`${color} text-white p-6 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex flex-col items-center justify-center gap-3 w-full group`}
        >
            <div className="p-3 bg-white/20 rounded-full group-hover:scale-110 transition-transform">
                <Icon size={28} />
            </div>
            <span className="font-bold text-base tracking-wide">{label}</span>
        </button>
    );
}

import { TrendingBooks, RecentActivity } from "./Widgets";

export function BooksSection() {
    return (
        <div className="h-full flex flex-col">
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h2 className="text-2xl font-bold text-slate-800">Books Management</h2>
                    <p className="text-slate-500 mt-1">Manage library inventory and track book status</p>
                </div>
                <div className="relative">
                    <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                    <input
                        placeholder="Search books..."
                        className="pl-10 pr-4 py-2 bg-white border border-slate-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-64 shadow-sm"
                    />
                </div>
            </div>

            {/* ACTION BUTTONS */}
            <div className="grid grid-cols-3 gap-6 mb-6">
                <BigButton icon={Plus} label="Add New Book" color="bg-blue-600" />
                <BigButton icon={Download} label="Export Data" color="bg-emerald-600" />
                <BigButton icon={Filter} label="Filter Books" color="bg-amber-500" />
            </div>

            <div className="flex gap-6 items-start h-full">
                <div className="flex-1 flex flex-col gap-6 h-full">
                    <AdminCard>
                        <div className="p-6">
                            <StatsGrid />
                        </div>
                        <div className="px-6 pb-6 flex-1">
                            <AdminTable headers={["ID", "Title", "Author", "Category", "Status", "Actions"]}>
                                {BOOKS.map((b) => (
                                    <tr key={b.id} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                                        <td className="font-mono text-slate-500">{b.id}</td>
                                        <td className="font-medium text-slate-900">{b.title}</td>
                                        <td className="text-slate-600">{b.author}</td>
                                        <td>
                                            <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-slate-100 text-slate-600">
                                                {b.cat}
                                            </span>
                                        </td>
                                        <td><StatusBadge s={b.status} /></td>
                                        <td>
                                            <button className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-100 transition-colors">
                                                <MoreVertical size={16} />
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </AdminTable>
                        </div>
                    </AdminCard>
                </div>

                <div className="w-80 flex flex-col gap-6 sticky top-0">
                    <TrendingBooks />
                    <RecentActivity />
                </div>
            </div>
        </div>
    );
}
