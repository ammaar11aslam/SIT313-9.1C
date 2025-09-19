import { Navigate } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function RequireAuth({ children }) {
  const { user, ready } = useAuth();
  if (!ready) return null;         // or a spinner
  if (!user) return <Navigate to="/login" replace />;
  return children;
}