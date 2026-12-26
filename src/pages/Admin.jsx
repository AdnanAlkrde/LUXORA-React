import { Fragment, useState } from "react";
import { Link } from "react-router-dom";
import { getOrders, formatDate, statusClass, money } from "../data/orders";
import css from "../styles/admin.css?inline";

const statuses = ["Pending", "Processing", "Delivered", "Cancelled"];
const name = (o) => `${o.customer?.firstName || ""} ${o.customer?.lastName || ""}`.trim();

export default function Admin() {
  const [orders, setOrders] = useState(getOrders);
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const [openId, setOpenId] = useState(null);
  const q = search.trim().toLowerCase();
  const list = orders.filter((o) =>
    (String(o.orderId).toLowerCase().includes(q) || name(o).toLowerCase().includes(q)) &&
    (filter === "all" || statusClass(o.status) === filter)).reverse();
  const by = (s) => orders.filter((o) => statusClass(o.status) === s).length;
  const revenue = orders.filter((o) => statusClass(o.status) !== "cancelled").reduce((n, o) => n + Number(o.total || 0), 0);
  const setStatus = (id, status) => {
    const next = orders.map((o) => (o.orderId === id ? { ...o, status } : o));
    localStorage.setItem("luxoraOrders", JSON.stringify(next));
    setOrders(next);
  };

  return (
    <div className="admin-layout"><style>{css}</style>
      <aside className="admin-sidebar">
        <Link to="/" className="admin-logo">LUXORA</Link>
        <div className="admin-profile"><div className="admin-avatar"><i className="fa-solid fa-user-shield" /></div><div><h3>Administrator</h3><p>Store Manager</p></div></div>
        <nav className="admin-navigation">
          <a href="#dashboard" className="active"><i className="fa-solid fa-chart-pie" /> Dashboard</a>
          <a href="#ordersSection"><i className="fa-solid fa-box" /> Orders</a>
          <Link to="/"><i className="fa-solid fa-store" /> Visit Store</Link>
        </nav>
        <div className="admin-sidebar-bottom"><Link to="/"><i className="fa-solid fa-arrow-left" /> Back To Website</Link></div>
      </aside>
      <main className="admin-main" id="dashboard">
        <div className="admin-topbar">
          <div><h1>Dashboard</h1><p>Welcome back! Here&apos;s what&apos;s happening with your store.</p></div>
          <Link to="/" className="view-store-btn"><i className="fa-solid fa-store" /> Visit Store</Link>
        </div>
        <section className="admin-stats">
          {[["Total Orders", orders.length, "purple", "fa-box"], ["Total Revenue", money(revenue), "green", "fa-dollar-sign"], ["Pending Orders", by("pending"), "orange", "fa-clock"], ["Delivered Orders", by("delivered"), "blue", "fa-check-circle"]].map(([label, value, color, icon]) => (
            <div className="stat-card" key={label}><div><p>{label}</p><div className={`stat-icon ${color}`}><i className={`fa-solid ${icon}`} /></div></div><h2>{value}</h2></div>
          ))}
        </section>
        <section className="admin-orders-section" id="ordersSection">
          <div className="admin-section-header"><h2>Recent Orders</h2><span>{list.length} {list.length === 1 ? "Order" : "Orders"}</span></div>
          <div className="admin-filters">
            <div className="admin-search-box"><i className="fa-solid fa-magnifying-glass" /><input id="adminSearch" placeholder="Search by order ID or customer name..." value={search} onChange={(e) => setSearch(e.target.value)} /></div>
            <select className="admin-filter-select" value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option value="all">All Orders</option>
              {statuses.map((s) => <option key={s} value={s.toLowerCase()}>{s}</option>)}
            </select>
          </div>
          {list.length ? (
            <div className="admin-table-wrapper"><table className="admin-table" id="adminOrdersTable">
              <thead><tr>{["Order ID", "Customer", "Date", "Payment", "Total", "Status", "Actions"].map((h) => <th key={h}>{h}</th>)}</tr></thead>
              <tbody>{list.map((o) => (
                <Fragment key={o.orderId}>
                  <tr>
                    <td><strong>{o.orderId}</strong></td><td>{name(o) || "Unknown Customer"}</td><td>{formatDate(o.createdAt, "short")}</td><td>{o.paymentMethod}</td><td><strong>{money(o.total)}</strong></td>
                    <td><select className="admin-status-select" aria-label="Change order status" value={statuses.find((s) => s.toLowerCase() === statusClass(o.status))} onChange={(e) => setStatus(o.orderId, e.target.value)}>{statuses.map((s) => <option key={s}>{s}</option>)}</select></td>
                    <td><button type="button" className="admin-details-btn" onClick={() => setOpenId(openId === o.orderId ? null : o.orderId)}><i className="fa-solid fa-eye" /> Details</button></td>
                  </tr>
                  {openId === o.orderId && (
                    <tr className="admin-details-row"><td colSpan="7"><div className="admin-order-details">
                      <div className="admin-detail-grid">
                        {[["Customer", name(o)], ["Email", o.customer?.email], ["Phone", o.customer?.phone], ["Address", `${o.customer?.address}, ${o.customer?.city} ${o.customer?.postalCode}`]].map(([l, v]) => <div key={l}><span>{l}</span><strong>{v || "N/A"}</strong></div>)}
                      </div>
                      <h4>Ordered Products</h4>
                      <div className="admin-detail-products">{o.products?.map((p) => <div className="admin-detail-product" key={p.id}><div><strong>{p.name}</strong><p>Quantity: {p.quantity}</p></div><strong>{money(p.price * p.quantity)}</strong></div>)}</div>
                    </div></td></tr>
                  )}
                </Fragment>
              ))}</tbody>
            </table></div>
          ) : (
            <div className="admin-empty-state"><i className="fa-solid fa-box-open" /><h3>No Orders Found</h3><p>There are no orders matching your search.</p></div>
          )}
        </section>
      </main>
    </div>
  );
}
