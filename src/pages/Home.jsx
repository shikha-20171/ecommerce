import { Link } from "react-router-dom";

export default function Home() {
  return (
    <div className="home">

      {/* Heading */}
      <section className="card hero" style={{ textAlign: "center" }}>
        <h1 className="animate-text">Welcome to <strong>ShopEase</strong></h1>
        <p style={{ fontSize: "1.2rem", marginTop: "0.5rem", color: "#555" }}>
          Your one-stop destination for online shopping.
        </p>
      </section>

      {/* Image Section */}
      <section className="card">
        <img 
          src="/banner.jpg" 
          alt="Shopping Banner" 
          style={{ width: "100%", borderRadius: "12px" }} 
        />
      </section>

      {/* Footer */}
      <section className="footer">
        <p>ShopEase — Your trusted online shopping destination.</p>
      </section>
    </div>
  );
}
