"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowLeft,
  Plus,
  Search,
  X,
  Building2,
  Users,
  UserRound,
  Loader2,
  BriefcaseBusiness,
} from "lucide-react";

type Department = {
  id: number;
  name: string;
  description: string;
  manager: string;
  createdAt: string;
};

export default function DepartmentsPage() {
  const [departments, setDepartments] = useState<Department[]>([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [search, setSearch] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState({
    name: "",
    description: "",
    manager: "",
  });

  async function fetchDepartments() {
    try {
      setLoading(true);
      const response = await fetch("/api/departments");
      const data = await response.json();

      if (!response.ok) throw new Error(data.message);

      setDepartments(data.departments || []);
    } catch {
      setMessage("Unable to load departments.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchDepartments();
  }, []);

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSaving(true);
    setMessage("");

    try {
      const response = await fetch("/api/departments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Unable to create department.");
      }

      setDepartments((previous) => [...previous, data.department]);
      setForm({ name: "", description: "", manager: "" });
      setShowModal(false);
      setMessage("Department created successfully!");
    } catch (error) {
      setMessage(
        error instanceof Error ? error.message : "Something went wrong."
      );
    } finally {
      setSaving(false);
    }
  }

  const filteredDepartments = departments.filter((department) =>
    `${department.name} ${department.manager} ${department.description}`
      .toLowerCase()
      .includes(search.toLowerCase())
  );

  const colors = [
    "bg-blue-100 text-blue-700",
    "bg-purple-100 text-purple-700",
    "bg-pink-100 text-pink-700",
    "bg-emerald-100 text-emerald-700",
    "bg-orange-100 text-orange-700",
    "bg-cyan-100 text-cyan-700",
  ];

  return (
    <main className="min-h-screen bg-slate-50 p-5 md:p-8">
      <div className="mx-auto max-w-7xl space-y-7">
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
              Department Management
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Organize departments and manage your organization structure.
            </p>
          </div>

          <button
            onClick={() => {
              setMessage("");
              setShowModal(true);
            }}
            className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-200 transition hover:bg-indigo-700"
          >
            <Plus size={18} />
            Add Department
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

        {/* Statistics */}
        <section className="grid gap-5 sm:grid-cols-2">
          <div className="rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700">
                  Total Departments
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {departments.length}
                </h2>
              </div>
              <div className="rounded-xl bg-blue-100 p-3 text-blue-600">
                <Building2 size={25} />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-purple-100 bg-gradient-to-br from-purple-50 to-white p-5 shadow-sm">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-700">
                  Assigned Managers
                </p>
                <h2 className="mt-2 text-3xl font-bold text-slate-900">
                  {departments.filter((d) => d.manager.trim()).length}
                </h2>
              </div>
              <div className="rounded-xl bg-purple-100 p-3 text-purple-600">
                <Users size={25} />
              </div>
            </div>
          </div>
        </section>

        {/* Department Directory */}
        <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="flex flex-col justify-between gap-4 border-b border-slate-100 p-5 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-bold text-slate-900">
                Department Directory
              </h2>
              <p className="mt-1 text-xs text-slate-500">
                {filteredDepartments.length} departments found
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-slate-50 px-3 py-2">
              <Search size={17} className="text-slate-400" />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search departments..."
                className="w-full bg-transparent text-sm outline-none sm:w-56"
              />
            </div>
          </div>

          {loading ? (
            <div className="py-16 text-center text-slate-500">
              <Loader2 className="mx-auto mb-2 animate-spin" />
              Loading departments...
            </div>
          ) : filteredDepartments.length === 0 ? (
            <div className="py-16 text-center text-slate-500">
              No departments found.
            </div>
          ) : (
            <div className="grid gap-5 p-5 md:grid-cols-2 xl:grid-cols-3">
              {filteredDepartments.map((department, index) => (
                <div
                  key={department.id}
                  className="group rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-1 hover:border-indigo-200 hover:shadow-lg"
                >
                  <div className="flex items-start justify-between">
                    <div className={`rounded-xl p-3 ${colors[index % colors.length]}`}>
                      <Building2 size={23} />
                    </div>
                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-green-700">
                      Active
                    </span>
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-slate-900">
                    {department.name}
                  </h3>

                  <p className="mt-2 min-h-10 text-sm leading-5 text-slate-500">
                    {department.description || "No description available."}
                  </p>

                  <div className="mt-5 flex items-center gap-3 border-t border-slate-100 pt-4">
                    <div className="rounded-full bg-indigo-50 p-2 text-indigo-600">
                      <UserRound size={17} />
                    </div>
                    <div>
                      <p className="text-[11px] text-slate-400">
                        Department Manager
                      </p>
                      <p className="text-sm font-semibold text-slate-700">
                        {department.manager || "Not assigned"}
                      </p>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
                    <BriefcaseBusiness size={14} />
                    Created: {department.createdAt}
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>
      </div>

      {/* Add Department Modal */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm">
          <div className="my-8 w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">
            <div className="bg-gradient-to-r from-indigo-600 to-violet-600 p-6 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="mb-2 inline-flex rounded-lg bg-white/20 p-2">
                    <Building2 size={22} />
                  </div>
                  <h2 className="text-xl font-bold">Create Department</h2>
                  <p className="mt-1 text-sm text-indigo-100">
                    Add a new department to your organization.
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
                  Department Name *
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) =>
                    setForm({ ...form, name: e.target.value })
                  }
                  placeholder="e.g. Engineering"
                  className="w-full rounded-xl border border-slate-200 bg-blue-50/40 px-4 py-3 text-sm outline-none transition focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Department Description
                </label>
                <textarea
                  rows={3}
                  value={form.description}
                  onChange={(e) =>
                    setForm({ ...form, description: e.target.value })
                  }
                  placeholder="Describe the department's responsibilities..."
                  className="w-full resize-none rounded-xl border border-slate-200 bg-purple-50/30 px-4 py-3 text-sm outline-none transition focus:border-purple-500 focus:bg-white focus:ring-4 focus:ring-purple-100"
                />
              </div>

              <div>
                <label className="mb-2 block text-sm font-semibold text-slate-700">
                  Department Manager
                </label>
                <input
                  value={form.manager}
                  onChange={(e) =>
                    setForm({ ...form, manager: e.target.value })
                  }
                  placeholder="Enter manager name"
                  className="w-full rounded-xl border border-slate-200 bg-emerald-50/30 px-4 py-3 text-sm outline-none transition focus:border-emerald-500 focus:bg-white focus:ring-4 focus:ring-emerald-100"
                />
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
                  {saving ? "Creating..." : "Create Department"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
}
