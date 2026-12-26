import { Link } from "react-router-dom";
import ProductCard from "../components/ProductCard";
import { products } from "../data/products";
import { useStore } from "../context/Store";

export default function Home() {
  const { showToast } = useStore();
  const subscribe = (e) => {
    e.preventDefault();
    showToast("Thank you for subscribing!");
    e.target.reset();
  };
  return (<>
{/* Hero Section */}
      <section className="hero">
        <div className="container hero-content">
          <div className="hero-text">
            <span className="hero-label">
              <i className="fa-solid fa-star"></i>
              NEW COLLECTION 2026
            </span>

            <h1>
              Discover Your
              <span>Unique Style.</span>
            </h1>

            <p>
              Explore our latest collection of premium products designed to make
              your everyday life better.
            </p>

            <div className="hero-buttons">
              <Link to="/products" className="primary-btn">
                Shop Now
                <i className="fa-solid fa-arrow-right"></i>
              </Link>

              <a href="#categories" className="secondary-btn">
                Explore Categories
              </a>
            </div>

            <div className="hero-stats">
              <div>
                <h3>10K+</h3>
                <span>Happy Customers</span>
              </div>

              <div>
                <h3>500+</h3>
                <span>Products</span>
              </div>

              <div>
                <h3>4.9</h3>
                <span>Customer Rating</span>
              </div>
            </div>
          </div>

          <div className="hero-image">
            <img
              src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=1000"
              alt="Luxury fashion store" />

            <div className="floating-card">
              <i className="fa-solid fa-truck-fast"></i>
              <div>
                <strong>Free Shipping</strong>
                <span>On orders over $100</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Categories */}
      <section className="categories section-padding" id="categories">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">EXPLORE</span>
              <h2>Shop By Category</h2>
            </div>

            <Link to="/products" className="view-all">
              View All <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>

          <div className="categories-grid">
            <Link to="/products" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500"
                alt="Shoes" />
              <div className="category-overlay">
                <h3>Shoes</h3>
                <span>Explore Collection</span>
              </div>
            </Link>

            <Link to="/products" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500"
                alt="Watches" />
              <div className="category-overlay">
                <h3>Watches</h3>
                <span>Explore Collection</span>
              </div>
            </Link>

            <Link to="/products" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500"
                alt="Bags" />
              <div className="category-overlay">
                <h3>Bags</h3>
                <span>Explore Collection</span>
              </div>
            </Link>

            <Link to="/products" className="category-card">
              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500"
                alt="Electronics" />
              <div className="category-overlay">
                <h3>Electronics</h3>
                <span>Explore Collection</span>
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="featured section-padding" id="featured">
        <div className="container">
          <div className="section-heading">
            <div>
              <span className="section-label">OUR COLLECTION</span>
              <h2>Featured Products</h2>
              <p>Discover our handpicked products just for you.</p>
            </div>

            <Link to="/products" className="view-all">
              View All <i className="fa-solid fa-arrow-right"></i>
            </Link>
          </div>

          <div className="products-grid" id="featuredProducts">
            {products.slice(0, 8).map((p) => <ProductCard key={p.id} product={p} />)}
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="newsletter">
        <div className="container newsletter-content">
          <div>
            <span className="section-label">STAY CONNECTED</span>
            <h2>Get 10% Off Your First Order</h2>
            <p>Subscribe to receive exclusive offers and updates.</p>
          </div>

          <form className="newsletter-form" onSubmit={subscribe}>
            <input type="email" placeholder="Enter your email" required />
            <button type="submit">Subscribe</button>
          </form>
        </div>
      </section>
      </>);
}
