import { Link } from "react-router-dom";
import { useStore } from "../context/Store";
import { products } from "../data/products";
import css from "../styles/cart.css?inline";

const money = (n) => `$${n.toFixed(2)}`;

export default function Cart() {
  const { cart, changeQuantity, removeFromCart } = useStore();
  const items = cart.flatMap((c) => {
    const p = products.find((x) => x.id === c.id);
    return p ? [{ ...p, quantity: c.quantity }] : [];
  });
  const count = items.reduce((n, i) => n + i.quantity, 0);
  const subtotal = items.reduce((n, i) => n + i.price * i.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= 100 ? 0 : 10;
  const note = subtotal === 0 ? "Add products to your cart to see shipping details."
    : subtotal >= 100 ? "Congratulations! You have free shipping."
    : `Add ${money(100 - subtotal)} more to get free shipping.`;

  return (<>
    <style>{css}</style>
    <section className="cart-hero"><div className="container">
      <span>YOUR SHOPPING BAG</span><h1>Shopping Cart</h1><p>Review your items before completing your order.</p>
    </div></section>
    <section className="cart-section"><div className="container">
      <div className="breadcrumb"><Link to="/">Home</Link><i className="fa-solid fa-chevron-right" /><span>Shopping Cart</span></div>
      <div className="cart-layout">
        <div className="cart-main">
          <div className="cart-heading"><h2>Your Items</h2><span id="cartItemsCount">{count} {count === 1 ? "Item" : "Items"}</span></div>
          <div className="cart-items" id="cartItems">
            {items.map((p) => (
              <div className="cart-item" key={p.id}>
                <div className="cart-item-image"><img src={p.image} alt={p.name} /></div>
                <div className="cart-item-info">
                  <div className="cart-item-top">
                    <div><p className="cart-item-category">{p.category}</p><h3 className="cart-item-name">{p.name}</h3><p className="cart-item-price">{money(p.price)}</p></div>
                    <button className="remove-item-btn" onClick={() => removeFromCart(p.id)} aria-label="Remove product"><i className="fa-solid fa-trash" /></button>
                  </div>
                  <div className="cart-item-bottom">
                    <div className="quantity-control">
                      <button onClick={() => changeQuantity(p.id, -1)} aria-label="Decrease quantity">−</button>
                      <span>{p.quantity}</span>
                      <button onClick={() => changeQuantity(p.id, 1)} aria-label="Increase quantity">+</button>
                    </div>
                    <strong className="cart-item-total">{money(p.price * p.quantity)}</strong>
                  </div>
                </div>
              </div>
            ))}
          </div>
          {items.length === 0 && (
            <div className="empty-cart" id="emptyCart">
              <i className="fa-solid fa-cart-shopping" /><h3>Your Cart Is Empty</h3><p>Looks like you haven&apos;t added anything to your cart yet.</p>
              <Link to="/products" className="continue-shopping">Start Shopping <i className="fa-solid fa-arrow-right" /></Link>
            </div>
          )}
          <Link to="/products" className="back-to-shop"><i className="fa-solid fa-arrow-left" /> Continue Shopping</Link>
        </div>
        <aside className="cart-summary">
          <h2>Order Summary</h2>
          <div className="summary-row"><span>Subtotal</span><strong id="cartSubtotal">{money(subtotal)}</strong></div>
          <div className="summary-row"><span>Shipping</span><strong id="cartShipping">{shipping === 0 && subtotal > 0 ? "FREE" : money(shipping)}</strong></div>
          <div className="shipping-note" id="shippingNote">{note}</div>
          <div className="summary-divider" />
          <div className="summary-row total-row"><span>Total</span><strong id="cartTotal">{money(subtotal + shipping)}</strong></div>
          <Link to="/checkout" id="checkoutBtn" className={`checkout-btn ${items.length ? "" : "disabled"}`}>Proceed To Checkout <i className="fa-solid fa-arrow-right" /></Link>
          <div className="secure-checkout"><i className="fa-solid fa-lock" /> Secure Checkout</div>
          <div className="payment-methods">{["visa", "mastercard", "paypal"].map((n) => <i key={n} className={`fa-brands fa-cc-${n}`} />)}</div>
        </aside>
      </div>
    </div></section>
  </>);
}
