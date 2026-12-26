import { Link, Navigate, useNavigate } from "react-router-dom";
import { useStore } from "../context/Store";
import { products } from "../data/products";
import css from "../styles/checkout.css?inline";

const money = (n) => `$${n.toFixed(2)}`;
const fields = [
  ["firstName", "First Name", "Enter your first name"],
  ["lastName", "Last Name", "Enter your last name"],
  ["email", "Email Address", "example@email.com", "email"],
  ["phone", "Phone Number", "Enter your phone number", "tel"],
  ["address", "Street Address", "Enter your street address"],
  ["city", "City", "Enter your city"],
  ["postalCode", "Postal Code", "Enter postal code"],
];
const methods = [
  ["Cash on Delivery", "fa-solid fa-money-bill-wave", "Pay when your order arrives."],
  ["Credit Card", "fa-regular fa-credit-card", "Card payment option."],
];

export default function Checkout() {
  const { user, cart, clearCart } = useStore();
  const navigate = useNavigate();
  if (!user) return <Navigate to="/login" replace state={{ from: "/checkout" }} />;

  const [first, ...rest] = (user.name || "").trim().split(/\s+/);
  const defaults = { firstName: first, lastName: rest.join(" "), email: user.email };
  const items = cart.flatMap((c) => {
    const p = products.find((x) => x.id === c.id);
    return p ? [{ ...p, quantity: c.quantity }] : [];
  });
  const subtotal = items.reduce((n, i) => n + i.price * i.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 10;

  const submit = (e) => {
    e.preventDefault();
    const { paymentMethod, ...customer } = Object.fromEntries(new FormData(e.target));
    const order = {
      orderId: `LUX-${Date.now()}`, customer, paymentMethod,
      products: items.map(({ id, name, price, quantity, image }) => ({ id, name, price, quantity, image })),
      subtotal, shipping, total: subtotal + shipping, status: "Pending", createdAt: new Date().toISOString(),
    };
    const orders = JSON.parse(localStorage.getItem("luxoraOrders")) || [];
    localStorage.setItem("luxoraOrders", JSON.stringify([...orders, order]));
    clearCart();
    navigate("/order-success");
  };

  return (<>
    <style>{css}</style>
    <section className="checkout-hero"><div className="container"><span>ALMOST THERE</span><h1>Checkout</h1><p>Complete your information and place your order.</p></div></section>
    <section className="checkout-section"><div className="container">
      <div className="breadcrumb"><Link to="/">Home</Link><i className="fa-solid fa-chevron-right" /><Link to="/cart">Shopping Cart</Link><i className="fa-solid fa-chevron-right" /><span>Checkout</span></div>
      <div className="checkout-layout">
        <div className="checkout-main">
          <div className="checkout-heading"><h2>Shipping Information</h2><p>Please enter your delivery details.</p></div>
          <form onSubmit={submit} id="checkoutForm">
            <div className="checkout-form-grid">
              {fields.map(([name, label, placeholder, type = "text"]) => (
                <div key={name} className={`form-group ${name === "address" ? "full-width" : ""}`}>
                  <label htmlFor={name}>{label}</label>
                  <input id={name} name={name} type={type} placeholder={placeholder} defaultValue={defaults[name]} required />
                </div>
              ))}
            </div>
            <div className="payment-section">
              <h2>Payment Method</h2><p>Choose how you want to pay.</p>
              {methods.map(([value, icon, text], i) => (
                <label className="payment-option" key={value}>
                  <input type="radio" name="paymentMethod" value={value} defaultChecked={i === 0} />
                  <span className="payment-option-content"><i className={icon} /><span><strong>{value}</strong><small>{text}</small></span></span>
                </label>
              ))}
            </div>
            <button type="submit" className="place-order-btn" disabled={!items.length}>Place Order <i className="fa-solid fa-arrow-right" /></button>
          </form>
        </div>
        <aside className="checkout-summary">
          <h2>Your Order</h2>
          <div id="checkoutItems">
            {items.length === 0 && <p className="checkout-empty">Your cart is empty. <Link to="/products">Start Shopping</Link></p>}
            {items.map((p) => (
              <div className="checkout-item" key={p.id}>
                <img src={p.image} alt={p.name} />
                <div className="checkout-item-info"><h4>{p.name}</h4><span>Quantity: {p.quantity}</span></div>
                <strong className="checkout-item-price">{money(p.price * p.quantity)}</strong>
              </div>
            ))}
          </div>
          <div className="summary-divider" />
          <div className="summary-row"><span>Subtotal</span><strong>{money(subtotal)}</strong></div>
          <div className="summary-row"><span>Shipping</span><strong>{shipping === 0 && subtotal > 0 ? "FREE" : money(shipping)}</strong></div>
          <div className="summary-divider" />
          <div className="summary-row total-row"><span>Total</span><strong>{money(subtotal + shipping)}</strong></div>
          <Link to="/cart" className="back-to-cart"><i className="fa-solid fa-arrow-left" /> Back To Cart</Link>
        </aside>
      </div>
    </div></section>
  </>);
}
