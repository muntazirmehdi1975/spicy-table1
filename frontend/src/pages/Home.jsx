import React from 'react';
import { Link } from 'react-router-dom';
import { Clock, MapPin, Star } from 'lucide-react';
import Menu from './Menu.jsx';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Fresh Desi and Fast Food</span>
            <h1>Spice Table</h1>
            <p>Order smoky BBQ, rich karahi, biryani, burgers, pizza, desserts, and chilled drinks from one clean, quick restaurant experience.</p>
            <div className="d-flex flex-wrap gap-3">
              <Link to="/menu" className="btn btn-brand btn-lg">Order Now</Link>
              <Link to="/tracking" className="btn btn-light btn-lg">Track Order</Link>
            </div>
          </div>
          <div className="hero-photo" aria-hidden="true" />
        </div>
      </section>

      <section className="container info-strip">
        <div><Star /> 4.8 customer rating</div>
        <div><Clock /> 35-45 min delivery</div>
        <div><MapPin /> Serving Lahore city</div>
      </section>

      <Menu featuredOnly />
    </>
  );
}
