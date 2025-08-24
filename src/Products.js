// src/Products.js
import React from "react";
import "./Products.css";  // Import the stylesheet for this page

function Products() {
  const products = [
    { name: "Stainless Steel Pipes", img: "/steel1.jpeg", desc: "Durable and rust-resistant pipes for multiple industries." },
    { name: "Steel Rods", img: "/steel2.jpeg", desc: "High-strength rods for construction and heavy duty applications." },
    { name: "Steel Sheets", img: "/steel3.jpeg", desc: "Premium sheets for automotive, roofing, and fabrication work." },
    { name: "Steel Coils", img: "/steel4.jpeg", desc: "Precision rolled coils with consistent thickness." },
    { name: "Industrial Beams", img: "/steel5.jpeg", desc: "Structural beams for bridges, buildings, and heavy projects." },
    { name: "Custom Fabrications", img: "/steel6.jpeg", desc: "Tailor-made steel solutions for your requirements." },
  ];

  return (
    <div className="products-page">
      <h2 className="page-title">Our Steel Products</h2>
      <div className="products-grid">
        {products.map((p, i) => (
          <div key={i} className={`card-style${(i % 6) + 1}`}>
            <img src={p.img} alt={p.name} />
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <button>Enquire Now</button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Products;
