import React from 'react';
import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';

export default function Cart() {
  const { items, updateQuantity, removeFromCart, subtotal, deliveryFee, total } = useCart();

  return (
    <section className="section container">
      <div className="section-heading"><span className="eyebrow">Cart</span><h2>Your order</h2></div>
      {items.length === 0 ? (
        <div className="empty-state">
          <h4>Your cart is empty</h4>
          <Link className="btn btn-brand" to="/menu">Browse Menu</Link>
        </div>
      ) : (
        <div className="cart-layout">
          <div className="cart-list">
            {items.map((item) => (
              <div className="cart-item" key={item._id}>
                <img src={item.image} alt={item.name} />
                <div>
                  <h5>{item.name}</h5>
                  <p>Rs. {item.price}</p>
                </div>
                <div className="qty-control">
                  <button onClick={() => updateQuantity(item._id, item.quantity - 1)}><Minus size={15} /></button>
                  <span>{item.quantity}</span>
                  <button onClick={() => updateQuantity(item._id, item.quantity + 1)}><Plus size={15} /></button>
                </div>
                <button className="icon-danger" onClick={() => removeFromCart(item._id)} aria-label="Remove"><Trash2 size={18} /></button>
              </div>
            ))}
          </div>
          <aside className="summary panel">
            <h4>Bill Summary</h4>
            <p><span>Subtotal</span><strong>Rs. {subtotal}</strong></p>
            <p><span>Delivery</span><strong>Rs. {deliveryFee}</strong></p>
            <hr />
            <p><span>Total</span><strong>Rs. {total}</strong></p>
            <Link className="btn btn-brand w-100" to="/checkout">Checkout</Link>
          </aside>
        </div>
      )}
    </section>
  );
}
