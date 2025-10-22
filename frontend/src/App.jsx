import React, { useEffect, useState } from "react";
import ProductList from "./components/ProductList";
import CartIcon from "./components/CartIcon";
import CheckoutPage from "./components/CheckoutPage";

export default function App() {
  const [cart, setCart] = useState([]);
  const [view, setView] = useState("products");

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    if (q.get("session_id") && window.location.pathname.includes("/success"))
      setView("success");
    if (window.location.pathname.includes("/cancel")) setView("cancel");
  }, []);

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((p) => p.id === product.id);
      if (found)
        return prev.map((p) =>
          p.id === product.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  return (
    <div style={{ fontFamily: "Arial, sans-serif", background: "#f4f4f4", minHeight: "100vh" }}>
      <header
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "15px 30px",
          background: "#007bff",
          color: "#fff",
          boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
        }}
      >
        <h1 style={{ cursor: "pointer", margin: 0 }} onClick={() => setView("products")}>
          Ecommerce Shop
        </h1>
        <CartIcon
          count={cart.reduce((s, i) => s + i.quantity, 0)}
          onClick={() => setView("checkout")}
        />
      </header>

      {view === "products" && <ProductList onAdd={addToCart} />}
      {view === "checkout" && (
        <CheckoutPage cart={cart} onBack={() => setView("products")} />
      )}
      {view === "success" && (
        <div style={{ textAlign: "center", padding: "50px" }}>
          <h2> Thank you — Payment Successful</h2>
        </div>
      )}
      {view === "cancel" && (
        <div style={{ textAlign: "center", padding: "50px" }}>
          <h2>Payment Cancelled</h2>
        </div>
      )}
    </div>
  );
}
