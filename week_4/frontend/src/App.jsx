import { useEffect, useState } from "react";
import { apiRequest } from "./api.js";
import AuthPanel from "./components/AuthPanel.jsx";
import CartDrawer from "./components/CartDrawer.jsx";

export default function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token") || "");
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [orders, setOrders] = useState([]);
  const [status, setStatus] = useState("");

  useEffect(() => {
    apiRequest("/api/products")
      .then(setProducts)
      .catch(() => setProducts([]));
  }, []);

  useEffect(() => {
    if (!token) {
      setOrders([]);
      return;
    }
    apiRequest("/api/orders", { token })
      .then(setOrders)
      .catch(() => setOrders([]));
  }, [token]);

  function handleAuthSuccess(data) {
    setToken(data.token);
    setUser(data.user);
    localStorage.setItem("token", data.token);
    localStorage.setItem("user", JSON.stringify(data.user));
  }

  function handleLogout() {
    setToken("");
    setUser(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
  }

  function handleAddToCart(product) {
    setStatus("");
    setCart((prev) => {
      const existing = prev.find((i) => i._id === product._id);
      if (existing) {
        return prev.map((i) =>
          i._id === product._id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  }

  function handleUpdateQty(id, nextQty) {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((i) => i._id !== id));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i._id === id ? { ...i, quantity: nextQty } : i))
    );
  }

  async function handleCheckout() {
    setStatus("");
    if (!token) {
      setStatus("Please login or signup before placing an order.");
      return;
    }
    try {
      const items = cart.map((i) => ({
        productId: i._id,
        title: i.title,
        price: i.price,
        quantity: i.quantity,
      }));
      const created = await apiRequest("/api/orders", {
        method: "POST",
        token,
        body: { items },
      });
      setCart([]);
      setOrders((prev) => [created, ...prev]);
      setStatus(`Order placed (#${created._id.slice(-6)}).`);
    } catch (err) {
      setStatus(err.message);
    }
  }

  return (
    <div className="page">
      <header className="topbar">
        <h1>Skill Nexus Mini Store</h1>
        <AuthPanel user={user} onAuthSuccess={handleAuthSuccess} onLogout={handleLogout} />
      </header>

      <main className="layout">
        <section className="products-grid">
          {products.map((product) => (
            <article className="product-card" key={product._id}>
              <h3>{product.title}</h3>
              <p className="muted">{product.description}</p>
              <div className="product-footer">
                <strong>${product.price}</strong>
                <button onClick={() => handleAddToCart(product)}>Add to Cart</button>
              </div>
            </article>
          ))}
        </section>

        <CartDrawer
          cart={cart}
          onUpdateQty={handleUpdateQty}
          onCheckout={handleCheckout}
          status={status}
        />
      </main>

      {user && (
        <section className="orders-section">
          <h2>Your Orders</h2>
          {orders.length === 0 ? (
            <p className="muted">No orders yet.</p>
          ) : (
            <ul>
              {orders.map((order) => (
                <li key={order._id}>
                  Order #{order._id.slice(-6)} — <strong>${order.total}</strong> ({order.items.length} items)
                </li>
              ))}
            </ul>
          )}
        </section>
      )}
    </div>
  );
}
