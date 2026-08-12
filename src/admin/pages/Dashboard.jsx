import { Link } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import {
  Building2,
  CheckCircle2,
  LockKeyhole,
  ShieldAlert,
  Users,
  BriefcaseBusiness,
} from "lucide-react";
import { fetchStats } from "../../api/admin";
import alertContext from "../../context/AlertContext";
import { addDepartment } from "../../api/department.js";

export default function Dashboard({ user }) {
  const { setAlertOptions } = useContext(alertContext);
  const [stats, setStats] = useState({
    totalAdmin: 0,
    totalComplaints: 0,
    pendingComplaints: 0,
    fulfilledComplaints: 0,
    activeComplaints: 0,
    totalStudents: 0,
  });

  const [open, setOpen] = useState(false);
  const [departmentName, setDepartmentName] = useState("");

  const handleAddDepartment = async () => {
    try {
      await addDepartment({ depName: departmentName });

      setAlertOptions({
        msg: "Department Created",
        type: "success",
      });
      setOpen(false);
      setDepartmentName("");
    } catch (e) {
      setAlertOptions({
        msg: e.msg || "Could not create department.",
        type: "error",
      });
    }
  };

  useEffect(() => {
    fetchStats()
      .then((data) => {
        if (data && data.length !== 0) {
          setStats(data);
        }
      })
      .catch((e) => {
        setAlertOptions({
          msg: e.msg || "Failed to fetch dashboard stats.",
          type: "error",
        });
      });
  }, [user]);

  const statCards = [
    {
      label: "Total Admin",
      value: stats.totalAdmin,
      icon: <ShieldAlert size={22} />,
      gradient: "bg-[#edf5ff] text-[#0b1f3a] border-[#0b1f3a]/10",
    },
    {
      label: "Total Complaints",
      value: stats.totalComplaints,
      icon: <BriefcaseBusiness size={22} />,
      gradient: "bg-blue-50 text-blue-700 border-blue-100",
    },
    {
      label: "Pending",
      value: stats.pendingComplaints,
      icon: <CheckCircle2 size={22} />,
      gradient: "bg-amber-50 text-amber-700 border-amber-100",
    },
    {
      label: "Active",
      value: stats.activeComplaints,
      icon: <Users size={22} />,
      gradient: "bg-cyan-50 text-cyan-700 border-cyan-100",
    },
    {
      label: "Fulfilled",
      value: stats.fulfilledComplaints,
      icon: <CheckCircle2 size={22} />,
      gradient: "bg-emerald-50 text-emerald-700 border-emerald-100",
    },
    {
      label: "Students",
      value: stats.totalStudents,
      icon: <Users size={22} />,
      gradient: "bg-slate-50 text-slate-700 border-slate-200",
    },
  ];

  return (
    <>
      {open && (
        <div className="fixed inset-0 z-10 flex items-center justify-center bg-slate-950/40">
          <div className="w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl">
            <h2 className="mb-4 text-2xl font-bold text-slate-900">Create Department</h2>

            <input
              type="text"
              placeholder="Department name"
              className="mb-4 w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 outline-none transition focus:border-indigo-400 focus:bg-white"
              value={departmentName}
              onChange={(e) => setDepartmentName(e.target.value)}
            />

            <div className="flex justify-end gap-2">
              <button
                onClick={() => setOpen(false)}
                className="rounded-xl border border-slate-200 px-4 py-2.5 font-medium text-slate-600 transition hover:bg-slate-100"
              >
                Cancel
              </button>

              <button
                className="rounded-xl bg-[#0b1f3a] px-4 py-2.5 font-medium text-white transition hover:bg-[#112d4d]"
                onClick={handleAddDepartment}
              >
                Create
              </button>
            </div>
          </div>
        </div>
      )}

      <div className="space-y-6">
        <header className="rounded-[26px] border border-[#0b1f3a]/10 bg-[#0b1f3a] p-6 text-white shadow-sm shadow-[#0b1f3a]/15">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-slate-300">Overview</p>
              <h1 className="mt-2 text-3xl font-bold tracking-tight text-white">Admin Dashboard</h1>
            </div>

            <div className="rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white">
              <p className="text-xs uppercase tracking-[0.2em] text-slate-300">Logged in as</p>
              <p className="mt-2 text-base font-semibold text-white">{user?.firstName} {user?.lastName}</p>
              <p className="text-sm text-slate-300">{user?.role}</p>
            </div>
          </div>
        </header>

        <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {statCards.map((card) => (
            <div
              key={card.label}
              className={`rounded-3xl border bg-white p-5 shadow-sm ${card.gradient}`}
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <p className="text-sm font-medium text-slate-500">{card.label}</p>
                  <p className="mt-4 text-3xl font-bold tracking-tight text-slate-900">{card.value}</p>
                </div>

                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#edf5ff] text-[#0b1f3a] shadow-sm">
                  {card.icon}
                </div>
              </div>
            </div>
          ))}
        </section>

        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-lg shadow-slate-200/60">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-sm font-medium text-slate-500">Quick actions</p>
              <h2 className="mt-1 text-2xl font-bold text-slate-900">Operations</h2>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-4">
            <Link
              className="inline-flex items-center gap-2 rounded-2xl bg-[#0b1f3a] px-5 py-3 font-medium text-white transition hover:bg-[#112d4d]"
              to="/change-password"
            >
              <LockKeyhole size={18} />
              Change Password
            </Link>

            <button
              onClick={() => setOpen(true)}
              className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-slate-50 px-5 py-3 font-medium text-slate-700 transition hover:bg-slate-100"
            >
              <Building2 size={18} />
              Add Department
            </button>
          </div>
        </div>
      </div>
    </>
  );
}