import React from "react";
import { Link } from "react-router-dom";


export default function RestaurantCard({ r }) {
return (
<Link to={`/restaurant/${r.id}`}>
<div className="bg-white shadow rounded-xl overflow-hidden hover:scale-105 transition duration-300">
<img src={r.image} alt={r.name} className="w-full h-40 object-cover" />
<div className="p-4">
<h3 className="text-xl font-semibold">{r.name}</h3>
</div>
</div>
</Link>
);
}