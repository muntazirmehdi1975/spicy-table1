import React, { useState } from 'react';
import { api } from '../api/client.js';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('');

  async function submit(event) {
    event.preventDefault();
    setStatus('Sending...');
    try {
      await api.post('/contact', form);
      setForm({ name: '', email: '', subject: '', message: '' });
      setStatus('Message sent. We will get back to you soon.');
    } catch (_error) {
      setStatus('Could not send message right now. Please try again.');
    }
  }

  return (
    <section className="section container contact-layout">
      <div>
        <span className="eyebrow">Contact</span>
        <h2>Questions, catering, or feedback?</h2>
        <p>Send a message to the restaurant team. We usually respond the same day.</p>
        <div className="contact-box">
          <strong>Spice Table Lahore</strong>
          <p>Gulberg Main Boulevard<br />+92 300 1234567<br />hello@spicetable.pk</p>
        </div>
      </div>
      <form className="panel" onSubmit={submit}>
        <input required placeholder="Name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
        <input required type="email" placeholder="Email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
        <input required placeholder="Subject" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} />
        <textarea required rows="5" placeholder="Message" value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
        <button className="btn btn-brand">Send Message</button>
        {status && <p className="form-status">{status}</p>}
      </form>
    </section>
  );
}
