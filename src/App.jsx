import Navbar from "./components/Navbar";
import AppRoutes from "./routes/AppRoutes";
import Settings from "./components/Settings.jsx"
import FormModal from "./components/FormModal.jsx"
import Alert from "./components/Alert";
import { useContext, useEffect, useState } from "react";
import userContext from "./context/UserContext";
import { Form, useNavigate } from "react-router-dom";
import { fetchUser } from "./api/auth.js";
const App = () => {
  const { user, setUser } = useContext(userContext);
  const [authCheck, setAuthCheck] = useState(false);
  const [openSettings,setOpenSettings] = useState(false);
  const navigate = useNavigate();
  
  useEffect(() => {
    if (user === null) {
      fetchUser().then((user) => {
        if (user) {
          setUser(user);
        }
        setAuthCheck(true);
      });
    } else {
      if (window.location.pathname === "/login" || window.location.pathname === "/register") {
        if (user.role === 'Admin' || user.role === 'Super Admin') {

          navigate("/admin");
        }
        else if (user.role === 'Student') {
          navigate("/user-dashboard");
        }
      }
    }
  }, [user]);
  if (!authCheck) return null;
  return (
    <>
      <Alert />
      <Navbar setOpenSettings={setOpenSettings} />
      <AppRoutes />
     {openSettings ? <Settings
     setOpenSettings ={setOpenSettings}/>:""}
    </>
  );
};

export default App;
