import { getLS } from "../utils/storage.js";
import { Link } from "react-router-dom";

export default function CheckoutPage() {
  const orders = getLS("orders") || [];
  const lastOrder = orders.length ? orders[orders.length - 1] : null;

  if (!lastOrder) {
    return (
      <div className="card">
        <p>No recent order found.</p>
        <Link className="btn" to="/products">Continue shopping</Link>
      </div>
    );
  }

  const productTotal = lastOrder.items.reduce(
    (sum, item) => sum + item.price * (item.qty || 1),
    0
  );
  const shipping = 30;
  const grandTotal = productTotal + shipping;

  return (
    <div className="checkout-container">
      <div className="checkout-box">
        <h1 className="checkout-heading">Checkout</h1>

        <div className="checkout-grid">
          {/* Billing + Payment Form */}
          <form className="checkout-form">
            <h3>Billing Address</h3>
            <input type="text" placeholder="First name" required />
            <input type="text" placeholder="Last name" required />
            <input type="email" placeholder="you@example.com" required />
            <input type="text" placeholder="1234 Main St" required />
            <input type="text" placeholder="Apartment or suite (Optional)" />
            <input type="text" placeholder="Country" required />
            <input type="text" placeholder="State" required />
            <input type="text" placeholder="Zip" required />

            <h3>Payment</h3>
            <input type="text" placeholder="Full name as displayed on card" required />
            <input type="text" placeholder="Credit card number" required />
            <input type="text" placeholder="Expiration" required />
            <input type="text" placeholder="CVV" required />

            <button type="submit" className="btn">Place Order</button>
          </form>

          {/* Order Summary */}
          <div className="checkout-summary">
            <h3>Order Summary</h3>
            <p>Products ({lastOrder.items.length}): ₹{productTotal.toFixed(2)}</p>
            <p>Shipping: ₹{shipping}</p>
            <h2>Total amount: ₹{grandTotal.toFixed(2)}</h2>
          </div>
        </div>
      </div>
    </div>
  );
}
