import { Link, NavLink, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();

  function handleLogout() {
    logout();
    navigate("/");
  }

  return (
    <header className="navbar">
      <Link className="brand" to="/">
        <span className="brand-mark">S</span>
        <span>
          SoulShelf
          <small>stories • art • feelings</small>
        </span>
      </Link>

      <nav className="nav-links">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/explore">Explore</NavLink>
        <NavLink to="/healing-diary">Healing Diary</NavLink>

        {isLoggedIn ? (
          <>
            <NavLink to="/create">Create</NavLink>
            <NavLink to="/dashboard">{user?.name?.split(" ")[0] || "Profile"}</NavLink>
            <button className="text-button" onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <Link className="nav-cta" to="/register">Join</Link>
          </>
        )}
      </nav>
    </header>
  );
}
