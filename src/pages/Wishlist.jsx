import { Link } from "react-router-dom";
import { useStore } from "../context/Store";
import { products } from "../data/products";
import css from "../styles/wishlist.css?inline";

export default function Wishlist() {
  const { wishlist, toggleWishlist, addToCart } = useStore();
  const items = wishlist.map((id) => products.find((p) => p.id === id)).filter(Boolean);
  const move = (id) => {
    toggleWishlist(id);
    addToCart(id);
  };

  return (
    <>
      <style>{css}</style>
      <section className="wishlist-hero">
        <div className="container">
          <p className="wishlist-eyebrow">YOUR FAVORITES</p>
          <h1>My Wishlist</h1>
          <p>All the products you love, in one place.</p>
        </div>
      </section>

      <div className="wishlist-breadcrumb container">
        <Link to="/">Home</Link>
        <i className="fa-solid fa-chevron-right" />
        <span>Wishlist</span>
      </div>

      <section className="wishlist-section container">
        <div className="wishlist-heading">
          <h2>Saved Products</h2>
          <span id="wishlistItemsCount">
            {items.length} {items.length === 1 ? "item" : "items"}
          </span>
        </div>

        <div id="wishlistProducts" className="wishlist-grid">
          {items.map((p) => (
            <div className="wishlist-card" key={p.id}>
              <div className="wishlist-card-image">
                <img src={p.image} alt={p.name} />
                <button
                  className="wishlist-remove-btn"
                  onClick={() => toggleWishlist(p.id)}
                  aria-label={`Remove ${p.name} from wishlist`}
                >
                  <i className="fa-solid fa-xmark" />
                </button>
              </div>

              <div className="wishlist-card-info">
                <p className="wishlist-card-category">{p.category}</p>
                <h3>{p.name}</h3>

                <div className="wishlist-card-rating">
                  <i className="fa-solid fa-star" />
                  <span>{p.rating}</span>
                  <span>({p.reviews} reviews)</span>
                </div>

                <div className="wishlist-card-price">
                  <span className="wishlist-current-price">
                    ${p.price.toFixed(2)}
                  </span>
                  {p.oldPrice && (
                    <span className="wishlist-old-price">
                      ${p.oldPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                <button
                  className="wishlist-add-btn"
                  onClick={() => move(p.id)}
                >
                  <i className="fa-solid fa-bag-shopping" /> Add to Cart
                </button>
              </div>
            </div>
          ))}
        </div>

        <div
          id="emptyWishlist"
          className={`empty-wishlist ${items.length ? "" : "show"}`}
        >
          <div className="empty-wishlist-icon">
            <i className="fa-regular fa-heart" />
          </div>
          <h2>Your wishlist is empty</h2>
          <p>
            You haven&apos;t saved any products yet. Explore our collection and
            find something you love.
          </p>
          <Link to="/products" className="browse-products-btn">
            Explore Products <i className="fa-solid fa-arrow-right" />
          </Link>
        </div>
      </section>
    </>
  );
}
