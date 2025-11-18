import React from "react";
import restaurants from "../data/restaurants.json";
import RestaurantCard from "../components/RestaurantCard";


export default function Home() {
return (
<div className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6">
{restaurants.map((r) => (
<RestaurantCard key={r.id} r={r} />
))}
</div>
);
}