import { useEffect, useState } from "react";
import { Link, NavLink, Outlet, useLocation } from "react-router-dom";
import { useStore } from "../context/Store";

const Logo = () => <Link to="/" className="logo">LUXORA<span>.</span></Link>;
const Column = ({ title, links }) => (
  <div className="footer-column"><h3>{title}</h3>
    {links.map(([label, to]) => <Link key={label} to={to}>{label}</Link>)}
  </div>
);

export default function Layout() {
  const { cart, wishlist, user, logout } = useStore();
  const [open, setOpen] = useState(false);
  const { pathname, hash } = useLocation();
  const count = cart.reduce((n, i) => n + i.quantity, 0);

  useEffect(() => {
    setOpen(false);
    if (hash) document.querySelector(hash)?.scrollIntoView({ behavior: "smooth" });
    else window.scrollTo(0, 0);
  }, [pathname, hash]);

  return (<>
    <div className="announcement">Free shipping on orders over $100</div>
    <header className="header"><nav className="navbar container">
      <Logo />
      <ul className={`nav-links ${open ? "show" : ""}`}>
        <li><NavLink to="/" end>Home</NavLink></li>
        <li><NavLink to="/products">Shop</NavLink></li>
        <li><Link to="/#categories">Categories</Link></li>
        <li><Link to="/#featured">Featured</Link></li>
        <li><NavLink to="/my-orders">My Orders</NavLink></li>
      </ul>
      <div className="nav-actions">
        <Link to="/products" className="icon-btn" aria-label="Search"><i className="fa-solid fa-magnifying-glass" /></Link>
        <Link to="/wishlist" className="icon-btn" aria-label="Wishlist"><i className="fa-regular fa-heart" /><span className="counter">{wishlist.length}</span></Link>
        <Link to="/cart" className="icon-btn" aria-label="Cart"><i className="fa-solid fa-bag-shopping" /><span className="counter cart-count">{count}</span></Link>
        {user
          ? <Link to="/" className="logout-btn" onClick={logout}>Logout</Link>
          : <Link to="/login" className="login-btn">Login</Link>}
        <button className="menu-toggle" aria-label="Open menu" onClick={() => setOpen(!open)}>
          <i className={`fa-solid ${open ? "fa-xmark" : "fa-bars"}`} />
        </button>
      </div>
    </nav></header>
    <main><Outlet /></main>
    <footer className="footer">
      <div className="container footer-content">
        <div className="footer-brand">
          <Logo />
          <p>Discover premium products and enjoy a better shopping experience with LUXORA.</p>
          <div className="social-links">
            {["instagram", "facebook", "x-twitter"].map((n) => <a key={n} href="#" aria-label={n}><i className={`fa-brands fa-${n}`} /></a>)}
          </div>
        </div>
        <Column title="Quick Links" links={[["Home", "/"], ["Shop", "/products"], ["Categories", "/#categories"]]} />
        <Column title="Customer Service" links={[["Contact Us", "#"], ["Shipping Policy", "#"], ["Returns & Refunds", "#"]]} />
        <Column title="My Account" links={[["Login", "/login"], ["Register", "/signup"], ["My Cart", "/cart"]]} />
      </div>
      <div className="footer-bottom"><p>© 2026 LUXORA. All rights reserved.</p></div>
    </footer>
  </>);
}
