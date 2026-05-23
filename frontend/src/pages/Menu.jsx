import React, { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { api } from '../api/client.js';
import FoodCard from '../components/FoodCard.jsx';
import Loader from '../components/Loader.jsx';

const categories = ['All', 'Burgers', 'Pizza', 'Fries', 'BBQ', 'Karahi', 'Biryani', 'Drinks', 'Desserts'];

const fallbackFoods = [
  { _id: 'local-1', name: 'Chicken Biryani', category: 'Biryani', price: 520, description: 'Aromatic rice layered with tender chicken and spices.', image: 'https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=900&q=80', isFeatured: true },
  { _id: 'local-2', name: 'Mutton Karahi', category: 'Karahi', price: 2290, description: 'Tomato-rich karahi cooked with green chilies and ginger.', image: 'https://images.unsplash.com/photo-1585937421612-70a008356fbe?auto=format&fit=crop&w=900&q=80', isFeatured: true },
  { _id: 'local-3', name: 'Classic Beef Burger', category: 'Burgers', price: 690, description: 'Beef patty, cheese, crisp lettuce, and house sauce.', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=900&q=80', isFeatured: true },
  { _id: 'local-4', name: 'Chicken Fajita Pizza', category: 'Pizza', price: 1390, description: 'Fajita chicken, peppers, onion, and melted mozzarella.', image: 'https://images.unsplash.com/photo-1604382355076-af4b0eb60143?auto=format&fit=crop&w=900&q=80', isFeatured: true },
  { _id: 'local-5', name: 'Loaded Masala Fries', category: 'Fries', price: 430, description: 'Crispy fries with masala, cheese sauce, and jalapenos.', image: 'https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=900&q=80', isFeatured: false },
  { _id: 'local-6', name: 'Mint Margarita', category: 'Drinks', price: 260, description: 'Chilled lemon mint cooler served over crushed ice.', image: 'https://images.unsplash.com/photo-1621263764928-df1444c5e859?auto=format&fit=crop&w=900&q=80', isFeatured: false }
];

export default function Menu({ featuredOnly = false }) {
  const [foods, setFoods] = useState([]);
  const [category, setCategory] = useState('All');
  const [search, setSearch] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    async function loadFoods() {
      try {
        setLoading(true);
        const { data } = await api.get('/foods', { params: featuredOnly ? { featured: true } : {} });
        setFoods(data.length ? data : fallbackFoods);
      } catch (_err) {
        setFoods(fallbackFoods);
        setError('Showing sample menu until the server is connected.');
      } finally {
        setLoading(false);
      }
    }
    loadFoods();
  }, [featuredOnly]);

  const visibleFoods = useMemo(() => {
    return foods.filter((food) => {
      const matchesCategory = category === 'All' || food.category === category;
      const term = search.toLowerCase();
      const matchesSearch = food.name.toLowerCase().includes(term) || food.description.toLowerCase().includes(term);
      const matchesFeatured = !featuredOnly || food.isFeatured;
      return matchesCategory && matchesSearch && matchesFeatured;
    });
  }, [foods, category, search, featuredOnly]);

  return (
    <section className="section container">
      <div className="section-heading">
        <span className="eyebrow">{featuredOnly ? 'Popular Picks' : 'Full Menu'}</span>
        <h2>{featuredOnly ? 'Customer favorites' : 'Choose your next meal'}</h2>
      </div>

      {!featuredOnly && (
        <div className="menu-tools">
          <div className="search-box">
            <Search size={18} />
            <input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search biryani, burger, pizza..." />
          </div>
          <div className="category-row">
            {categories.map((item) => (
              <button key={item} className={`chip ${category === item ? 'active' : ''}`} onClick={() => setCategory(item)}>{item}</button>
            ))}
          </div>
        </div>
      )}

      {error && <div className="alert alert-warning">{error}</div>}
      {loading ? <Loader /> : <div className="food-grid">{visibleFoods.map((food) => <FoodCard key={food._id} food={food} />)}</div>}
    </section>
  );
}
