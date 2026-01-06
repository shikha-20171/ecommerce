export default function About() {
  return (
    <div className="about-page">

      {/* About Section */}
      <section className="card about-text">
        <h1 className="about-heading">About Us</h1>
        <p>
          We are a modern e-commerce platform designed to provide a smooth and user-friendly online shopping experience. 
          Our goal is to make shopping simple, fast, and accessible by offering a wide range of products across multiple categories. 
          With a clean interface, smart filters, and secure cart functionality, we focus on delivering convenience and reliability to every user. 
          We aim to simplify online shopping by offering quality products, easy navigation, and a seamless user experience. 
          Our platform is built to help users find what they need quickly and shop with confidence.
        </p>
      </section>

      {/* Our Products Section */}
      <section className="card">
        <h2 className="products-heading">Our Products</h2>
        <div className="grid product-cards">
          <div className="card small-card">
            <img src="/mens.jpg" alt="Men's Clothing" />
            <h3>Men's Clothing</h3>
          </div>
          <div className="card small-card">
            <img src="/womens.jpg" alt="Women's Clothing" />
            <h3>Women's Clothing</h3>
          </div>
          <div className="card small-card">
            <img src="/jewelery.jpg" alt="Jewellery" />
            <h3>Jewellery</h3>
          </div>
          <div className="card small-card">
            <img src="/electronics.jpg" alt="Electronics" />
            <h3>Electronics</h3>
          </div>
        </div>
      </section>

    </div>
  );
}
