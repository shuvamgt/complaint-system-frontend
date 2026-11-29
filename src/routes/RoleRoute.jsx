import { Navigate } from "react-router-dom";

export default function RoleRoute({ user, allowedRoles, children }) {
  if (!user) {
    return <Navigate to="/login" />;
  }
 
  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
}