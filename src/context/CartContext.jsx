import React, { createContext, useState } from "react";


export const CartContext = createContext();


export const CartProvider = ({ children }) => {
const [cart, setCart] = useState([]);


const addToCart = (item) => {
setCart((prev) => {
const existing = prev.find((x) => x.id === item.id);
if (existing) {
return prev.map((x) =>
x.id === item.id ? { ...x, qty: x.qty + 1 } : x
);
}
return [...prev, { ...item, qty: 1 }];
});
};


const updateQty = (id, qty) => {
setCart((prev) => prev.map((x) => (x.id === id ? { ...x, qty } : x)));
};


const totalPrice = cart.reduce((sum, item) => sum + item.price * item.qty, 0);


return (
<CartContext.Provider value={{ cart, addToCart, updateQty, totalPrice }}>
{children}
</CartContext.Provider>
);
};