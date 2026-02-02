import React from "react";
import { AdminCard } from "./AdminComponents";

export function SettingsSection() {
    return (
        <div className="h-full flex flex-col">
            <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">System Settings</h2>
                <p className="text-slate-500 mt-1">Configure library parameters</p>
            </div>
            <AdminCard>
                <div className="p-8 max-w-2xl">
                    <div className="space-y-6">
                        <div className="grid gap-2">
                            <label className="text-sm font-medium text-slate-700">Library Name</label>
                            <input className="w-full border border-slate-200 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" defaultValue="SmartLibrary AI" />
                        </div>

                        <div className="grid grid-cols-2 gap-6">
                            <div className="grid gap-2">
                                <label className="text-sm font-medium text-slate-700">Fine per day (₹)</label>
                                <input className="w-full border border-slate-200 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" defaultValue="5" />
                            </div>
                            <div className="grid gap-2">
                                <label className="text-sm font-medium text-slate-700">Max books per student</label>
                                <input className="w-full border border-slate-200 p-2.5 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none transition-all" defaultValue="3" />
                            </div>
                        </div>

                        <div className="pt-4">
                            <button className="bg-blue-600 text-white px-6 py-2.5 rounded-lg font-medium hover:bg-blue-700 transition-colors shadow-sm shadow-blue-200">
                                Save Changes
                            </button>
                        </div>
                    </div>
                </div>
            </AdminCard>
        </div>
    );
}
