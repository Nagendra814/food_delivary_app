import React from "react";
import { useParams } from "react-router-dom";
import restaurants from "../data/restaurants.json";
import MenuItem from "../components/MenuItem";


export default function RestaurantMenu() {
const { id } = useParams();
const restaurant = restaurants.find((r) => r.id === Number(id));


return (
<div className="p-6">
<h1 className="text-3xl font-bold mb-4">{restaurant.name}</h1>
<div className="grid gap-4">
{restaurant.menu.map((item) => (
<MenuItem key={item.id} item={item} />
))}
</div>
</div>
);
}