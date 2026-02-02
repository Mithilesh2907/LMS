import React from "react";
import { AdminCard, AdminTable, StatusBadge } from "./AdminComponents";
import { FEES } from "./data";

export function FeesSection() {
    return (
        <div className="h-full flex flex-col">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Fees & Fines</h2>
                <p className="text-slate-500 mt-1">Manage payments and outstanding dues</p>
            </div>
            <AdminCard>
                <AdminTable headers={["Student", "Amount", "Reason", "Status"]}>
                    {FEES.map((f, i) => (
                        <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                            <td className="font-medium text-slate-900">{f.stu}</td>
                            <td className="font-bold text-slate-900">{f.amt}</td>
                            <td className="text-slate-600">{f.reason}</td>
                            <td><StatusBadge s={f.status} /></td>
                        </tr>
                    ))}
                </AdminTable>
            </AdminCard>
        </div>
    );
}
