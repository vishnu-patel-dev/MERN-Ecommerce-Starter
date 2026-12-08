import { useEffect, useState } from "react";
export default function App() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  useEffect(() => {
    fetch("http://localhost:5000/api/products")
      .then(r => { if (!r.ok) throw new Error("API unavailable"); return r.json(); })
      .then(setProducts).catch(() => setError("Start the backend and connect MongoDB to view products."));
  }, []);
  return <main><header><h1>My MERN Store</h1><p>Simple e-commerce starter project</p></header>
    <section><h2>Products</h2>{error && <p>{error}</p>}
      <div className="grid">{products.length ? products.map(p => <article key={p._id}><h3>{p.name}</h3><p>{p.description}</p><b>₹{p.price}</b></article>) : !error && <p>No products yet. Add products through the API.</p>}</div>
    </section>
  </main>;
}
