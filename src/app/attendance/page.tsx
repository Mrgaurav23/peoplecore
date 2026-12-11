"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  CalendarDays,
  Clock3,
  Users,
  CheckCircle2,
  XCircle,
  Search,
  Plus,
  X,
  Loader2,
  CalendarCheck,
} from "lucide-react";

type Attendance = {
  id: number;
  employeeId: number;
  employeeName: string;
  date: string;
  checkIn: string;
  checkOut: string;
  status: "Present" | "Late" | "Absent";
};

type Employee = {
  id: number;
  name: string;
};

const today = new Date().toISOString().split("T")[0];

export default function AttendancePage() {
  const [records, setRecords] = useState<Attendance[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [dateFilter, setDateFilter] = useState("2026-12-11");
  const [message, setMessage] = useState("");

  const [form, setForm] = useState({
    employeeId: "",
    date: today,
    checkIn: "09:00",
    checkOut: "",
  });

  async function fetchData() {
    try {
      setLoading(true);

      const [attendanceResponse, employeeResponse] = await Promise.all([
        fetch(`/api/attendance?date=${dateFilter}`),
        fetch("/api/employees"),
      ]);

      const attendanceData = await attendanceResponse.json();
      const employeeData = await employeeResponse.json();

      if (!attendanceResponse.ok || !employeeResponse.ok) {
        throw new Error("Unable to load attendance data.");
      }

      setRecords(attendanceData.attendance || []);
      setEmployees(employeeData.employees || []);
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchData();
  }, [dateFilter]);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const employee = employees.find(
        (item) => item.id === Number(form.employeeId)
      );

      if (!employee) {
        throw new Error("Please select an employee.");
      }

      const response = await fetch("/api/attendance", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          employeeId: Number(form.employeeId),
          employeeName: employee.name,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to mark attendance.");
      }

      setMessage("Attendance marked successfully!");
      setShowModal(false);
      setForm({
        employeeId: "",
        date: today,
        checkIn: "09:00",
        checkOut: "",
      });

      if (form.date === dateFilter) {
        setRecords((previous) => [...previous, data.record]);
      } else {
        setDateFilter(form.date);
      }
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  }

  const presentCount = records.filter(
    (record) => record.status === "Present"
  ).length;

  const lateCount = records.filter(
    (record) => record.status === "Late"
  ).length;

  const absentCount = records.filter(
    (record) => record.status === "Absent"
  ).length;

  const filteredRecords = records.filter((record) =>
    record.employeeName.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main className="min-h-screen bg-slate-50 p-5 md:p-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Header */}
        <header className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <Link
              href="/"
              className="mb-4 inline-flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600"
            >
              <ArrowLeft size={16} />
              Back to Dashboard
            </Link>

            <h1 className="text-2xl font-bold text-slate-900">
              Attendance Management
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Monitor employee attendance and daily working hours.
            </p>
          </div>

          <button
            onClick={() => {
              setMessage("");
              setShowModal(true);
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700"
          >
            <Plus size={18} />
            Mark Attendance
          </button>
        </header>

        {message && (
          <div className="flex items-center justify-between rounded-xl border border-indigo-200 bg-indigo-50 px-4 py-3 text-sm text-indigo-700">
            {message}
            <button onClick={() => setMessage("")}>
              <X size={17} />
            </button>
          </div>
        )}

        {/* Date Selector */}
        <div className="flex flex-col justify-between gap-3 rounded-2xl border border-blue-100 bg-gradient-to-r from-blue-50 to-indigo-50 p-5 sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <div className="rounded-xl bg-white p-3 text-indigo-600 shadow-sm">
              <CalendarDays size={23} />
            </div>
            <div>
              <h2 className="font-bold text-slate-900">
                Daily Attendance Report
              </h2>
              <p className="text-xs text-slate-500">
                Select a date to view attendance records.
              </p>
            </div>
          </div>

          <input
            type="date"
            value={dateFilter}
            onChange={(event) => setDateFilter(event.target.value)}
            className="rounded-xl border border-blue-200 bg-white px-4 py-3 text-sm font-medium outline-none focus:border-indigo-500"
          />
        </div>

        {/* Statistics */}
        <section className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700">
                  Total Records
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {records.length}
                </h2>
              </div>
              <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                <Users size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-green-100 bg-gradient-to-br from-green-50 to-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-green-700">Present</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {presentCount}
                </h2>
              </div>
              <div className="rounded-xl bg-green-100 p-3 text-green-600">
                <CheckCircle2 size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50 to-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-amber-700">Late</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {lateCount}
                </h2>
              </div>
              <div className="rounded-xl bg-amber-100 p-3 text-amber-600">
                <Clock3 size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-red-100 bg-gradient-to-br from-red-50 to-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-red-700">Absent</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {absentCount}
                </h2>
              </div>
              <div className="rounded-xl bg-red-100 p-3 text-red-600">
                <XCircle size={24} />
              </div>
            </div>
          </div>
        </section>

        {/* Attendance Table */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-slate-900">Attendance Records</h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredRecords.length} records found
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
              <Search size={17} className="text-slate-400" />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search employee..."
                className="w-full bg-transparent text-sm outline-none sm:w-52"
              />
            </div>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[700px] text-left">
              <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                <tr>
                  <th className="px-5 py-4">Employee</th>
                  <th className="px-5 py-4">Date</th>
                  <th className="px-5 py-4">Check In</th>
                  <th className="px-5 py-4">Check Out</th>
                  <th className="px-5 py-4">Status</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {loading ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-500">
                      <Loader2 className="mx-auto mb-2 animate-spin" />
                      Loading attendance...
                    </td>
                  </tr>
                ) : filteredRecords.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="py-12 text-center text-slate-500">
                      No attendance records found.
                    </td>
                  </tr>
                ) : (
                  filteredRecords.map((record) => (
                    <tr key={record.id} className="hover:bg-slate-50">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-100 text-sm font-bold text-indigo-700">
                            {record.employeeName
                              .split(" ")
                              .map((part) => part[0])
                              .join("")
                              .slice(0, 2)}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-slate-800">
                              {record.employeeName}
                            </p>
                            <p className="text-xs text-slate-400">
                              EMP-{String(record.employeeId).padStart(3, "0")}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        {record.date}
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-slate-700">
                        {record.checkIn || "--"}
                      </td>

                      <td className="px-5 py-4 text-sm font-medium text-slate-700">
                        {record.checkOut || "--"}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${
                            record.status === "Present"
                              ? "bg-green-50 text-green-700"
                              : record.status === "Late"
                                ? "bg-amber-50 text-amber-700"
                                : "bg-red-50 text-red-700"
                          }`}
                        >
                          {record.status}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        <div className="rounded-2xl border border-purple-100 bg-purple-50 p-5">
          <div className="flex items-start gap-3">
            <div className="rounded-xl bg-white p-3 text-purple-600">
              <CalendarCheck size={22} />
            </div>
            <div>
              <h3 className="font-bold text-purple-900">
                Attendance Policy
              </h3>
              <p className="mt-1 text-sm leading-6 text-purple-700">
                The current demo uses 9:30 AM as the late check-in cutoff.
                Company-specific shifts and attendance rules can be added later.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Mark Attendance Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="my-8 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">

            <div className="bg-gradient-to-r from-indigo-600 to-blue-600 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="mb-2 inline-flex rounded-lg bg-white/20 p-2">
                    <CalendarCheck size={22} />
                  </div>
                  <h2 className="text-xl font-bold">Mark Attendance</h2>
                  <p className="mt-1 text-sm text-blue-100">
                    Record employee check-in and check-out.
                  </p>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="rounded-lg bg-white/15 p-2 hover:bg-white/25"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">
              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Select Employee *
                </label>
                <select
                  required
                  value={form.employeeId}
                  onChange={(event) =>
                    setForm({ ...form, employeeId: event.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-blue-50/40 px-4 py-3 text-sm outline-none focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                >
                  <option value="">Choose an employee</option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Attendance Date *
                </label>
                <input
                  required
                  type="date"
                  value={form.date}
                  onChange={(event) =>
                    setForm({ ...form, date: event.target.value })
                  }
                  className="w-full rounded-xl border border-slate-200 bg-purple-50/40 px-4 py-3 text-sm outline-none focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Check In *
                  </label>
                  <input
                    required
                    type="time"
                    value={form.checkIn}
                    onChange={(event) =>
                      setForm({ ...form, checkIn: event.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-green-50/40 px-4 py-3 text-sm outline-none focus:border-green-500 focus:bg-white focus:ring-4 focus:ring-green-100"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-semibold text-slate-700">
                    Check Out
                  </label>
                  <input
                    type="time"
                    value={form.checkOut}
                    onChange={(event) =>
                      setForm({ ...form, checkOut: event.target.value })
                    }
                    className="w-full rounded-xl border border-slate-200 bg-amber-50/40 px-4 py-3 text-sm outline-none focus:border-amber-500 focus:bg-white focus:ring-4 focus:ring-amber-100"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 border-t border-slate-100 pt-5">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={saving}
                  className="flex items-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 hover:bg-indigo-700 disabled:opacity-60"
                >
                  {saving && <Loader2 size={16} className="animate-spin" />}
                  {saving ? "Saving..." : "Save Attendance"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
