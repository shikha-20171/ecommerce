import { Link, NavLink, useNavigate } from "react-router-dom";
import { getLS, setLS } from "../utils/storage.js";
import { useEffect, useState } from "react";

export default function Navbar() {
  const [counts, setCounts] = useState({ cart: 0, wishlist: 0 });
  const navigate = useNavigate();

  // function to sync counts
  const syncCounts = () => {
    const cart = getLS("cart") || [];
    const wishlist = getLS("wishlist") || [];
    setCounts({
      cart: cart.reduce((a, c) => a + (c.qty || 1), 0),
      wishlist: wishlist.length
    });
  };

  useEffect(() => {
    syncCounts();

    // listen to both storage + custom events
    window.addEventListener("storage", syncCounts);
    window.addEventListener("cartUpdated", syncCounts);
    window.addEventListener("wishlistUpdated", syncCounts);

    return () => {
      window.removeEventListener("storage", syncCounts);
      window.removeEventListener("cartUpdated", syncCounts);
      window.removeEventListener("wishlistUpdated", syncCounts);
    };
  }, []);

  const toggleDark = () => {
    document.body.classList.toggle("dark");
    const theme = document.body.classList.contains("dark") ? "dark" : "light";
    setLS("theme", theme);
  };

  useEffect(() => {
    const theme = getLS("theme", "light");
    if (theme === "dark") document.body.classList.add("dark");
  }, []);

  return (
    <nav className="nav">
      <Link className="brand" to="/">ShopEase</Link>

      <NavLink to="/" end>Home</NavLink>
      <NavLink to="/products">Products</NavLink>
      <NavLink to="/about">About</NavLink>
      <NavLink to="/contact">Contact</NavLink>
      <NavLink to="/register">Register</NavLink>
      <NavLink to="/login">Login</NavLink>

      <div className="spacer" />

      {/* Wishlist Button */}
      <button className="btn secondary" onClick={() => navigate("/wishlist")}>
        ❤️ Wishlist <span className="badge">{counts.wishlist}</span>
      </button>

      {/* Cart Button */}
      <button className="btn" onClick={() => navigate("/cart")}>
        🛒 Cart <span className="badge">{counts.cart}</span>
      </button>

      {/* Dark Mode Toggle */}
      <button className="btn secondary" onClick={toggleDark}>🌙</button>
    </nav>
  );
}
