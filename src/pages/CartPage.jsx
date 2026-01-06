import { useEffect, useMemo, useState } from "react";
import { getLS, setLS, updateQty, removeById } from "../utils/storage.js";
import { Link, useNavigate } from "react-router-dom";

export default function CartPage() {
  const [cart, setCart] = useState(getLS("cart") || []);
  const navigate = useNavigate();

  useEffect(() => {
    setLS("cart", cart);
  }, [cart]);

  const totalAmount = useMemo(() => {
    return cart.reduce((sum, p) => sum + (p.price * (p.qty || 1)), 0);
  }, [cart]);

  const inc = (id) => {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    const qty = (item.qty || 1) + 1;
    updateQty("cart", id, qty);
    setCart(getLS("cart") || []);
  };

  const dec = (id) => {
    const item = cart.find(c => c.id === id);
    if (!item) return;
    const qty = Math.max(1, (item.qty || 1) - 1);
    updateQty("cart", id, qty);
    setCart(getLS("cart") || []);
  };

  const remove = (id) => {
    removeById("cart", id);
    setCart(getLS("cart") || []);
  };

  const checkout = () => {
    const orders = getLS("orders") || [];
    const order = {
      id: Date.now(),
      items: cart,
      total: totalAmount, // ✅ number not string
      date: new Date().toLocaleString()
    };
    setLS("orders", [...orders, order]);
    navigate("/checkout"); // ✅ navigate first
    setLS("cart", []);      // ✅ clear cart after
    setCart([]);
  };

  if (!cart.length) {
    return (
      <div className="card">
        <p>Your cart is empty.</p>
        <Link className="btn" to="/products">Browse products</Link>
      </div>
    );
  }

  return (
    <div className="card">
      <h3>Cart</h3>
      <table className="table">
        <thead>
          <tr>
            <th>Product</th><th>Price</th><th>Qty</th><th>Subtotal</th><th>Action</th>
          </tr>
        </thead>
        <tbody>
          {cart.map(item => (
            <tr key={item.id}>
              <td>{item.title}</td>
              <td>₹{item.price}</td>
              <td style={{ display: "flex", gap: "0.5rem", alignItems: "center" }}>
                <button className="btn secondary" onClick={() => dec(item.id)}>-</button>
                <span>{item.qty || 1}</span>
                <button className="btn secondary" onClick={() => inc(item.id)}>+</button>
              </td>
              <td>₹{(item.price * (item.qty || 1)).toFixed(2)}</td>
              <td>
                <button className="btn secondary" onClick={() => remove(item.id)}>Remove</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div style={{ display: "flex", justifyContent: "space-between", marginTop: "1rem" }}>
        <strong>Total: ₹{totalAmount.toFixed(2)}</strong>
        <button className="btn" onClick={checkout}>Checkout</button>
      </div>
    </div>
  );
}
