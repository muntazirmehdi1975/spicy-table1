import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../api/client.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useCart } from '../context/CartContext.jsx';

export default function Checkout() {
  const { user } = useAuth();
  const { items, subtotal, deliveryFee, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [form, setForm] = useState({ name: user?.name || '', email: user?.email || '', phone: user?.phone || '', deliveryAddress: '', paymentMethod: 'cash-on-delivery' });
  const [message, setMessage] = useState('');

  async function placeOrder(event) {
    event.preventDefault();
    setMessage('Placing your order...');
    try {
      const payload = {
        customer: { name: form.name, email: form.email, phone: form.phone },
        deliveryAddress: form.deliveryAddress,
        paymentMethod: form.paymentMethod,
        items: items.map((item) => ({ foodId: item._id, quantity: item.quantity }))
      };
      const { data } = await api.post('/orders', payload);
      clearCart();
      navigate(`/tracking?order=${data.orderNumber}`);
    } catch (error) {
      setMessage(error.response?.data?.message || 'Could not place order.');
    }
  }

  return (
    <section className="section container checkout-layout">
      <form className="panel" onSubmit={placeOrder}>
        <span className="eyebrow">Checkout</span>
        <h2>Delivery details</h2>
        <input required placeholder="Full name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input required placeholder="Phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
        <textarea required rows="4" placeholder="Delivery address" value={form.deliveryAddress} onChange={(e) => setForm({ ...form, deliveryAddress: e.target.value })} />
        <select value={form.paymentMethod} onChange={(e) => setForm({ ...form, paymentMethod: e.target.value })}>
          <option value="cash-on-delivery">Cash on delivery</option>
          <option value="online">Online payment</option>
        </select>
        <button className="btn btn-brand" disabled={!items.length}>Place Order</button>
        {message && <p className="form-status">{message}</p>}
      </form>
      <aside className="summary panel">
        <h4>Order Summary</h4>
        {items.map((item) => <p key={item._id}><span>{item.name} x {item.quantity}</span><strong>Rs. {item.price * item.quantity}</strong></p>)}
        <hr />
        <p><span>Subtotal</span><strong>Rs. {subtotal}</strong></p>
        <p><span>Delivery</span><strong>Rs. {deliveryFee}</strong></p>
        <p><span>Total</span><strong>Rs. {total}</strong></p>
      </aside>
    </section>
  );
}
