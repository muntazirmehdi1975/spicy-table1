import React from 'react';
import { Plus } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export default function FoodCard({ food }) {
  const { addToCart } = useCart();

  return (
    <article className="food-card">
      <img src={food.image} alt={food.name} />
      <div className="food-card-body">
        <span className="category-pill">{food.category}</span>
        <h5>{food.name}</h5>
        <p>{food.description}</p>
        <div className="d-flex justify-content-between align-items-center">
          <strong>Rs. {food.price}</strong>
          <button className="btn btn-brand btn-sm" onClick={() => addToCart(food)}>
            <Plus size={16} /> Add
          </button>
        </div>
      </div>
    </article>
  );
}
