import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { api } from '../api/client.js';

const steps = ['placed', 'confirmed', 'preparing', 'out-for-delivery', 'delivered'];

export default function Tracking() {
  const [params] = useSearchParams();
  const [orderNumber, setOrderNumber] = useState(params.get('order') || '');
  const [order, setOrder] = useState(null);
  const [error, setError] = useState('');

  async function track(event) {
    event?.preventDefault();
    if (!orderNumber) return;
    try {
      setError('');
      const { data } = await api.get(`/orders/track/${orderNumber}`);
      setOrder(data);
    } catch (_err) {
      setOrder(null);
      setError('Order not found. Please check the order number.');
    }
  }

  useEffect(() => {
    if (orderNumber) track();
  }, []);

  return (
    <section className="section container narrow">
      <span className="eyebrow">Order Tracking</span>
      <h2>Track your delivery</h2>
      <form className="track-form" onSubmit={track}>
        <input placeholder="Example: ST-20260523-123456" value={orderNumber} onChange={(e) => setOrderNumber(e.target.value)} />
        <button className="btn btn-brand">Track</button>
      </form>
      {error && <div className="alert alert-danger mt-3">{error}</div>}
      {order && (
        <div className="panel mt-4">
          <h4>{order.orderNumber}</h4>
          <p>Total: Rs. {order.total} | ETA: {order.estimatedDeliveryTime}</p>
          <div className="status-line">
            {steps.map((step) => <span key={step} className={steps.indexOf(step) <= steps.indexOf(order.status) ? 'done' : ''}>{step.replaceAll('-', ' ')}</span>)}
          </div>
        </div>
      )}
    </section>
  );
}
