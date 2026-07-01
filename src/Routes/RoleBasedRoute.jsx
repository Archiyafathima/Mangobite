import { Navigate, Outlet } from "react-router-dom";
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function RoleBasedRoute({ allowedRoles }) {
  const { currentuser, Loading } = useSelector((state) => state.user);
  const navigate = useNavigate();
  if (Loading) return null;

  const userRole = currentuser?.userRole;
  console.log(userRole);
  // if (!userRole) {
  //   return <Navigate to="/login" replace />;
  // }

  return allowedRoles.includes(userRole) ? (
    <Outlet />
  ) : (
    <Navigate to="/login" replace />
  );
}
