import React from "react";

export function AdminCard({ children }) {
    return (
        <div className="bg-white rounded-xl shadow-sm border border-slate-200/60 overflow-hidden flex flex-col h-full">
            {children}
        </div>
    );
}

export function AdminTable({ headers, children }) {
    return (
        <div className="overflow-x-auto w-full">
            <table className="w-full text-base text-left">
                <thead className="bg-slate-50 text-slate-500 font-semibold border-b border-slate-200">
                    <tr>
                        {headers.map(h => (
                            <th key={h} className="px-6 py-4 whitespace-nowrap text-sm font-bold uppercase tracking-wider">{h}</th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 [&_td]:px-6 [&_td]:py-4">{children}</tbody>
            </table>
        </div>
    );
}

export function StatusBadge({ s }) {
    const map = {
        Available: "bg-emerald-50 text-emerald-700 border-emerald-100",
        Issued: "bg-blue-50 text-blue-700 border-blue-100",
        Reserved: "bg-amber-50 text-amber-700 border-amber-100",
        Overdue: "bg-rose-50 text-rose-700 border-rose-100",
        Active: "bg-emerald-50 text-emerald-700 border-emerald-100",
        Inactive: "bg-slate-100 text-slate-600 border-slate-200",
        Pending: "bg-amber-50 text-amber-700 border-amber-100",
        Paid: "bg-emerald-50 text-emerald-700 border-emerald-100",
        Approved: "bg-emerald-50 text-emerald-700 border-emerald-100",
    };
    return (
        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${map[s] || "bg-gray-100 text-gray-800"}`}>
            {s}
        </span>
    );
}
