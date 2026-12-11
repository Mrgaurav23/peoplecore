"use client";

import { useEffect, useState } from "react";
import {
  CalendarDays,
  Plus,
  Search,
  Clock,
  CheckCircle2,
  XCircle,
  FileText,
  UserRound,
  Calendar,
  X,
  Loader2,
} from "lucide-react";

type Leave = {
  id: string;
  employeeId: string;
  employeeName: string;
  leaveType: "Casual" | "Sick" | "Annual";
  startDate: string;
  endDate: string;
  reason: string;
  status: "Pending" | "Approved" | "Rejected";
  appliedOn: string;
};

type Employee = {
  id: string;
  name: string;
};

export default function LeavesPage() {
  const [leaves, setLeaves] = useState<Leave[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [showModal, setShowModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);

  const [form, setForm] = useState({
    employeeId: "",
    leaveType: "Casual",
    startDate: "",
    endDate: "",
    reason: "",
  });

  const fetchData = async () => {
    try {
      setLoading(true);
      setError("");

      const [leaveResponse, employeeResponse] = await Promise.all([
        fetch("/api/leaves"),
        fetch("/api/employees"),
      ]);

      if (!leaveResponse.ok || !employeeResponse.ok) {
        throw new Error("Unable to load data.");
      }

      const leaveData = await leaveResponse.json();
      const employeeData = await employeeResponse.json();

      setLeaves(leaveData.leaves || []);
      setEmployees(employeeData.employees || []);
    } catch {
      setError("Failed to load leave data. Please refresh the page.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const stats = {
    total: leaves.length,
    pending: leaves.filter((l) => l.status === "Pending").length,
    approved: leaves.filter((l) => l.status === "Approved").length,
    rejected: leaves.filter((l) => l.status === "Rejected").length,
  };

  const filteredLeaves = leaves.filter((leave) => {
    const searchMatch =
      leave.employeeName.toLowerCase().includes(search.toLowerCase()) ||
      leave.id.toLowerCase().includes(search.toLowerCase()) ||
      leave.leaveType.toLowerCase().includes(search.toLowerCase());

    const statusMatch =
      statusFilter === "All" || leave.status === statusFilter;

    return searchMatch && statusMatch;
  });

  const selectedEmployee = employees.find(
    (employee) => employee.id === form.employeeId
  );

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setMessage("");

    if (!selectedEmployee) {
      setMessage("Please select an employee.");
      return;
    }

    try {
      setSubmitting(true);

      const response = await fetch("/api/leaves", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          employeeName: selectedEmployee.name,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to submit leave request.");
      }

      setLeaves((prev) => [data.leave, ...prev]);
      setMessage("Leave request submitted successfully!");

      setForm({
        employeeId: "",
        leaveType: "Casual",
        startDate: "",
        endDate: "",
        reason: "",
      });

      setShowModal(false);
    } catch (err) {
      setMessage(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const formatDate = (date: string) =>
    new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });

  const statusStyle: Record<string, string> = {
    Pending: "bg-amber-100 text-amber-700",
    Approved: "bg-emerald-100 text-emerald-700",
    Rejected: "bg-rose-100 text-rose-700",
  };

  const typeStyle: Record<string, string> = {
    Casual: "bg-violet-100 text-violet-700",
    Sick: "bg-rose-100 text-rose-700",
    Annual: "bg-sky-100 text-sky-700",
  };

  return (
    <div className="min-h-screen bg-slate-50 p-4 md:p-8">
      <div className="mx-auto max-w-7xl space-y-7">

        {/* Header */}
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <div className="mb-2 flex items-center gap-2 text-sm font-medium text-violet-600">
              <CalendarDays size={17} />
              PeopleCore / Leave Management
            </div>
            <h1 className="text-3xl font-bold text-slate-800">
              Leave Management
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Manage employee leave requests and track their status.
            </p>
          </div>

          <button
            onClick={() => {
              setMessage("");
              setShowModal(true);
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-3 font-semibold text-white shadow-lg shadow-violet-200 transition hover:scale-[1.02]"
          >
            <Plus size={19} />
            New Leave Request
          </button>
        </div>

        {message && (
          <div className="rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 text-sm font-medium text-violet-700">
            {message}
          </div>
        )}

        {/* Statistics */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Total Requests</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-800">{stats.total}</h2>
              </div>
              <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                <FileText size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-amber-100 bg-gradient-to-br from-amber-50 to-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Pending</p>
                <h2 className="mt-2 text-3xl font-bold text-amber-600">{stats.pending}</h2>
              </div>
              <div className="rounded-xl bg-amber-100 p-3 text-amber-600">
                <Clock size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Approved</p>
                <h2 className="mt-2 text-3xl font-bold text-emerald-600">{stats.approved}</h2>
              </div>
              <div className="rounded-xl bg-emerald-100 p-3 text-emerald-600">
                <CheckCircle2 size={24} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-rose-100 bg-gradient-to-br from-rose-50 to-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-slate-500">Rejected</p>
                <h2 className="mt-2 text-3xl font-bold text-rose-600">{stats.rejected}</h2>
              </div>
              <div className="rounded-xl bg-rose-100 p-3 text-rose-600">
                <XCircle size={24} />
              </div>
            </div>
          </div>
        </div>

        {/* Leave Table */}
        <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 md:flex-row md:items-center">
            <div>
              <h2 className="text-lg font-bold text-slate-800">Leave Requests</h2>
              <p className="mt-1 text-sm text-slate-500">
                View and track employee leave applications.
              </p>
            </div>

            <div className="flex flex-col gap-3 sm:flex-row">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search employee..."
                  className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2.5 pl-10 pr-4 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100 sm:w-56"
                />
              </div>

              <select
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
                className="rounded-xl border border-slate-200 bg-indigo-50 px-4 py-2.5 text-sm font-medium text-slate-700 outline-none focus:ring-2 focus:ring-indigo-100"
              >
                <option value="All">All Status</option>
                <option value="Pending">Pending</option>
                <option value="Approved">Approved</option>
                <option value="Rejected">Rejected</option>
              </select>
            </div>
          </div>

          {loading ? (
            <div className="flex items-center justify-center gap-3 p-12 text-slate-500">
              <Loader2 className="animate-spin" size={22} />
              Loading leave requests...
            </div>
          ) : error ? (
            <div className="p-10 text-center text-rose-600">{error}</div>
          ) : filteredLeaves.length === 0 ? (
            <div className="p-12 text-center">
              <CalendarDays className="mx-auto mb-3 text-slate-300" size={40} />
              <p className="font-semibold text-slate-600">No leave requests found</p>
              <p className="mt-1 text-sm text-slate-400">Try changing your search or filter.</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full min-w-[850px] text-left">
                <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
                  <tr>
                    <th className="px-5 py-4">Employee</th>
                    <th className="px-5 py-4">Leave Type</th>
                    <th className="px-5 py-4">Duration</th>
                    <th className="px-5 py-4">Applied On</th>
                    <th className="px-5 py-4">Reason</th>
                    <th className="px-5 py-4">Status</th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-slate-100">
                  {filteredLeaves.map((leave) => (
                    <tr key={leave.id} className="transition hover:bg-violet-50/40">
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-violet-100 to-indigo-100 font-bold text-violet-700">
                            {leave.employeeName.charAt(0)}
                          </div>
                          <div>
                            <p className="font-semibold text-slate-800">{leave.employeeName}</p>
                            <p className="text-xs text-slate-400">{leave.id}</p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className={`rounded-lg px-3 py-1.5 text-xs font-semibold ${typeStyle[leave.leaveType]}`}>
                          {leave.leaveType}
                        </span>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-600">
                        <div>{formatDate(leave.startDate)}</div>
                        <div className="mt-1 text-xs text-slate-400">to {formatDate(leave.endDate)}</div>
                      </td>

                      <td className="px-5 py-4 text-sm text-slate-500">
                        {formatDate(leave.appliedOn)}
                      </td>

                      <td className="max-w-[180px] truncate px-5 py-4 text-sm text-slate-600">
                        {leave.reason}
                      </td>

                      <td className="px-5 py-4">
                        <span className={`rounded-full px-3 py-1.5 text-xs font-semibold ${statusStyle[leave.status]}`}>
                          {leave.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}

          <div className="border-t border-slate-100 px-5 py-4 text-xs text-slate-400">
            Showing {filteredLeaves.length} of {leaves.length} requests
          </div>
        </div>
      </div>

      {/* New Leave Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-900/50 p-4 backdrop-blur-sm">
          <div className="my-auto w-full max-w-xl overflow-hidden rounded-2xl bg-white shadow-2xl">

            <div className="flex items-center justify-between bg-gradient-to-r from-violet-600 via-indigo-600 to-blue-600 p-6 text-white">
              <div>
                <h2 className="text-xl font-bold">New Leave Request</h2>
                <p className="mt-1 text-sm text-violet-100">Submit an employee leave application</p>
              </div>
              <button
                onClick={() => setShowModal(false)}
                className="rounded-full bg-white/20 p-2 transition hover:bg-white/30"
              >
                <X size={20} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-5 p-6">

              <div>
                <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                  <UserRound size={16} className="text-violet-500" />
                  Select Employee
                </label>
                <select
                  required
                  value={form.employeeId}
                  onChange={(e) => setForm({ ...form, employeeId: e.target.value })}
                  className="w-full rounded-xl border border-violet-100 bg-violet-50/70 px-4 py-3 text-sm outline-none focus:border-violet-400 focus:ring-2 focus:ring-violet-100"
                >
                  <option value="">Choose an employee</option>
                  {employees.map((employee) => (
                    <option key={employee.id} value={employee.id}>
                      {employee.name} ({employee.id})
                    </option>
                  ))}
                </select>
                {employees.length === 0 && (
                  <p className="mt-1 text-xs text-rose-500">No employees available. Add an employee first.</p>
                )}
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Leave Type
                </label>
                <select
                  value={form.leaveType}
                  onChange={(e) => setForm({ ...form, leaveType: e.target.value as Leave["leaveType"] })}
                  className="w-full rounded-xl border border-sky-100 bg-sky-50/70 px-4 py-3 text-sm outline-none focus:border-sky-400 focus:ring-2 focus:ring-sky-100"
                >
                  <option value="Casual">Casual Leave</option>
                  <option value="Sick">Sick Leave</option>
                  <option value="Annual">Annual Leave</option>
                </select>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Calendar size={16} className="text-emerald-500" />
                    Start Date
                  </label>
                  <input
                    type="date"
                    required
                    value={form.startDate}
                    onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                    className="w-full rounded-xl border border-emerald-100 bg-emerald-50/70 px-3 py-3 text-sm outline-none focus:border-emerald-400 focus:ring-2 focus:ring-emerald-100"
                  />
                </div>

                <div>
                  <label className="mb-2 flex items-center gap-2 text-sm font-semibold text-slate-700">
                    <Calendar size={16} className="text-orange-500" />
                    End Date
                  </label>
                  <input
                    type="date"
                    required
                    min={form.startDate || undefined}
                    value={form.endDate}
                    onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                    className="w-full rounded-xl border border-orange-100 bg-orange-50/70 px-3 py-3 text-sm outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Reason for Leave
                </label>
                <textarea
                  required
                  rows={3}
                  value={form.reason}
                  onChange={(e) => setForm({ ...form, reason: e.target.value })}
                  placeholder="Enter reason for leave..."
                  className="w-full resize-none rounded-xl border border-pink-100 bg-pink-50/60 px-4 py-3 text-sm outline-none focus:border-pink-400 focus:ring-2 focus:ring-pink-100"
                />
              </div>

              <div className="flex flex-col-reverse gap-3 pt-2 sm:flex-row sm:justify-end">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="rounded-xl border border-slate-200 px-5 py-3 text-sm font-semibold text-slate-600 transition hover:bg-slate-50"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  disabled={submitting || employees.length === 0}
                  className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-6 py-3 text-sm font-semibold text-white shadow-md shadow-violet-200 transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {submitting ? (
                    <>
                      <Loader2 size={17} className="animate-spin" />
                      Submitting...
                    </>
                  ) : (
                    <>
                      <Plus size={17} />
                      Submit Request
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
