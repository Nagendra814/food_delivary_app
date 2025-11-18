import React, { useContext } from "react";
import { CartContext } from "../context/CartContext";

export default function MenuItem({ item }) {
  const { addToCart } = useContext(CartContext);

  return (
    <div className="bg-white p-4 rounded-xl shadow flex items-center gap-4">
      
      {/* Dish Image */}
      <img
        src={item.image}
        alt={item.name}
        className="w-24 h-24 object-cover rounded-lg"
      />

      {/* Dish Details */}
      <div className="flex-1">
        <h3 className="text-lg font-semibold">{item.name}</h3>
        <p className="text-gray-700">₹{item.price}</p>
      </div>

      {/* Add Button */}
      <button
        onClick={() => addToCart(item)}
        className="px-4 py-2 bg-green-500 text-white rounded-xl"
      >
        Add
      </button>
    </div>
  );
}
