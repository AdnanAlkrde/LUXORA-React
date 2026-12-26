export const getOrders = () => JSON.parse(localStorage.getItem("luxoraOrders")) || [];
export const money = (n) => `$${Number(n || 0).toFixed(2)}`;
export const formatDate = (d, month = "long") => new Date(d).toLocaleDateString("en-US", { year: "numeric", month, day: "numeric" });
export const statusClass = (s) => {
  const v = String(s || "pending").toLowerCase();
  return ["pending", "processing", "delivered", "cancelled"].includes(v) ? v : "pending";
};
