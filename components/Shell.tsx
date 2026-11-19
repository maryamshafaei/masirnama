"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import type { ReactNode } from "react";

const nav = [
  { href: "/", label: "Dashboard" },
  { href: "/students", label: "Students" },
  { href: "/academic-records", label: "Academic Records" },
  { href: "/assessments", label: "Assessments" },
  { href: "/progress-reports", label: "Progress Reports" },
  { href: "/classes", label: "Classes" },
  { href: "/subjects", label: "Subjects" },
  { href: "/schools", label: "Schools" },
  { href: "/settings", label: "Settings" },
];

export default function Shell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="sticky top-0 z-20 flex items-center gap-3 border-b bg-white px-4 py-3 md:hidden">
        <button onClick={() => setOpen(!open)} className="rounded border px-3 py-1 text-sm">
          Menu
        </button>
        <span className="font-semibold">MasirNama</span>
      </header>
      <aside
        className={
          (open ? "block " : "hidden ") +
          "border-b bg-white p-4 md:fixed md:inset-y-0 md:left-0 md:block md:w-60 md:border-b-0 md:border-r"
        }
      >
        <div className="mb-4 hidden text-lg font-bold text-indigo-700 md:block">MasirNama</div>
        <nav className="flex flex-col gap-1">
          {nav.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              onClick={() => setOpen(false)}
              className={
                "rounded px-3 py-2 text-sm " +
                (pathname === n.href ? "bg-indigo-600 text-white" : "text-slate-700 hover:bg-slate-100")
              }
            >
              {n.label}
            </Link>
          ))}
        </nav>
      </aside>
      <main className="p-4 md:ml-60 md:p-8">
        <div className="mb-6 rounded border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">
          Demo data only. No real student data is stored or shown.
        </div>
        {children}
      </main>
    </div>
  );
}
