import { BookOpen, CheckCircle, RotateCcw, Star } from "lucide-react";

export const BOOKS = [
    { id: "B-101", title: "Clean Code", author: "Robert C. Martin", cat: "CS", status: "Available" },
    { id: "B-102", title: "1984", author: "George Orwell", cat: "Fiction", status: "Issued" },
    { id: "B-103", title: "Sapiens", author: "Yuval Noah Harari", cat: "History", status: "Reserved" },
];

export const STUDENTS = [
    { name: "Aiony Haust", roll: "CS101", year: "2nd", status: "Active" },
    { name: "Jimmy Fermin", roll: "CS102", year: "3rd", status: "Inactive" },
];

export const ISSUED = [
    { stu: "Aiony Haust", book: "1984", due: "24 Jan", fine: "₹0", status: "Issued" },
    { stu: "Jimmy Fermin", book: "Clean Code", due: "12 Jan", fine: "₹50", status: "Overdue" },
];

export const FEES = [
    { stu: "Jimmy Fermin", amt: "₹50", reason: "Late Return", status: "Pending" },
    { stu: "Aiony Haust", amt: "₹0", reason: "—", status: "Paid" },
];

export const WISHLIST = [
    { stu: "Wade Warren", book: "Atomic Habits", status: "Pending" },
    { stu: "Robert Fox", book: "Deep Work", status: "Approved" },
];

export const STATS_DATA = [
    { label: "Total Books", val: "12,450", icon: BookOpen, color: "text-blue-600", bg: "bg-blue-50" },
    { label: "Available", val: "10,240", icon: CheckCircle, color: "text-emerald-600", bg: "bg-emerald-50" },
    { label: "Issued", val: "1,100", icon: RotateCcw, color: "text-amber-600", bg: "bg-amber-50" },
    { label: "Reserved", val: "890", icon: Star, color: "text-purple-600", bg: "bg-purple-50" },
];
