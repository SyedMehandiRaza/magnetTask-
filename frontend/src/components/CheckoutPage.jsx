import React, { useState } from "react";

export default function CheckoutPage({ cart, onBack }) {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleCheckout = async () => {
    if (!email) return alert("Please enter your email");

    setLoading(true);

    try {
      const res = await fetch("http://localhost:8080/create-checkout-session", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ items: cart, email }),
      });

      const data = await res.json();

      if (data.url) {
        window.location.href = data.url;
      } else {
        alert("Failed to create checkout session");
      }
    } catch (err) {
      console.error(err);
      alert("Error creating checkout session");
    } finally {
      setLoading(false);
    }
  };

  const total = cart.reduce((s, i) => s + i.price * i.quantity, 0);

  return (
    <div
      style={{
        maxWidth: 500,
        margin: "3rem auto",
        padding: "2rem",
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
        borderRadius: "10px",
        background: "#fff",
        fontFamily: "Arial, sans-serif",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "1.5rem" }}>
        Checkout
      </h2>

      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{
          padding: "0.75rem",
          width: "100%",
          marginBottom: "1rem",
          borderRadius: "5px",
          border: "1px solid #ccc",
          fontSize: "1rem",
        }}
      />

      <ul style={{ listStyle: "none", padding: 0, marginBottom: "1rem" }}>
        {cart.map((item) => (
          <li
            key={item.id}
            style={{
              display: "flex",
              justifyContent: "space-between",
              padding: "0.5rem 0",
              borderBottom: "1px solid #eee",
            }}
          >
            <span>
              {item.name} x {item.quantity}
            </span>
            <span>Rs.{item.price * item.quantity}</span>
          </li>
        ))}
      </ul>

      <h3 style={{ textAlign: "right", marginBottom: "1.5rem" }}>
        Total:Rs.{total}
      </h3>

      <button
        onClick={handleCheckout}
        disabled={loading || cart.length === 0}
        style={{
          width: "100%",
          padding: "0.75rem",
          fontSize: "1rem",
          cursor: "pointer",
          background: "#0070f3",
          color: "#fff",
          border: "none",
          borderRadius: "5px",
          marginBottom: "0.5rem",
          transition: "background 0.2s",
        }}
        onMouseOver={(e) => (e.target.style.background = "#005bb5")}
        onMouseOut={(e) => (e.target.style.background = "#0070f3")}
      >
        {loading ? "Processing..." : "Proceed to Checkout"}
      </button>

      <button
        onClick={onBack}
        style={{
          width: "100%",
          padding: "0.75rem",
          fontSize: "1rem",
          cursor: "pointer",
          background: "#e0e0e0",
          color: "#333",
          border: "none",
          borderRadius: "5px",
          transition: "background 0.2s",
        }}
        onMouseOver={(e) => (e.target.style.background = "#ccc")}
        onMouseOut={(e) => (e.target.style.background = "#e0e0e0")}
      >
        Back to Shop
      </button>
    </div>
  );
}
