import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

//sin token al loginnn
const ProtectedRoute = ({ children }: { children: ReactNode }) =>
  useAuth().isLoggedIn ? children : <Navigate to="/login" replace />;

export default ProtectedRoute;
