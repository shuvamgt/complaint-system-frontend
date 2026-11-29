import { useContext, useEffect, useState } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import userContext from "../context/UserContext";
import alertContext from "../context/AlertContext";
import Cookies from "js-cookie";
import { LogIn, UserPlus, LogOut, LayoutDashboard, MessageCircle, User,Settings } from "lucide-react";

const Navbar = ({setOpenSettings}) => {
  const { user, setUser } = useContext(userContext);
  const alertContextOptions = useContext(alertContext);
  const navigate = useNavigate();
  const [profileDD, setProfileDD] = useState(false);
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
      
    ],
    // admin: [
    //   { name: "Change Password", path: "/change-password" },
    //   // { name: "All Complaints", path: "/all" },
    //   // { name: "Departments", path: "/departments" },
    //   // { name: "Users", path: "/users" },
    // ],
    // "super admin": [
    //   { name: "Change Password", path: "/change-password" }
    // ],
  };
  // console.log("Navbar Rendered. User:", user);
  return (
    <>
      <nav className= "bg-white text-gray-500 shadow-2xl shadow-gray-500 border border-gray-100">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
          <div className="text-lg font-bold tracking-wide">ComplaintMS</div>

          <div className="flex items-center gap-2 sm:gap-3">
            {links[user != null ? user.role.toLowerCase() : 'visitor']?.map((link, index) => (
              <NavLink
                key={index}
                to={link.path}
                title={link.name}
                className="flex items-center justify-center rounded-lg px-2.5 py-2 transition hover:bg-white/10 hover:text-black sm:px-3"
              >
                {link.component}
              </NavLink>
            ))}

            {user && (
              <>
              <ul>
                <li className="relative">
 <button className="flex items-center justify-center rounded-lg px-2.5 py-2 text-black transition hover:bg-white/10 hover:text-gray-300 sm:px-3 cursor-pointer" onClick={()=>{setProfileDD(prev => !prev)}}>

              <User/>
              </button>
            {profileDD && <ul className="absolute bottom-[-7rem] bg-white rounded-xl outline-1 outline-gray-300">
<li>

               <button
                className="flex items-center justify-center rounded-lg px-3 py-3 text-black transition hover:text-gray-300 sm:px-3  bg-white w-30 gap-2 font-semibold"
                onClick={()=>{
                  handleLogout();
                  setProfileDD(false);
                }}
                title="Logout"
                >
                Logout
                <LogOut size={18} />
              </button>
                  </li>
                  <li>
                    <button
                className="flex items-center justify-center rounded-lg px-3 py-3 text-black transition hover:text-gray-300 sm:px-3  bg-white w-30 gap-2 font-semibold"
                onClick={()=>{
                  setOpenSettings(prev => !prev);
                  setProfileDD(false);
                }}
                title="Settings"
                >
                Settings
                <Settings size={18} />
              </button>
                  </li>
                </ul>}
                </li>
              </ul>
             
              </>
            )}
          </div>
        </div>
      </nav>
    </>
  );
};



export default Navbar;
