import { useState } from "react";
import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import css from "../styles/products.css?inline";

const initial = { search: "", category: "all", price: "all", sort: "default" };
const sorters = {
  "low-high": (a, b) => a.price - b.price,
  "high-low": (a, b) => b.price - a.price,
  rating: (a, b) => b.rating - a.rating,
  name: (a, b) => a.name.localeCompare(b.name),
};
const selects = {
  category: [["all", "All Categories"], ["Shoes", "Shoes"], ["Watches", "Watches"], ["Bags", "Bags"], ["Electronics", "Electronics"]],
  price: [["all", "All Prices"], ["0-50", "$0 - $50"], ["50-100", "$50 - $100"], ["100-150", "$100 - $150"], ["150-999", "$150+"]],
  sort: [["default", "Default Sorting"], ["low-high", "Price: Low to High"], ["high-low", "Price: High to Low"], ["rating", "Top Rated"], ["name", "Name: A to Z"]],
};

export default function Shop() {
  const [f, setF] = useState(initial);
  const q = f.search.trim().toLowerCase();
  const [min, max] = f.price.split("-").map(Number);
  const list = products.filter((p) =>
    (p.name.toLowerCase().includes(q) || p.category.toLowerCase().includes(q)) &&
    (f.category === "all" || p.category === f.category) &&
    (f.price === "all" || (p.price >= min && p.price <= max)));
  if (sorters[f.sort]) list.sort(sorters[f.sort]);
  const set = (key) => (e) => setF({ ...f, [key]: e.target.value });

  return (<>
    <style>{css}</style>
    <section className="shop-hero"><div className="container">
      <span>OUR COLLECTION</span><h1>Discover Our Products</h1>
      <p>Explore our premium collection and find everything you need in one place.</p>
    </div></section>
    <section className="shop-section"><div className="container">
      <div className="breadcrumb"><Link to="/">Home</Link><i className="fa-solid fa-chevron-right" /><span>Shop</span></div>
      <div className="shop-heading">
        <div><h2>All Products</h2><p>Find your favorite products</p></div>
        <span id="productsCount">{list.length} Products</span>
      </div>
      <div className="shop-toolbar">
        <div className="shop-search"><i className="fa-solid fa-magnifying-glass" />
          <input type="search" id="searchInput" placeholder="Search products..." value={f.search} onChange={set("search")} />
        </div>
        <div className="shop-filters">
          {Object.entries(selects).map(([key, options]) => (
            <select key={key} id={`${key}Filter`} value={f[key]} onChange={set(key)}>
              {options.map(([v, label]) => <option key={v} value={v}>{label}</option>)}
            </select>
          ))}
        </div>
      </div>
      <div className="shop-products-grid" id="shopProducts">{list.map((p) => <ProductCard key={p.id} product={p} />)}</div>
      {list.length === 0 && (
        <div className="empty-products" id="emptyProducts">
          <i className="fa-solid fa-box-open" /><h3>No Products Found</h3><p>Try changing your search or filters.</p>
          <button id="resetFilters" onClick={() => setF(initial)}>Reset Filters</button>
        </div>
      )}
    </div></section>
  </>);
}
