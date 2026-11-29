import { useState, useContext, useEffect } from "react";
import {Outlet} from "react-router-dom"
import SidePanel from "./components/SidePanel.jsx";
import Dashboard from "./pages/Dashboard.jsx";
import ManageStaff from "./pages/ManageStaff.jsx";
import ManageDepartments from "./pages/ManageDepartments.jsx";
import View from "../pages/View.jsx";
import userContext from "../context/UserContext";
import ManageUsers from "./pages/ManageUsers.jsx";

export default function AdminPanel() {
  const [activePage, setActivePage] = useState("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const { user } = useContext(userContext);

  const renderPage = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard user={user} />;
      case "staff":
        return <ManageStaff />;
      case "complaints":
        return <View />;
      case "departments":
        return <ManageDepartments />;
      case "user":
        return <ManageUsers />;
      default:
        return <Dashboard />;
    }
  };

  const checkAccess = () => {
    if (typeof user?.role === "string" && (user.role === "Admin" || user.role === "Super Admin")) {
      return true;
    }
    return false;
  };

  useEffect(() => {
    if (!checkAccess()) {
      setActivePage("access-denied");
    }
  }, [user]);

  return typeof user?.role === "string" && (user.role === "Admin" || user.role === "Super Admin") ? (
    <div className="flex min-h-screen bg-white text-slate-800">
      <SidePanel
        activePage={activePage}
        setActivePage={setActivePage}
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
      />

      <div className="flex min-h-screen flex-1 flex-col">
        <div className="md:hidden flex items-center justify-between border-b border-slate-200 bg-white/90 px-4 py-3 shadow-sm backdrop-blur-md">
          <button onClick={() => setSidebarOpen(true)} className="text-2xl text-slate-700">
            ☰
          </button>

          <h1 className="text-lg font-semibold capitalize text-slate-800">{activePage}</h1>
        </div>

        <main className="flex-1 bg-[#f4f9ff] p-4 md:p-8">
          

      {renderPage()}
        </main>
      </div>
    </div>
  ) : (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-br from-red-100 via-red-200 to-red-300">
      <div className="rounded-2xl bg-white/90 p-8 text-center shadow-xl backdrop-blur-md">
        <h2 className="mb-4 text-2xl font-semibold text-red-800">Access Denied</h2>
        <p className="text-red-600">You do not have permission to access this page.</p>
      </div>
    </div>
  );
}
