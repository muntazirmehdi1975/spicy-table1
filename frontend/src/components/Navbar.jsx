import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, ShoppingCart, UserRound } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export default function Navbar() {
  const { items } = useCart();
  const { user, logout, isAdmin } = useAuth();
  const count = items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <nav className="navbar navbar-expand-lg sticky-top bg-white border-bottom">
      <div className="container">
        <Link className="navbar-brand fw-bold brand" to="/">Spice Table</Link>
        <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#nav"><Menu size={22} /></button>
        <div className="collapse navbar-collapse" id="nav">
          <div className="navbar-nav mx-auto">
            <NavLink className="nav-link" to="/">Home</NavLink>
            <NavLink className="nav-link" to="/menu">Menu</NavLink>
            <NavLink className="nav-link" to="/about">About</NavLink>
            <NavLink className="nav-link" to="/contact">Contact</NavLink>
            <NavLink className="nav-link" to="/tracking">Track Order</NavLink>
            {isAdmin && <NavLink className="nav-link" to="/admin">Admin</NavLink>}
          </div>
          <div className="d-flex gap-2 align-items-center">
            <Link className="btn btn-outline-dark position-relative" to="/cart" aria-label="Cart">
              <ShoppingCart size={18} />
              {count > 0 && <span className="cart-badge">{count}</span>}
            </Link>
            {user ? (
              <button className="btn btn-brand-outline" onClick={logout}>{user.name}</button>
            ) : (
              <Link className="btn btn-brand" to="/login"><UserRound size={17} /> Login</Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
