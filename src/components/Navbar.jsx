import { useContext, useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import userContext from "../context/UserContext";
import alertContext from "../context/AlertContext";
import Cookies from "js-cookie";
import { LogIn, UserPlus, LogOut, LayoutDashboard, MessageCircle } from "lucide-react";
const Navbar = () => {
  const { user, setUser } = useContext(userContext);
  const alertContextOptions = useContext(alertContext);
  const navigate = useNavigate();
  const handleLogout = () => {
    Cookies.remove("token");
    navigate("/login");
    setUser(null);
    alertContextOptions.setAlertOptions({
      msg: "User Logged Out.",
      type: "warning",
    });
  };
  useEffect(() => {
    return () => { };
  }, [user]);
  const links = {
    visitor: [
      { name: "login", path: '/login', component: (<LogIn size={20} />) },
      {
        name: "register", path: "/register",
        component: <UserPlus size={20} />
      }
    ],
    student: [
      {
        name: "Dashboard", path: "/user-dashboard",
        component: <LayoutDashboard size={20} />
      },
      {
        name: "My Complaints", path: "/complaints",
        component: <MessageCircle size={20} />
      },
      { name: "Change Password", path: "/change-password" },
    ],
    admin: [
      { name: "Change Password", path: "/change-password" },
      // { name: "All Complaints", path: "/all" },
      // { name: "Departments", path: "/departments" },
      // { name: "Users", path: "/users" },
    ],
    "super admin": [
      { name: "Change Password", path: "/change-password" }
    ],
  };
  // console.log("Navbar Rendered. User:", user);
  return (
    <>
      <nav className="border-b border-[#0b1f3a]/15 bg-[#0b1f3a] text-white shadow-sm">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="text-lg font-bold tracking-wide">ComplaintMS</div>

          <div className="flex items-center gap-2 sm:gap-3">
            {links[user != null ? user.role.toLowerCase() : 'visitor']?.map((link, index) => (
              <NavLink
                key={index}
                to={link.path}
                title={link.name}
                className="flex items-center justify-center rounded-lg px-2.5 py-2 text-white/90 transition hover:bg-white/10 hover:text-white sm:px-3"
              >
                {link.component}
              </NavLink>
            ))}

            {user && (
              <button
                className="flex items-center justify-center rounded-lg px-2.5 py-2 text-white/90 transition hover:bg-white/10 hover:text-white sm:px-3"
                onClick={handleLogout}
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};



export default Navbar;
