import { Link } from "react-router-dom";
import { addUnique, getLS, setLS } from "../utils/storage.js";

export default function ProductCard({ product }) {
  const addToCart = () => {
    const cart = getLS("cart");
    const idx = cart.findIndex(i => i.id === product.id);
    if (idx !== -1) {
      cart[idx].qty = (cart[idx].qty || 1) + 1;
      setLS("cart", cart);
    } else {
      setLS("cart", [...cart, { ...product, qty: 1 }]);
    }
    alert("Added to cart!");
  };

  const addToWishlist = () => {
    addUnique("wishlist", product);
    alert("Added to wishlist!");
  };

  return (
    <div className="card product-card">
      <Link to={`/products/${product.id}`}>
        <img src={product.image} alt={product.title} />
      </Link>

      <h4 title={product.title}>{product.title}</h4>
      <p className="muted">{product.category}</p>

      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span className="price">₹{product.price}</span>
        <span className="muted">⭐ {product.rating?.rate ?? "4.0"}</span>
      </div>

      <div style={{ display: "flex", gap: "0.6rem", marginTop: "0.8rem" }}>
        <button className="btn" onClick={addToCart}>Add to Cart</button>
        <button className="btn secondary" onClick={addToWishlist}>Wishlist</button>
      </div>
    </div>
  );
}
