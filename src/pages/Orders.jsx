import { Link, Navigate, useLocation, useSearchParams } from "react-router-dom";
import { useStore } from "../context/Store";
import { getOrders, formatDate, statusClass, money } from "../data/orders";
import myOrdersCss from "../styles/my-orders.css?inline";
import detailsCss from "../styles/order-details.css?inline";

const Hero = ({ cls, title, text }) => (
  <section className={cls}>
    <div className="container">
      <span className="orders-eyebrow">YOUR ACCOUNT</span>
      <h1>{title}</h1>
      <p>{text}</p>
    </div>
  </section>
);

const mine = (user) =>
  getOrders().filter(
    (o) => o.customer?.email?.toLowerCase() === user.email.toLowerCase()
  );

export function MyOrders() {
  const { user } = useStore();

  if (!user)
    return <Navigate to="/login" replace state={{ from: "/my-orders" }} />;

  const orders = mine(user).reverse();

  return (
    <>
      <style>{myOrdersCss}</style>
      <Hero
        cls="orders-hero"
        title="My Orders"
        text="Track your purchases and view your order history."
      />
      <section className="orders-section">
        <div className="container">
          <div className="orders-header">
            <div>
              <h2>Order History</h2>
              <p>View all your previous purchases.</p>
            </div>
            <span className="orders-count">
              {orders.length} {orders.length === 1 ? "Order" : "Orders"}
            </span>
          </div>

          <div className="orders-container">
            {orders.map((o) => (
              <div className="order-card" key={o.orderId}>
                <div className="order-card-header">
                  <div className="order-info">
                    <span className="order-id">Order ID: {o.orderId}</span>
                    <span className="order-date">
                      {formatDate(o.createdAt)}
                    </span>
                  </div>
                  <span className={`order-status ${statusClass(o.status)}`}>
                    {o.status || "Pending"}
                  </span>
                </div>

                <div className="order-products">
                  {o.products?.map((p) => (
                    <div className="order-product" key={p.id}>
                      <div className="order-product-image">
                        <img src={p.image} alt={p.name} />
                      </div>
                      <div className="order-product-info">
                        <h3>{p.name}</h3>
                        <p>Quantity: {p.quantity}</p>
                      </div>
                      <strong className="order-product-price">
                        {money(p.price * p.quantity)}
                      </strong>
                    </div>
                  ))}
                </div>

                <div className="order-card-footer">
                  <p className="order-payment">
                    Payment: <strong>{o.paymentMethod}</strong>
                  </p>
                  <div className="order-total">
                    <span>Total Amount</span>
                    <strong>{money(o.total)}</strong>
                  </div>
                  <Link
                    to={`/order-details?orderId=${encodeURIComponent(o.orderId)}`}
                    className="view-order-btn"
                  >
                    View Details <i className="fa-solid fa-arrow-right" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          {!orders.length && (
            <div className="empty-orders">
              <div className="empty-orders-icon">
                <i className="fa-solid fa-box-open" />
              </div>
              <h3>No Orders Yet</h3>
              <p>
                You haven&apos;t placed any orders yet. Start shopping to see
                your orders here.
              </p>
              <Link to="/products" className="shop-now-btn">
                Start Shopping <i className="fa-solid fa-arrow-right" />
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}

const steps = [
  ["Order Placed", "Your order has been received.", "fa-box"],
  ["Processing", "Your order is being prepared.", "fa-box-open"],
  ["Delivered", "Your order has been delivered.", "fa-house"],
];

export function OrderDetails() {
  const { user } = useStore();
  const { pathname, search } = useLocation();
  const [params] = useSearchParams();

  if (!user)
    return <Navigate to="/login" replace state={{ from: pathname + search }} />;

  const o = mine(user).find((x) => x.orderId === params.get("orderId"));
  const status = statusClass(o?.status);
  const active = ["pending", "processing", "delivered"].indexOf(status);
  const c = o?.customer;

  return (
    <>
      <style>{detailsCss}</style>
      <Hero
        cls="order-details-hero"
        title="Order Details"
        text="View your order information and track its progress."
      />

      <section className="order-details-section">
        <div className="container">
          <div className="order-details-breadcrumb">
            <Link to="/">Home</Link>
            <i className="fa-solid fa-chevron-right" />
            <Link to="/my-orders">My Orders</Link>
            <i className="fa-solid fa-chevron-right" />
            <span>Order Details</span>
          </div>

          {!o ? (
            <div
              className="order-not-found"
              style={{ display: "block" }}
            >
              <div className="not-found-icon">
                <i className="fa-solid fa-circle-exclamation" />
              </div>
              <h2>Order Not Found</h2>
              <p>
                We couldn&apos;t find this order or you don&apos;t have
                permission to view it.
              </p>
              <Link to="/my-orders" className="back-orders-btn">
                <i className="fa-solid fa-arrow-left" /> Back To My Orders
              </Link>
            </div>
          ) : (
            <div id="orderDetailsContainer">
              <div className="details-order-header">
                <div className="details-order-info">
                  <span>Order Number</span>
                  <h2>{o.orderId}</h2>
                  <p>Placed on {formatDate(o.createdAt)}</p>
                </div>
                <span className={`details-status ${status}`}>
                  {o.status}
                </span>
              </div>

              <div className="tracking-card">
                <div className="details-section-title">
                  <h3>Order Tracking</h3>
                  <p>Follow your order progress.</p>
                </div>

                <div className="tracking-steps">
                  {status === "cancelled" ? (
                    <div className="tracking-cancelled">
                      <i className="fa-solid fa-circle-xmark" />
                      <p>This order has been cancelled.</p>
                    </div>
                  ) : (
                    steps.map(([title, text, icon], i) => (
                      <div
                        key={title}
                        className={`tracking-step ${
                          i < active
                            ? "completed"
                            : i === active
                              ? "active"
                              : ""
                        }`}
                      >
                        <div className="tracking-icon">
                          <i
                            className={`fa-solid ${i < active ? "fa-check" : icon}`}
                          />
                        </div>
                        <div className="tracking-step-info">
                          <h4>{title}</h4>
                          <p>{text}</p>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              <div className="order-details-grid">
                <div className="details-products-card">
                  <div className="details-section-title">
                    <h3>Ordered Products</h3>
                    <p>{o.products.length} product(s)</p>
                  </div>

                  <div className="details-products-list">
                    {o.products.map((p) => (
                      <div className="details-product" key={p.id}>
                        <img src={p.image} alt={p.name} />
                        <div className="details-product-info">
                          <h4>{p.name}</h4>
                          <p>Quantity: {p.quantity}</p>
                        </div>
                        <strong>{money(p.price * p.quantity)}</strong>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="details-information-card">
                  <div className="details-section-title">
                    <h3>Delivery Information</h3>
                  </div>

                  {[
                    ["Full Name", `${c.firstName} ${c.lastName}`],
                    ["Email Address", c.email],
                    ["Phone Number", c.phone],
                    ["Address", c.address],
                    ["City", c.city],
                    ["Postal Code", c.postalCode],
                    ["Payment Method", o.paymentMethod],
                  ].map(([label, v]) => (
                    <div className="information-group" key={label}>
                      <span>{label}</span>
                      <strong>{v}</strong>
                    </div>
                  ))}
                </div>
              </div>

              <div className="details-summary-card">
                <div className="details-section-title">
                  <h3>Order Summary</h3>
                </div>
                <div className="summary-row">
                  <span>Subtotal</span>
                  <strong>{money(o.subtotal)}</strong>
                </div>
                <div className="summary-row">
                  <span>Shipping</span>
                  <strong>
                    {Number(o.shipping) ? money(o.shipping) : "Free"}
                  </strong>
                </div>
                <div className="summary-divider" />
                <div className="summary-row summary-total">
                  <span>Total</span>
                  <strong>{money(o.total)}</strong>
                </div>
              </div>

              <Link to="/my-orders" className="back-orders-btn">
                <i className="fa-solid fa-arrow-left" /> Back To My Orders
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
