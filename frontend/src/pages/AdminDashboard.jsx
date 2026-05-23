import React, { useEffect, useState } from 'react';
import { api } from '../api/client.js';

export default function AdminDashboard() {
  const [stats, setStats] = useState(null);
  const [orders, setOrders] = useState([]);
  const [customers, setCustomers] = useState([]);
  const [foods, setFoods] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [foodForm, setFoodForm] = useState({
    name: '',
    description: '',
    category: 'Burgers',
    price: '',
    image: '',
    isFeatured: false,
    isAvailable: true
  });
  const [error, setError] = useState('');

  async function load() {
    try {
      const [statsRes, ordersRes, customersRes, foodsRes] = await Promise.all([
        api.get('/admin/stats'),
        api.get('/admin/orders'),
        api.get('/admin/customers'),
        api.get('/foods')
      ]);
      setStats(statsRes.data);
      setOrders(ordersRes.data);
      setCustomers(customersRes.data);
      setFoods(foodsRes.data);
    } catch (err) {
      setError(err.response?.data?.message || 'Admin data could not be loaded.');
    }
  }

  async function updateStatus(id, status) {
    await api.patch(`/admin/orders/${id}/status`, { status });
    load();
  }

  function editFood(food) {
    setEditingId(food._id);
    setFoodForm({
      name: food.name,
      description: food.description,
      category: food.category,
      price: food.price,
      image: food.image,
      isFeatured: food.isFeatured,
      isAvailable: food.isAvailable
    });
  }

  function resetFoodForm() {
    setEditingId(null);
    setFoodForm({ name: '', description: '', category: 'Burgers', price: '', image: '', isFeatured: false, isAvailable: true });
  }

  async function saveFood(event) {
    event.preventDefault();
    const payload = { ...foodForm, price: Number(foodForm.price) };
    if (editingId) await api.put(`/foods/${editingId}`, payload);
    else await api.post('/foods', payload);
    resetFoodForm();
    load();
  }

  async function deleteFood(id) {
    await api.delete(`/foods/${id}`);
    load();
  }

  useEffect(() => {
    load();
  }, []);

  return (
    <section className="section container">
      <span className="eyebrow">Admin</span>
      <h2>Restaurant Dashboard</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      {stats && (
        <div className="stats-grid">
          <div>Total Orders<strong>{stats.totalOrders}</strong></div>
          <div>Revenue<strong>Rs. {stats.revenue}</strong></div>
          <div>Customers<strong>{stats.customers}</strong></div>
          <div>Food Items<strong>{stats.foods}</strong></div>
        </div>
      )}
      <div className="admin-grid">
        <div className="panel">
          <h4>Orders</h4>
          <div className="table-responsive">
            <table className="table align-middle">
              <thead><tr><th>Order</th><th>Customer</th><th>Total</th><th>Status</th></tr></thead>
              <tbody>
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td>{order.orderNumber}</td>
                    <td>{order.customer.name}</td>
                    <td>Rs. {order.total}</td>
                    <td>
                      <select value={order.status} onChange={(e) => updateStatus(order._id, e.target.value)}>
                        <option value="placed">Placed</option>
                        <option value="confirmed">Confirmed</option>
                        <option value="preparing">Preparing</option>
                        <option value="out-for-delivery">Out for delivery</option>
                        <option value="delivered">Delivered</option>
                        <option value="cancelled">Cancelled</option>
                      </select>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
        <div className="panel">
          <h4>Customers</h4>
          {customers.map((customer) => <p key={customer._id}><strong>{customer.name}</strong><br />{customer.email}</p>)}
        </div>
      </div>
      <div className="admin-grid mt-3">
        <form className="panel" onSubmit={saveFood}>
          <h4>{editingId ? 'Edit Food Item' : 'Add Food Item'}</h4>
          <input required placeholder="Name" value={foodForm.name} onChange={(e) => setFoodForm({ ...foodForm, name: e.target.value })} />
          <textarea required rows="3" placeholder="Description" value={foodForm.description} onChange={(e) => setFoodForm({ ...foodForm, description: e.target.value })} />
          <select value={foodForm.category} onChange={(e) => setFoodForm({ ...foodForm, category: e.target.value })}>
            {['Burgers', 'Pizza', 'Fries', 'BBQ', 'Karahi', 'Biryani', 'Drinks', 'Desserts'].map((category) => <option key={category}>{category}</option>)}
          </select>
          <input required type="number" min="0" placeholder="Price" value={foodForm.price} onChange={(e) => setFoodForm({ ...foodForm, price: e.target.value })} />
          <input required placeholder="Image URL" value={foodForm.image} onChange={(e) => setFoodForm({ ...foodForm, image: e.target.value })} />
          <label className="check-row"><input type="checkbox" checked={foodForm.isFeatured} onChange={(e) => setFoodForm({ ...foodForm, isFeatured: e.target.checked })} /> Featured item</label>
          <label className="check-row"><input type="checkbox" checked={foodForm.isAvailable} onChange={(e) => setFoodForm({ ...foodForm, isAvailable: e.target.checked })} /> Available</label>
          <div className="d-flex gap-2">
            <button className="btn btn-brand">{editingId ? 'Update Item' : 'Add Item'}</button>
            {editingId && <button type="button" className="btn btn-outline-secondary" onClick={resetFoodForm}>Cancel</button>}
          </div>
        </form>
        <div className="panel">
          <h4>Menu Items</h4>
          <div className="admin-food-list">
            {foods.map((food) => (
              <div key={food._id} className="admin-food-row">
                <img src={food.image} alt={food.name} />
                <div>
                  <strong>{food.name}</strong>
                  <p>{food.category} | Rs. {food.price}</p>
                </div>
                <button className="btn btn-sm btn-outline-dark" onClick={() => editFood(food)}>Edit</button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => deleteFood(food._id)}>Delete</button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
