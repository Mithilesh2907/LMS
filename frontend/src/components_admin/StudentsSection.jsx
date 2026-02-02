import React from "react";
import { MoreVertical } from "lucide-react";
import { AdminCard, AdminTable, StatusBadge } from "./AdminComponents";
import { STUDENTS } from "./data";
import { RecentActivity, MiniCalendar } from "./Widgets";

export function StudentsSection() {
    return (
        <div className="h-full flex flex-col">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Students</h2>
                <p className="text-slate-500 mt-1">View and manage registered students</p>
            </div>
            <div className="flex gap-6 items-start h-full">
                <div className="flex-1 h-full">
                    <AdminCard>
                        <AdminTable headers={["Name", "Roll No", "Year", "Status", "Actions"]}>
                            {STUDENTS.map((s, i) => (
                                <tr key={i} className="border-b border-slate-100 hover:bg-slate-50/50 transition-colors">
                                    <td>
                                        <div className="flex items-center gap-3">
                                            <div className="w-8 h-8 rounded-full bg-slate-100 flex items-center justify-center text-xs font-bold text-slate-600">
                                                {s.name.charAt(0)}
                                            </div>
                                            <span className="font-medium text-slate-900">{s.name}</span>
                                        </div>
                                    </td>
                                    <td className="font-mono text-slate-500">{s.roll}</td>
                                    <td className="text-slate-600">{s.year} Year</td>
                                    <td><StatusBadge s={s.status} /></td>
                                    <td>
                                        <button className="text-slate-400 hover:text-slate-600 p-1 rounded-md hover:bg-slate-100 transition-colors">
                                            <MoreVertical size={16} />
                                        </button>
                                    </td>
                                </tr>
                            ))}
                        </AdminTable>
                    </AdminCard>
                </div>
                <div className="w-80 flex flex-col gap-6 sticky top-0">
                    <MiniCalendar />
                    <RecentActivity />
                </div>
            </div>
        </div>
    );
}
