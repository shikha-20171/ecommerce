import { useEffect, useState } from "react";
import { getLS, removeById, setLS } from "../utils/storage.js";
import { Link } from "react-router-dom";

export default function WishlistPage() {
  const [wishlist, setWishlist] = useState(getLS("wishlist"));

  useEffect(() => {
    setLS("wishlist", wishlist);
  }, [wishlist]);

  const remove = (id) => {
    setWishlist(removeById("wishlist", id));
    setWishlist(getLS("wishlist"));
  };

  const moveToCart = (item) => {
    const cart = getLS("cart");
    const idx = cart.findIndex(i => i.id === item.id);
    if (idx !== -1) {
      cart[idx].qty = (cart[idx].qty || 1) + 1;
      setLS("cart", cart);
    } else {
      setLS("cart", [...cart, { ...item, qty: 1 }]);
    }
    remove(item.id);
    alert("Moved to cart!");
  };

  if (!wishlist.length) {
    return (
      <div className="card">
        <p>Your wishlist is empty.</p>
        <Link className="btn" to="/products">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Wishlist</h3>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {wishlist.map(item => (
          <li key={item.id} style={{ display: "flex", justifyContent: "space-between", marginBottom: "0.7rem" }}>
            <span>{item.title}</span>
            <div style={{ display: "flex", gap: "0.5rem" }}>
              <button className="btn secondary" onClick={() => remove(item.id)}>Remove</button>
              <button className="btn" onClick={() => moveToCart(item)}>Move to Cart</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
