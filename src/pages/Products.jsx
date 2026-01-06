import { useEffect, useMemo, useState } from "react";
import ProductCard from "../components/ProductCard.jsx";

export default function Products() {
  const [products, setProducts] = useState([]);
  const [q, setQ] = useState("");
  const [cat, setCat] = useState("all");

  useEffect(() => {
    (async () => {
      const res = await fetch("https://fakestoreapi.com/products");
      const data = await res.json();
      setProducts(data);
    })();
  }, []);

  const categories = useMemo(() => {
    const set = new Set(products.map(p => p.category));
    return ["all", ...Array.from(set)];
  }, [products]);

  const filtered = useMemo(() => {
    return products.filter(p => {
      const matchQ = p.title.toLowerCase().includes(q.toLowerCase());
      const matchCat = cat === "all" ? true : p.category === cat;
      return matchQ && matchCat;
    });
  }, [products, q, cat]);

  return (
    <div className="products-page">
      {/* Animated Heading */}
      <h1 className="latest-heading">Latest Products</h1>

      {/* Search + Filter */}
      <div className="header-bar">
        <input
          className="input"
          placeholder="Search products..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />
        <select className="input" value={cat} onChange={(e) => setCat(e.target.value)}>
          {categories.map(c => <option key={c} value={c}>{c}</option>)}
        </select>
      </div>

      {/* Products Grid */}
      <div className="grid products">
        {filtered.map(p => <ProductCard key={p.id} product={p} />)}
      </div>
    </div>
  );
}
