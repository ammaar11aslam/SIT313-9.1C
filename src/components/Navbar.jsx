import { NavLink } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();

  return (
    <div className="navbar">
      <h2>DEV@Deakin</h2>
      <div>
        <NavLink to="/">Find Question</NavLink>
        <NavLink to="/new" style={{ marginLeft: 20 }}>New Post</NavLink>
        {!user ? (
          <NavLink to="/login" style={{ marginLeft: 20 }}>Login</NavLink>
        ) : (
          <button className="ghost" style={{ marginLeft: 20 }} onClick={logout}>
            Logout {user.email ? `(${user.email})` : ""}
          </button>
        )}
      </div>
    </div>
  );
}