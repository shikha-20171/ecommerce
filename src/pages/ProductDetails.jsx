import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { getLS, setLS } from "../utils/storage.js";

export default function ProductDetails() {
  const { id } = useParams();
  const [p, setP] = useState(null);

  useEffect(() => {
    (async () => {
      const res = await fetch(`https://fakestoreapi.com/products/${id}`);
      const data = await res.json();
      setP(data);
    })();
  }, [id]);

  const addToCart = () => {
    const cart = getLS("cart");
    const idx = cart.findIndex(i => i.id === p.id);
    if (idx !== -1) {
      cart[idx].qty = (cart[idx].qty || 1) + 1;
      setLS("cart", cart);
    } else {
      setLS("cart", [...cart, { ...p, qty: 1 }]);
    }
    alert("Added to cart!");
  };

  const addToWishlist = () => {
    const wishlist = getLS("wishlist");
    const exists = wishlist.some(i => i.id === p.id);
    if (!exists) setLS("wishlist", [...wishlist, p]);
    alert("Added to wishlist!");
  };

  if (!p) return <p className="muted">Loading product...</p>;

  return (
    <div className="card" style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem" }}>
      <img src={p.image} alt={p.title} style={{ width: "100%", height: "300px", objectFit: "contain" }} />
      <div>
        <h3>{p.title}</h3>
        <p className="muted">{p.category}</p>
        <p>{p.description}</p>
        <p className="price">₹{p.price}</p>
        <div style={{ display: "flex", gap: "0.6rem" }}>
          <button className="btn" onClick={addToCart}>Add to Cart</button>
          <button className="btn secondary" onClick={addToWishlist}>Wishlist</button>
        </div>
      </div>
    </div>
  );
}
