import React from "react";

const productImages = {
  1: "https://static.cilory.com/793385-thickbox_default/nologo-navy-pure-cotton-polo-t-shirt.jpg",
  2: "https://www.iconicindia.com/cdn/shop/files/2402-108503-IPPG_3.jpg?v=1757079592&width=1920",
  3: "https://assets.ajio.com/medias/sys_master/root/20230623/ASZ9/64953f1fd55b7d0c63b6983a/-473Wx593H-464912406-blue-MODEL.jpg",
  4: "https://i.pinimg.com/736x/04/ce/ac/04ceac345dadab801b08b2be0b229a1b.jpg",
};

export default function ProductList({ onAdd }) {
  const products = [
    { id: 1, name: "T-shirt", price: 20 },
    { id: 2, name: "Jeans", price: 40 },
    { id: 3, name: "Hat", price: 15 },
    { id: 4, name: "Sneakers", price: 60 },
  ];

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
        gap: "20px",
        padding: "20px",
      }}
    >
      {products.map((p) => (
        <div
          key={p.id}
          style={{
            background: "#fff",
            padding: "15px",
            borderRadius: "15px",
            boxShadow: "0 5px 15px rgba(0,0,0,0.1)",
            textAlign: "center",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            transition: "transform 0.2s, box-shadow 0.2s",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-5px)";
            e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.15)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "0 5px 15px rgba(0,0,0,0.1)";
          }}
        >
          <div
            style={{
              width: "100%",
              height: "180px",
              marginBottom: "10px",
              overflow: "hidden",
              display: "flex",
              justifyContent: "center",
              alignItems: "center",
            }}
          >
            <img
              src={productImages[p.id]}
              alt={p.name}
              style={{
                maxWidth: "100%",
                maxHeight: "100%",
                objectFit: "cover",
                borderRadius: "10px",
              }}
            />
          </div>
          <h3 style={{ margin: "10px 0 5px", fontSize: "1.2rem" }}>{p.name}</h3>
          <p style={{ fontWeight: "bold", fontSize: "1.1rem", margin: "5px 0 15px" }}>₹{p.price}</p>
          <button
            onClick={() => onAdd(p)}
            style={{
              padding: "10px 0",
              width: "100%",
              background: "#007bff",
              color: "#fff",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: "bold",
            }}
          >
            Add to Cart
          </button>
        </div>
      ))}
    </div>
  );
}
