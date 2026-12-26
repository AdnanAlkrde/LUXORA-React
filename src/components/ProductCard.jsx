import { useStore } from "../context/Store";
export default function ProductCard({ product: p }) {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const fav = wishlist.includes(p.id);
  return (
    <div className="product-card">
      <div className="product-image">
        <span className="product-badge">{p.badge}</span>
        <img src={p.image} alt={p.name} loading="lazy" />
        <button className={`wishlist-btn ${fav ? "active" : ""}`} onClick={() => toggleWishlist(p.id)} aria-label="Add to wishlist">{fav ? "♥" : "♡"}</button>
      </div>
      <div className="product-info">
        <p className="product-category">{p.category}</p>
        <h3>{p.name}</h3>
        <div className="product-rating">★★★★★ <span>{p.rating} ({p.reviews})</span></div>
        <div className="product-price-row"><span className="product-price">${p.price}</span><span className="old-price">${p.oldPrice}</span></div>
        <button className="add-cart-btn" onClick={() => addToCart(p.id)}><span>＋</span> Add To Cart</button>
      </div>
    </div>
  );
}
