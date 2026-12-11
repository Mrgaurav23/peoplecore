"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Users,
  Building2,
  CalendarCheck,
  CalendarDays,
  Wallet,
  ClipboardList,
  FileText,
  Search,
  Bell,
  Plus,
  ArrowUpRight,
  ArrowDownRight,
  Clock3,
  CheckCircle2,
  MoreHorizontal,
  Menu,
  X,
  Settings,
  ChevronRight,
} from "lucide-react";

const navigation = [
  {
    heading: "MAIN MENU",
    items: [
      { name: "Dashboard", href: "/", icon: LayoutDashboard },
      { name: "Employees", href: "/employees", icon: Users },
      { name: "Departments", href: "/departments", icon: Building2 },
      { name: "Attendance", href: "/attendance", icon: CalendarCheck },
      { name: "Leave Management", href: "/leaves", icon: CalendarDays },
    ],
  },
  {
    heading: "MANAGEMENT",
    items: [
      { name: "Payroll", href: null, icon: Wallet },
      { name: "Performance", href: null, icon: ClipboardList },
      { name: "Documents", href: null, icon: FileText },
    ],
  },
];

const stats = [
  {
    title: "Total Employees",
    value: "248",
    change: "+12%",
    positive: true,
    icon: Users,
    color: "bg-blue-100 text-blue-600",
  },
  {
    title: "Present Today",
    value: "218",
    change: "+5.4%",
    positive: true,
    icon: CalendarCheck,
    color: "bg-green-100 text-green-600",
  },
  {
    title: "On Leave",
    value: "18",
    change: "-2.1%",
    positive: true,
    icon: CalendarDays,
    color: "bg-orange-100 text-orange-600",
  },
  {
    title: "Departments",
    value: "08",
    change: "+1",
    positive: true,
    icon: Building2,
    color: "bg-purple-100 text-purple-600",
  },
];

const employees = [
  {
    name: "Aarav Sharma",
    role: "UI/UX Designer",
    department: "Design",
    status: "Active",
    initials: "AS",
    color: "bg-blue-100 text-blue-700",
  },
  {
    name: "Priya Verma",
    role: "HR Executive",
    department: "Human Resources",
    status: "Active",
    initials: "PV",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Rahul Mehta",
    role: "Software Engineer",
    department: "Engineering",
    status: "On Leave",
    initials: "RM",
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "Sneha Patel",
    role: "Marketing Manager",
    department: "Marketing",
    status: "Active",
    initials: "SP",
    color: "bg-purple-100 text-purple-700",
  },
  {
    name: "Aditya Singh",
    role: "Accountant",
    department: "Finance",
    status: "Active",
    initials: "AS",
    color: "bg-green-100 text-green-700",
  },
];

const leaveRequests = [
  {
    name: "Rahul Mehta",
    type: "Sick Leave",
    dates: "Dec 12 - Dec 14",
    days: "3 Days",
    initials: "RM",
    color: "bg-orange-100 text-orange-700",
  },
  {
    name: "Neha Gupta",
    type: "Casual Leave",
    dates: "Dec 13 - Dec 13",
    days: "1 Day",
    initials: "NG",
    color: "bg-pink-100 text-pink-700",
  },
  {
    name: "Karan Joshi",
    type: "Annual Leave",
    dates: "Dec 15 - Dec 19",
    days: "5 Days",
    initials: "KJ",
    color: "bg-blue-100 text-blue-700",
  },
];

export default function Home() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const renderNavigation = (mobile = false) => (
    <nav className="space-y-8">
      {navigation.map((group) => (
        <div key={group.heading}>
          <p className="mb-3 px-3 text-[11px] font-bold tracking-widest text-slate-400">
            {group.heading}
          </p>

          <div className="space-y-1">
            {group.items.map((item) => {
              const Icon = item.icon;
              const isActive = item.href === pathname;

              if (!item.href) {
                return (
                  <div
                    key={item.name}
                    className="flex cursor-not-allowed items-center justify-between rounded-xl px-3 py-3 text-sm font-medium text-slate-400"
                    title="Coming soon"
                  >
                    <span className="flex items-center gap-3">
                      <Icon size={19} />
                      {item.name}
                    </span>
                    <span className="rounded-md bg-slate-100 px-2 py-1 text-[9px] font-bold uppercase">
                      Soon
                    </span>
                  </div>
                );
              }

              return (
                <Link
                  key={item.name}
                  href={item.href}
                  onClick={() => {
                    if (mobile) setMobileMenuOpen(false);
                  }}
                  className={`flex w-full items-center justify-between rounded-xl px-3 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-indigo-50 text-indigo-700"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900"
                  }`}
                >
                  <span className="flex items-center gap-3">
                    <Icon size={19} />
                    {item.name}
                  </span>
                  {isActive && <ChevronRight size={16} />}
                </Link>
              );
            })}
          </div>
        </div>
      ))}
    </nav>
  );

  return (
    <main className="min-h-screen bg-slate-50 text-slate-800">
      <div className="flex min-h-screen">

        {/* Desktop Sidebar */}
        <aside className="hidden w-64 shrink-0 border-r border-slate-200 bg-white lg:flex lg:flex-col">
          <div className="flex h-20 items-center gap-3 border-b border-slate-100 px-6">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
              <Users size={23} />
            </div>
            <div>
              <h1 className="text-xl font-bold tracking-tight text-slate-900">
                PeopleCore
              </h1>
              <p className="text-xs text-slate-500">
                HR Management System
              </p>
            </div>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-7">
            {renderNavigation()}
          </div>

          <div className="border-t border-slate-100 p-4">
            <div className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-slate-400">
              <Settings size={19} />
              Settings
              <span className="ml-auto text-[9px] font-bold">SOON</span>
            </div>

            <div className="mt-4 flex items-center gap-3 rounded-xl bg-slate-50 p-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 font-semibold text-white">
                HR
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-slate-800">
                  HR Administrator
                </p>
                <p className="text-xs text-slate-500">Admin Account</p>
              </div>
              <MoreHorizontal size={18} className="text-slate-400" />
            </div>
          </div>
        </aside>

        {/* Main Content */}
        <section className="min-w-0 flex-1">

          {/* Header */}
          <header className="sticky top-0 z-20 flex h-20 items-center justify-between border-b border-slate-200 bg-white/95 px-5 backdrop-blur md:px-8">
            <div className="flex items-center gap-3">
              <button
                onClick={() => setMobileMenuOpen(true)}
                className="rounded-lg p-2 text-slate-600 hover:bg-slate-100 lg:hidden"
                aria-label="Open navigation menu"
              >
                <Menu size={22} />
              </button>

              <div>
                <h2 className="text-xl font-bold text-slate-900">
                  Dashboard
                </h2>
                <p className="hidden text-xs text-slate-500 sm:block">
                  Welcome back! Here&apos;s your workforce overview.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="hidden items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 md:flex">
                <Search size={17} className="text-slate-400" />
                <input
                  placeholder="Search anything..."
                  className="w-36 bg-transparent text-sm outline-none placeholder:text-slate-400"
                />
              </div>

              <button
                className="relative rounded-xl border border-slate-200 p-2.5 text-slate-600 hover:bg-slate-50"
                aria-label="Notifications"
              >
                <Bell size={19} />
                <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500 ring-2 ring-white" />
              </button>

              <div className="hidden h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700 sm:flex">
                HR
              </div>
            </div>
          </header>

          {/* Dashboard Content */}
          <div className="space-y-7 p-5 md:p-8">

            {/* Welcome */}
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div>
                <h3 className="text-2xl font-bold text-slate-900">
                  Good morning, Admin!
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                  Here&apos;s what&apos;s happening with your organization today.
                </p>
              </div>

              <Link
                href="/employees"
                className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700"
              >
                <Plus size={18} />
                Add Employee
              </Link>
            </div>

            {/* Statistics */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
              {stats.map((stat) => {
                const Icon = stat.icon;

                return (
                  <div
                    key={stat.title}
                    className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
                  >
                    <div className="flex items-center justify-between">
                      <div className={`rounded-xl p-3 ${stat.color}`}>
                        <Icon size={22} />
                      </div>

                      <span
                        className={`flex items-center gap-1 text-xs font-semibold ${
                          stat.positive ? "text-green-600" : "text-red-600"
                        }`}
                      >
                        {stat.positive ? (
                          <ArrowUpRight size={15} />
                        ) : (
                          <ArrowDownRight size={15} />
                        )}
                        {stat.change}
                      </span>
                    </div>

                    <p className="mt-5 text-sm font-medium text-slate-500">
                      {stat.title}
                    </p>
                    <h4 className="mt-1 text-3xl font-bold text-slate-900">
                      {stat.value}
                    </h4>
                  </div>
                );
              })}
            </div>

            {/* Attendance and Quick Summary */}
            <div className="grid gap-5 xl:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 xl:col-span-2">
                <div className="flex items-center justify-between">
                  <div>
                    <h4 className="font-bold text-slate-900">
                      Attendance Overview
                    </h4>
                    <p className="mt-1 text-xs text-slate-500">
                      Today&apos;s employee attendance summary
                    </p>
                  </div>

                  <Link
                    href="/attendance"
                    className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-indigo-600 hover:bg-indigo-50"
                  >
                    View Attendance
                  </Link>
                </div>

                <div className="mt-7 grid gap-6 sm:grid-cols-2 sm:items-center">
                  <div className="flex items-center justify-center">
                    <div
                      className="relative flex h-48 w-48 items-center justify-center rounded-full"
                      style={{
                        background:
                          "conic-gradient(#4f46e5 0% 87.9%, #f59e0b 87.9% 95.2%, #e2e8f0 95.2% 100%)",
                      }}
                    >
                      <div className="flex h-36 w-36 flex-col items-center justify-center rounded-full bg-white">
                        <span className="text-3xl font-bold text-slate-900">
                          87.9%
                        </span>
                        <span className="mt-1 text-xs text-slate-500">
                          Present Rate
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-5">
                    {[
                      { label: "Present", value: "218", color: "bg-indigo-600" },
                      { label: "On Leave", value: "18", color: "bg-amber-500" },
                      { label: "Absent", value: "12", color: "bg-slate-300" },
                    ].map((item) => (
                      <div
                        key={item.label}
                        className="flex items-center justify-between"
                      >
                        <div className="flex items-center gap-3">
                          <span className={`h-3 w-3 rounded-full ${item.color}`} />
                          <span className="text-sm text-slate-600">
                            {item.label}
                          </span>
                        </div>
                        <span className="text-sm font-bold text-slate-900">
                          {item.value}
                        </span>
                      </div>
                    ))}

                    <div className="border-t border-slate-100 pt-4">
                      <p className="text-xs text-slate-500">Total Workforce</p>
                      <p className="mt-1 text-xl font-bold text-slate-900">
                        248 Employees
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h4 className="font-bold text-slate-900">Quick Summary</h4>
                <p className="mt-1 text-xs text-slate-500">
                  Important updates
                </p>

                <div className="mt-6 space-y-5">
                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-blue-50 p-2 text-blue-600">
                      <Users size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        12 New Employees
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Joined this month
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-amber-50 p-2 text-amber-600">
                      <Clock3 size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        08 Pending Requests
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Require HR approval
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-green-50 p-2 text-green-600">
                      <Wallet size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        Payroll Overview
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Next payroll: Dec 31
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="rounded-lg bg-purple-50 p-2 text-purple-600">
                      <ClipboardList size={18} />
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-slate-800">
                        05 Reviews Due
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        Performance reviews
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Employee Table */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="flex flex-col justify-between gap-3 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
                <div>
                  <h4 className="font-bold text-slate-900">
                    Recent Employees
                  </h4>
                  <p className="mt-1 text-xs text-slate-500">
                    Overview of your organization&apos;s workforce
                  </p>
                </div>

                <Link
                  href="/employees"
                  className="text-sm font-semibold text-indigo-600 hover:text-indigo-800"
                >
                  View All Employees →
                </Link>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[650px] text-left">
                  <thead className="bg-slate-50 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    <tr>
                      <th className="px-5 py-4">Employee</th>
                      <th className="px-5 py-4">Department</th>
                      <th className="px-5 py-4">Designation</th>
                      <th className="px-5 py-4">Status</th>
                      <th className="px-5 py-4">Action</th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-slate-100">
                    {employees.map((employee) => (
                      <tr
                        key={employee.name}
                        className="hover:bg-slate-50/70"
                      >
                        <td className="px-5 py-4">
                          <div className="flex items-center gap-3">
                            <div
                              className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${employee.color}`}
                            >
                              {employee.initials}
                            </div>
                            <span className="whitespace-nowrap text-sm font-semibold text-slate-800">
                              {employee.name}
                            </span>
                          </div>
                        </td>

                        <td className="px-5 py-4 text-sm text-slate-600">
                          {employee.department}
                        </td>
                        <td className="px-5 py-4 text-sm text-slate-600">
                          {employee.role}
                        </td>

                        <td className="px-5 py-4">
                          <span
                            className={`rounded-full px-3 py-1 text-xs font-semibold ${
                              employee.status === "Active"
                                ? "bg-green-50 text-green-700"
                                : "bg-amber-50 text-amber-700"
                            }`}
                          >
                            {employee.status}
                          </span>
                        </td>

                        <td className="px-5 py-4">
                          <Link
                            href="/employees"
                            className="text-xs font-semibold text-indigo-600 hover:underline"
                          >
                            View
                          </Link>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Leave Requests */}
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <div className="flex items-center justify-between border-b border-slate-100 p-5">
                <div>
                  <h4 className="font-bold text-slate-900">
                    Pending Leave Requests
                  </h4>
                  <p className="mt-1 text-xs text-slate-500">
                    Sample requests overview
                  </p>
                </div>

                <Link
                  href="/leaves"
                  className="rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 hover:bg-amber-100"
                >
                  View All
                </Link>
              </div>

              <div className="divide-y divide-slate-100">
                {leaveRequests.map((request) => (
                  <div
                    key={request.name}
                    className="flex flex-col justify-between gap-4 p-5 sm:flex-row sm:items-center"
                  >
                    <div className="flex items-center gap-3">
                      <div
                        className={`flex h-10 w-10 items-center justify-center rounded-full text-xs font-bold ${request.color}`}
                      >
                        {request.initials}
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-slate-800">
                          {request.name}
                        </p>
                        <p className="mt-1 text-xs text-slate-500">
                          {request.type} · {request.dates}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between gap-4 sm:justify-end">
                      <span className="text-xs font-medium text-slate-500">
                        {request.days}
                      </span>
                      <Link
                        href="/leaves"
                        className="rounded-lg px-3 py-2 text-xs font-semibold text-indigo-600 hover:bg-indigo-50"
                      >
                        Manage Requests
                      </Link>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <footer className="pb-3 text-center text-xs text-slate-400">
              PeopleCore HRMS · Workforce Management Dashboard
            </footer>
          </div>
        </section>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            className="absolute inset-0 bg-slate-900/50"
            onClick={() => setMobileMenuOpen(false)}
            aria-label="Close navigation"
          />

          <aside className="absolute left-0 top-0 flex h-full w-[290px] flex-col bg-white shadow-2xl">
            <div className="flex h-20 items-center justify-between border-b border-slate-100 px-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-600 text-white">
                  <Users size={23} />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    PeopleCore
                  </h2>
                  <p className="text-xs text-slate-500">
                    HR Management System
                  </p>
                </div>
              </div>

              <button
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
                aria-label="Close menu"
              >
                <X size={21} />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-4 py-7">
              {renderNavigation(true)}
            </div>

            <div className="border-t border-slate-100 p-4">
              <div className="flex items-center gap-3 rounded-xl bg-slate-50 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-600 font-semibold text-white">
                  HR
                </div>
                <div>
                  <p className="text-sm font-semibold text-slate-800">
                    HR Administrator
                  </p>
                  <p className="text-xs text-slate-500">Admin Account</p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      )}
    </main>
  );
}
