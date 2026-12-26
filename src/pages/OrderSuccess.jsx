import { Link } from "react-router-dom";
import { getOrders, formatDate, money } from "../data/orders";
import css from "../styles/order-success.css?inline";

export default function OrderSuccess() {
  const o = getOrders().at(-1);
  return (
    <section className="success-section">
      <style>{css}</style>
      <div className="container">
        <div className="success-card">
          <div className="success-icon">
            <i className={`fa-solid ${o ? "fa-check" : "fa-circle-exclamation"}`} />
          </div>
          {o ? (
            <>
              <span className="success-eyebrow">ORDER CONFIRMED</span>
              <h1>Thank You For Your Order!</h1>
              <p className="success-description">
                Your order has been placed successfully. We appreciate your trust in LUXORA.
              </p>
              <div className="order-details">
                {[
                  ["Order Number", o.orderId],
                  ["Order Date", formatDate(o.createdAt)],
                  ["Payment Method", o.paymentMethod],
                  ["Total Paid", money(o.total)],
                ].map(([label, v], i) => (
                  <div
                    className={`order-detail-row ${i === 3 ? "total-detail" : ""}`}
                    key={label}
                  >
                    <span>{label}</span>
                    <strong>{v}</strong>
                  </div>
                ))}
              </div>
              <div className="success-note">
                <i className="fa-solid fa-envelope" />
                <p>
                  Your order details have been saved successfully. Thank you for shopping with us!
                </p>
              </div>
            </>
          ) : (
            <>
              <h1>No Order Found</h1>
              <p className="success-description">
                We couldn&apos;t find an order to display.
              </p>
            </>
          )}
          <div className="success-actions">
            <Link to="/products" className="continue-shopping-btn">
              {o ? "Continue" : "Start"} Shopping{" "}
              <i className="fa-solid fa-arrow-right" />
            </Link>
            {o && (
              <Link to="/" className="home-btn">
                Back To Home
              </Link>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
