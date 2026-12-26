
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { StoreProvider } from "./context/Store";
import Layout from "./components/Layout";
import Home from "./pages/Home";
import Shop from "./pages/Shop";
import Cart from "./pages/Cart";
import { Login, Signup } from "./pages/Auth";
import Wishlist from "./pages/Wishlist";
import Checkout from "./pages/Checkout";
import { MyOrders, OrderDetails } from "./pages/Orders";
import OrderSuccess from "./pages/OrderSuccess";
import Admin from "./pages/Admin";
import "./styles/style.css";
import "./styles/responsive.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter basename="/LUXORA-React">
    <StoreProvider>
      <Routes>
        <Route path="admin" element={<Admin />} />

        <Route element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="products" element={<Shop />} />
          <Route path="cart" element={<Cart />} />
          <Route path="login" element={<Login />} />
          <Route path="signup" element={<Signup />} />
          <Route path="wishlist" element={<Wishlist />} />
          <Route path="checkout" element={<Checkout />} />
          <Route path="my-orders" element={<MyOrders />} />
          <Route path="order-details" element={<OrderDetails />} />
          <Route path="order-success" element={<OrderSuccess />} />
          <Route
            path="*"
            element={
              <h2 className="container section-padding">
                Page not found.
              </h2>
            }
          />
        </Route>
      </Routes>
    </StoreProvider>
  </BrowserRouter>
);
