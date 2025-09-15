import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isAdminLoggedIn, setIsAdminLoggedIn] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const checkToken = () => {
      const token = localStorage.getItem("token");
      setIsAdminLoggedIn(!!token);
    };

    checkToken();

    // Listen for custom authChange event
    window.addEventListener("authChange", checkToken);
    return () => window.removeEventListener("authChange", checkToken);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    setIsAdminLoggedIn(false);
    // 🔥 Trigger authChange so navbar updates immediately
    window.dispatchEvent(new Event("authChange"));
    navigate("/admin/login");
  };

  return (
    <nav className="navbar">
      <div className="logo">
        🎨 <span>Artistry Gallery</span>
      </div>
      <div
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
      >
        ☰
      </div>
      <ul className={menuOpen ? "show" : ""}>
        <li><a href="/">Home</a></li>
        {isAdminLoggedIn && <li><a href="/admin/gallery">Gallery</a></li>}
        <li><a href="/contact">Contact</a></li>
        {isAdminLoggedIn ? (
          <li><button className="logout-btn" onClick={handleLogout}>Logout</button></li>
        ) : (
          <li><a href="/admin/login">Login</a></li>
        )}
      </ul>
    </nav>
  );
}
