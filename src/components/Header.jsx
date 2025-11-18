import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { CartContext } from "../context/CartContext";

export default function Header() {
  const { cart } = useContext(CartContext);

  // Total items in cart
  const cartCount = cart.reduce((sum, item) => sum + item.qty, 0);

  return (
    <div className="bg-white shadow p-4 flex justify-between items-center">
      <Link to="/" className="text-2xl font-bold">
        Food Delivery
      </Link>

      <Link to="/cart" className="relative">
        <span className="text-xl">🛒</span>

        {cartCount > 0 && (
          <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            {cartCount}
          </span>
        )}
      </Link>
    </div>
  );
}
