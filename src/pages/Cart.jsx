import React, { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";

export default function Cart() {
  const { cart, updateQty, totalPrice } = useContext(CartContext);

  const [processing, setProcessing] = useState(false);
  const [showDialog, setShowDialog] = useState(false);

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">Your Cart</h1>

      {cart.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <div className="grid gap-4">

          {/* Cart Items */}
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white p-4 rounded-xl shadow flex items-center justify-between gap-4"
            >
              {/* Image + Text */}
              <div className="flex items-center gap-4">
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded-lg"
                />

                <div>
                  <h3 className="text-lg font-semibold">{item.name}</h3>
                  <p className="text-gray-700">₹{item.price}</p>
                </div>
              </div>

              {/* Quantity Input */}
              <input
                type="number"
                min="1"
                value={item.qty}
                onChange={(e) => updateQty(item.id, Number(e.target.value))}
                className="w-16 p-2 border rounded"
              />
            </div>
          ))}

          {/* Total Price */}
          <div className="text-xl font-bold mt-4">Total: ₹{totalPrice}</div>

          {/* Checkout Button */}
          <button
            onClick={() => {
              setProcessing(true);
              setTimeout(() => {
                setProcessing(false);
                setShowDialog(true);
              }, 2000);
            }}
            className="px-6 py-3 bg-green-500 text-white rounded-xl mt-4"
            disabled={processing}
          >
            {processing ? "Processing..." : "Checkout"}
          </button>
        </div>
      )}

      {/* Payment Success Dialog */}
      {showDialog && (
        <div className="fixed inset-0 flex items-center justify-center bg-black/40 z-50">
          <div className="bg-white p-6 rounded-xl shadow-lg w-80 text-center animate-fadeIn">
            <h2 className="text-2xl font-bold mb-3">🎉 Payment Successful!</h2>
            <p className="text-gray-700 mb-4">
              Your order has been placed successfully.
            </p>

            <button
              onClick={() => setShowDialog(false)}
              className="px-4 py-2 bg-blue-600 text-white rounded-lg"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
