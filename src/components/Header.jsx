import { NavLink, Link, useNavigate } from "react-router";
import useCart from "../hooks/useCart.js";
import { useAuth } from "../hooks/useAuth.js";

function Header() {
  const { user, role, logout } = useAuth();
  const navigate = useNavigate();

  const { count:cartCount } = useCart();

  async function handleLogout() {
    await logout();
    navigate("/");
  }

  return (
    <header className="header">
      <Link to="/" className="logo-link">
        <h1 className="logo">CampusEats</h1>
      </Link>
      <nav className="nav">
        <NavLink to="/" end>
          Vendors
        </NavLink>
        <NavLink to="/cart">
          Cart <span className="badge">{cartCount}</span>
        </NavLink>
        {role === "vendor" && <NavLink to="/dashboard">Dashboard</NavLink>}
        {role === "admin" && <NavLink to="/admin">Admin</NavLink>}
        {role === "student" && <NavLink to="/become-vendor">Sell food</NavLink>}
        {user ? (
          <>
            <span className="user-name">
              Hello, {user.displayName || user.email}
            </span>
            <button onClick={handleLogout}>Logout</button>
          </>
        ) : (
          <>
            <NavLink to="/login">Login</NavLink>
            <NavLink to="/register">Register</NavLink>
          </>
        )}
        <NavLink to="/orders">Orders</NavLink>
      </nav>
    </header>
  );
}
export default Header;
