import React from "react";
import { ShoppingCart } from "lucide-react"; // Lucide icon

export default function CartIcon({ count, onClick }) {
  return (
    <div style={{ position: "relative", cursor: "pointer" }} onClick={onClick}>
      <ShoppingCart size={30} color="#000" />
      {count > 0 && (
        <span
          style={{
            position: "absolute",
            top: "-8px",
            right: "-8px",
            background: "red",
            color: "white",
            borderRadius: "50%",
            padding: "2px 6px",
            fontSize: "0.7rem",
          }}
        >
          {count}
        </span>
      )}
    </div>
  );
}
