import React from "react";
import { AdminCard, AdminTable, StatusBadge } from "./AdminComponents";
import { WISHLIST } from "./data";

export function WishlistSection() {
    return (
        <div className="h-full flex flex-col">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Book Requests</h2>
                <p className="text-slate-500 mt-1">Review student book recommendations</p>
            </div>
            <AdminCard>
                <AdminTable headers={["Student", "Requested Book", "Status", "Actions"]}>
                    {WISHLIST.map((w, i) => (
                        <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                            <td className="font-medium text-slate-900">{w.stu}</td>
                            <td className="text-slate-600">{w.book}</td>
                            <td><StatusBadge s={w.status} /></td>
                            <td>
                                <div className="flex gap-2">
                                    <button className="text-green-600 hover:text-green-700 text-xs font-semibold uppercase tracking-wide">Approve</button>
                                    <span className="text-slate-300">|</span>
                                    <button className="text-red-500 hover:text-red-600 text-xs font-semibold uppercase tracking-wide">Reject</button>
                                </div>
                            </td>
                        </tr>
                    ))}
                </AdminTable>
            </AdminCard>
        </div>
    );
}
