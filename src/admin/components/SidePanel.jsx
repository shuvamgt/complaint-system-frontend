import { useState, useContext } from "react";
import {
  BarChart3,
  BriefcaseBusiness,
  LayoutDashboard,
  ShieldCheck,
  Users,
} from "lucide-react";
import userContext from "../../context/UserContext";

export default function SidePanel({
  activePage,
  setActivePage,
  sidebarOpen,
  setSidebarOpen,
}) {
  const [collapsed, setCollapsed] = useState(false);
  const { user } = useContext(userContext);

  const menu = [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    { key: "complaints", label: "Complaints", icon: BriefcaseBusiness },
    { key: "staff", label: "Create Admin", icon: ShieldCheck },
    { key: "user", label: "Manage Users", icon: Users },
    {key: "departments", label: "Manage Departments", icon: Users}
  ];

  return (
    <>
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/35 md:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <aside
        className={`fixed top-0 left-0 z-50 h-screen border-r border-[#0b1f3a]/10 bg-white shadow-sm transition-all duration-300 md:static flex flex-col ${
          collapsed ? "w-24" : "w-72"
        } ${sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"}`}
      >
        <div className="flex items-center justify-between border-b border-[#0b1f3a]/10 px-4 py-5 md:px-5">
          {!collapsed && (
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#0b1f3a] text-white shadow-sm">
                <BarChart3 size={18} />
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Control</p>
                <p className="text-lg font-bold text-slate-900">CMS Admin</p>
              </div>
            </div>
          )}

          <button
            onClick={() => setCollapsed(!collapsed)}
            className="hidden h-9 w-9 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 text-slate-600 transition hover:bg-slate-100 md:flex"
          >
            {collapsed ? "→" : "←"}
          </button>
        </div>

        <div className="px-4 py-5 md:px-5">
          {!collapsed && (
            <div className="rounded-2xl border border-[#0b1f3a]/10 bg-[#edf5ff] p-3 text-left">
              <p className="text-xs uppercase tracking-[0.2em] text-[#0b1f3a]">Logged in</p>
              <p className="mt-2 text-base font-semibold text-slate-900">
                {user?.firstName} {user?.lastName}
              </p>
              <p className="text-sm text-slate-600">{user?.role}</p>
            </div>
          )}
        </div>

        <nav className="mt-2 flex-1 space-y-2 px-3 pb-4">
          {menu.map((item) => {
            if (item.key === "staff" && user?.role !== "Super Admin") {
              return null;
            }

            const Icon = item.icon;
            const isActive = activePage === item.key;

            return (
              <button
                key={item.key}
                onClick={() => {
                  setActivePage(item.key);
                  setSidebarOpen(false);
                }}
                className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-left transition-all duration-200 ${
                  isActive
                    ? "bg-[#edf5ff] text-[#0b1f3a] border border-[#0b1f3a]/15"
                    : "text-slate-700 hover:bg-slate-50"
                } ${collapsed ? "justify-center" : ""}`}
              >
                <Icon size={18} />
                {!collapsed && <span className="font-medium">{item.label}</span>}
              </button>
            );
          })}
        </nav>
      </aside>
    </>
  );
}
