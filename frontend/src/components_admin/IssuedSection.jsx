import React from "react";
import { AdminCard, AdminTable, StatusBadge } from "./AdminComponents";
import { ISSUED } from "./data";

export function IssuedSection() {
    return (
        <div className="h-full flex flex-col">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Issued & Reserved</h2>
                <p className="text-slate-500 mt-1">Track circulation and due dates</p>
            </div>
            <AdminCard>
                <AdminTable headers={["Student", "Book", "Due Date", "Fine", "Status"]}>
                    {ISSUED.map((i, idx) => (
                        <tr key={idx} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                            <td className="font-medium text-slate-900">{i.stu}</td>
                            <td className="text-slate-600">{i.book}</td>
                            <td className="text-slate-600">{i.due}</td>
                            <td className={`font-mono ${i.fine !== "₹0" ? "text-red-600 font-bold" : "text-slate-400"}`}>{i.fine}</td>
                            <td><StatusBadge s={i.status} /></td>
                        </tr>
                    ))}
                </AdminTable>
            </AdminCard>
        </div>
    );
}
