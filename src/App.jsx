import { useState } from "react";

const PRODUCTS = [
  { id: 1,  name: "Amul Butter 500g",        price: 275, category: "Dairy",        badge: "10 min", img: "https://images.unsplash.com/photo-1589985270826-4b7bb135bc9d?w=200&fit=crop" },
  { id: 2,  name: "Amul Full Cream Milk 1L",  price: 68,  category: "Dairy",        badge: "10 min", img: "https://images.unsplash.com/photo-1563636619-e9143da7973b?w=200&fit=crop" },
  { id: 3,  name: "Amul Paneer 200g",         price: 89,  category: "Dairy",        badge: "12 min", img: "https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=200&fit=crop" },
  { id: 4,  name: "Lay's Classic Salted",     price: 20,  category: "Snacks",       badge: "10 min", img: "https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=200&fit=crop" },
  { id: 5,  name: "Kurkure Masala Munch",     price: 10,  category: "Snacks",       badge: "10 min", img: "https://images.unsplash.com/photo-1621939514649-280e2ee25f60?w=200&fit=crop" },
  { id: 6,  name: "Oreo Original",            price: 35,  category: "Snacks",       badge: "10 min", img: "https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=200&fit=crop" },
  { id: 7,  name: "Aashirvaad Atta 5kg",      price: 280, category: "Staples",      badge: "15 min", img: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=200&fit=crop" },
  { id: 8,  name: "Tata Salt 1kg",            price: 24,  category: "Staples",      badge: "10 min", img: "https://images.unsplash.com/photo-1518110925495-5fe2fda0442c?w=200&fit=crop" },
  { id: 9,  name: "Fortune Sunflower Oil 1L", price: 145, category: "Staples",      badge: "12 min", img: "https://images.unsplash.com/photo-1474979266404-7eaacbcd87c5?w=200&fit=crop" },
  { id: 10, name: "Banana (Dozen)",           price: 45,  category: "Fruits & Veg", badge: "10 min", img: "https://images.unsplash.com/photo-1571771894821-ce9b6c11b08e?w=200&fit=crop" },
  { id: 11, name: "Tomatoes 500g",            price: 22,  category: "Fruits & Veg", badge: "10 min", img: "https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=200&fit=crop" },
  { id: 12, name: "Onions 1kg",              price: 35,  category: "Fruits & Veg", badge: "10 min", img: "https://images.unsplash.com/photo-1618512496248-a07fe83aa8cb?w=200&fit=crop" },
  { id: 13, name: "Coca-Cola 750ml",          price: 45,  category: "Beverages",    badge: "10 min", img: "https://images.unsplash.com/photo-1554866585-cd94860890b7?w=200&fit=crop" },
  { id: 14, name: "Red Bull 250ml",           price: 125, category: "Beverages",    badge: "10 min", img: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=200&fit=crop" },
  { id: 15, name: "Paperboat Aam Panna",      price: 30,  category: "Beverages",    badge: "10 min", img: "https://images.unsplash.com/photo-1600271886742-f049cd451bba?w=200&fit=crop" },
];

const CATEGORIES = ["All", "Dairy", "Snacks", "Staples", "Fruits & Veg", "Beverages"];

const CATEGORY_ICONS = {
  All: "🛒",
  Dairy: "🥛",
  Snacks: "🍿",
  Staples: "🌾",
  "Fruits & Veg": "🥦",
  Beverages: "🧃",
};

function App() {
  const [page, setPage] = useState("login"); // login | signup | home | cart
  const [authMode, setAuthMode] = useState("login");
  const [user, setUser] = useState(null);
  const [cart, setCart] = useState({});
  const [activeCategory, setActiveCategory] = useState("All");
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });
  const [signupForm, setSignupForm] = useState({ name: "", email: "", password: "" });
  const [authError, setAuthError] = useState("");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const addToCart = (product) => {
    setCart((prev) => ({
      ...prev,
      [product.id]: { ...product, qty: (prev[product.id]?.qty || 0) + 1 },
    }));
  };

  const removeFromCart = (id) => {
    setCart((prev) => {
      const updated = { ...prev };
      if (updated[id].qty === 1) delete updated[id];
      else updated[id] = { ...updated[id], qty: updated[id].qty - 1 };
      return updated;
    });
  };

  const cartItems = Object.values(cart);
  const cartCount = cartItems.reduce((sum, i) => sum + i.qty, 0);
  const cartTotal = cartItems.reduce((sum, i) => sum + i.price * i.qty, 0);

  const filteredProducts =
    activeCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === activeCategory);

 const handleLogin = async () => {
  try {
    const res = await fetch(
      "http://localhost:5000/api/auth/login",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          email: loginForm.email,
          password: loginForm.password,
        }),
      }
    );

    const data = await res.json();

    console.log(data);

    if (data.token) {
      localStorage.setItem("token", data.token);

      setUser(data.user);
      setPage("home");
    } else {
      setAuthError(data.message);
    }
  } catch (err) {
    console.log(err);
    setAuthError("Server Error");
  }
};
  const handleSignup = async () => {
  try {
    const res = await fetch(
      "http://localhost:5000/api/auth/register",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: signupForm.name,
          email: signupForm.email,
          password: signupForm.password,
        }),
      }
    );

    const data = await res.json();

    console.log(data);

    if (data.success) {
      alert("Registration Successful!");

      setUser(data.user);
      setPage("home");
    } else {
      setAuthError(data.message);
    }
  } catch (err) {
    console.log(err);
    setAuthError("Server Error");
  }
};
  const handlePlaceOrder = () => {
    setOrderPlaced(true);
    setCart({});
    setTimeout(() => {
      setOrderPlaced(false);
      setPage("home");
    }, 3000);
  };

  // ── AUTH PAGE ──────────────────────────────────────────────
  if (page === "login" || page === "signup") {
    return (
      <div style={styles.authWrapper}>
        <div style={styles.authCard}>
          <div style={styles.authLogo}>
            <span style={styles.logoBolt}>⚡</span>
            <span style={styles.logoText}>SnapGrocer</span>
          </div>
          <p style={styles.authTagline}>Delivery in 10 minutes</p>

          <div style={styles.tabRow}>
            <button
              style={{ ...styles.tabBtn, ...(authMode === "login" ? styles.tabActive : {}) }}
              onClick={() => { setAuthMode("login"); setAuthError(""); }}
            >
              Login
            </button>
            <button
              style={{ ...styles.tabBtn, ...(authMode === "signup" ? styles.tabActive : {}) }}
              onClick={() => { setAuthMode("signup"); setAuthError(""); }}
            >
              Sign Up
            </button>
          </div>

          {authMode === "login" ? (
            <div style={styles.form}>
              <input
                style={styles.input}
                type="email"
                placeholder="Email address"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
              />
              <input
                style={styles.input}
                type="password"
                placeholder="Password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
              />
              {authError && <p style={styles.errorText}>{authError}</p>}
              <button style={styles.primaryBtn} onClick={handleLogin}>
                Login
              </button>
            </div>
          ) : (
            <div style={styles.form}>
              <input
                style={styles.input}
                type="text"
                placeholder="Full name"
                value={signupForm.name}
                onChange={(e) => setSignupForm({ ...signupForm, name: e.target.value })}
              />
              <input
                style={styles.input}
                type="email"
                placeholder="Email address"
                value={signupForm.email}
                onChange={(e) => setSignupForm({ ...signupForm, email: e.target.value })}
              />
              <input
                style={styles.input}
                type="password"
                placeholder="Password (min 6 chars)"
                value={signupForm.password}
                onChange={(e) => setSignupForm({ ...signupForm, password: e.target.value })}
              />
              {authError && <p style={styles.errorText}>{authError}</p>}
              <button style={styles.primaryBtn} onClick={handleSignup}>
                Create Account
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── CART PAGE ──────────────────────────────────────────────
  if (page === "cart") {
    if (orderPlaced) {
      return (
        <div style={styles.orderSuccess}>
          <div style={{ fontSize: 64 }}>🎉</div>
          <h2 style={{ color: "#0c8a56", margin: "12px 0 6px" }}>Order Placed!</h2>
          <p style={{ color: "#555", marginTop: 0 }}>
            Your items will arrive in <strong>10 minutes</strong>.
          </p>
        </div>
      );
    }

    return (
      <div style={styles.pageWrapper}>
        <header style={styles.header}>
          <button style={styles.backBtn} onClick={() => setPage("home")}>
            ← Back
          </button>
          <span style={styles.headerTitle}>My Cart</span>
          <span />
        </header>

        <div style={styles.cartBody}>
          {cartItems.length === 0 ? (
            <div style={styles.emptyCart}>
              <div style={{ fontSize: 56 }}>🛒</div>
              <p style={{ color: "#888", marginTop: 12 }}>Your cart is empty</p>
              <button style={styles.primaryBtn} onClick={() => setPage("home")}>
                Browse Products
              </button>
            </div>
          ) : (
            <>
              <div style={styles.deliveryBadge}>⚡ Delivery in 10 minutes</div>
              {cartItems.map((item) => (
                <div key={item.id} style={styles.cartItem}>
                  <img src={item.img} alt={item.name} style={styles.cartItemImg} onError={(e) => { e.target.src = "https://via.placeholder.com/48x48?text=img"; }} />
                  <div style={{ flex: 1, marginLeft: 12 }}>
                    <p style={styles.cartItemName}>{item.name}</p>
                    <p style={styles.cartItemPrice}>₹{item.price} × {item.qty}</p>
                  </div>
                  <div style={styles.qtyControls}>
                    <button style={styles.qtyBtn} onClick={() => removeFromCart(item.id)}>−</button>
                    <span style={styles.qtyNum}>{item.qty}</span>
                    <button style={styles.qtyBtn} onClick={() => addToCart(item)}>+</button>
                  </div>
                </div>
              ))}

              <div style={styles.billCard}>
                <p style={styles.billTitle}>Bill Details</p>
                {cartItems.map((item) => (
                  <div key={item.id} style={styles.billRow}>
                    <span style={{ color: "#555" }}>{item.name} × {item.qty}</span>
                    <span>₹{item.price * item.qty}</span>
                  </div>
                ))}
                <div style={styles.billDivider} />
                <div style={{ ...styles.billRow, fontWeight: 600 }}>
                  <span>Total</span>
                  <span>₹{cartTotal}</span>
                </div>
              </div>

              <button style={styles.checkoutBtn} onClick={handlePlaceOrder}>
                Place Order • ₹{cartTotal}
              </button>
            </>
          )}
        </div>
      </div>
    );
  }

  // ── HOME PAGE ──────────────────────────────────────────────
  return (
    <div style={styles.pageWrapper}>
      <header style={styles.header}>
        <div>
          <div style={styles.logoRow}>
            <span style={styles.logoBolt}>⚡</span>
            <span style={{ ...styles.logoText, fontSize: 20 }}>SnapGrocer</span>
          </div>
          <div style={styles.locationRow}>
            <span style={styles.locationDot} />
            <span style={styles.locationText}>Ahmedabad, Gujarat</span>
          </div>
        </div>
        <button style={styles.cartHeaderBtn} onClick={() => setPage("cart")}>
          🛒
          {cartCount > 0 && <span style={styles.cartBadge}>{cartCount}</span>}
        </button>
      </header>

      <div style={styles.heroBanner}>
        <div>
          <p style={styles.heroTag}>Delivery in 10 minutes</p>
          <h2 style={styles.heroHeading}>Groceries at<br />your doorstep</h2>
        </div>
        <span style={{ fontSize: 64 }}>🏎️</span>
      </div>

      <div style={styles.categoryScroll}>
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            style={{
              ...styles.catBtn,
              ...(activeCategory === cat ? styles.catBtnActive : {}),
            }}
            onClick={() => setActiveCategory(cat)}
          >
            <span style={{ fontSize: 18 }}>{CATEGORY_ICONS[cat]}</span>
            <span style={{ fontSize: 12, marginTop: 4 }}>{cat}</span>
          </button>
        ))}
      </div>

      <div style={styles.sectionLabel}>
        {activeCategory === "All" ? "All Products" : activeCategory}
        <span style={styles.sectionCount}>{filteredProducts.length} items</span>
      </div>

      <div style={styles.productGrid}>
        {filteredProducts.map((product) => {
          const inCart = cart[product.id];
          return (
            <div key={product.id} style={styles.productCard}>
              <div style={styles.productImgWrap}>
                <img src={product.img} alt={product.name} style={styles.productImg} onError={(e) => { e.target.src = "https://via.placeholder.com/80x80?text=img"; }} />
              </div>
              <span style={styles.badgePill}>{product.badge}</span>
              <p style={styles.productName}>{product.name}</p>
              <div style={styles.productFooter}>
                <span style={styles.productPrice}>₹{product.price}</span>
                {!inCart ? (
                  <button style={styles.addBtn} onClick={() => addToCart(product)}>
                    ADD
                  </button>
                ) : (
                  <div style={styles.qtyControls}>
                    <button style={styles.qtyBtn} onClick={() => removeFromCart(product.id)}>−</button>
                    <span style={styles.qtyNum}>{inCart.qty}</span>
                    <button style={styles.qtyBtn} onClick={() => addToCart(product)}>+</button>
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {cartCount > 0 && (
        <div style={styles.floatingCart} onClick={() => setPage("cart")}>
          <span>{cartCount} item{cartCount > 1 ? "s" : ""} added</span>
          <span>View Cart →</span>
        </div>
      )}
    </div>
  );
}


export default App;


const styles = {
  // ── AUTH ──
  authWrapper: {
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    background: "#f8f8f4",
    padding: "20px",
  },
  authCard: {
    background: "#fff",
    borderRadius: 16,
    padding: "36px 32px",
    width: "100%",
    maxWidth: 380,
    boxShadow: "0 2px 20px rgba(0,0,0,0.08)",
  },
  authLogo: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    marginBottom: 4,
    justifyContent: "center",
  },
  logoBolt: { fontSize: 28, color: "#0c8a56" },
  logoText: { fontSize: 26, fontWeight: 700, color: "#1a1a1a", letterSpacing: "-0.5px" },
  authTagline: {
    textAlign: "center",
    color: "#888",
    fontSize: 13,
    marginTop: 4,
    marginBottom: 24,
  },
  tabRow: {
    display: "flex",
    background: "#f0f0eb",
    borderRadius: 10,
    padding: 4,
    marginBottom: 20,
  },
  tabBtn: {
    flex: 1,
    padding: "8px 0",
    border: "none",
    background: "transparent",
    borderRadius: 8,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 500,
    color: "#888",
  },
  tabActive: {
    background: "#fff",
    color: "#1a1a1a",
    boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
  },
  form: { display: "flex", flexDirection: "column", gap: 12 },
  input: {
    padding: "12px 14px",
    border: "1.5px solid #e8e8e8",
    borderRadius: 10,
    fontSize: 14,
    outline: "none",
    color: "#1a1a1a",
    background: "#fafaf8",
  },
  errorText: { color: "#d04040", fontSize: 12, margin: 0 },
  primaryBtn: {
    padding: "13px",
    background: "#0c8a56",
    color: "#fff",
    border: "none",
    borderRadius: 10,
    fontSize: 15,
    fontWeight: 600,
    cursor: "pointer",
    marginTop: 4,
  },

  // ── SHARED ──
  pageWrapper: {
    maxWidth: 480,
    margin: "0 auto",
    background: "#f8f8f4",
    minHeight: "100vh",
    paddingBottom: 100,
    fontFamily: "'Segoe UI', sans-serif",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "14px 16px",
    background: "#fff",
    borderBottom: "1px solid #f0f0ea",
    position: "sticky",
    top: 0,
    zIndex: 10,
  },
  backBtn: {
    background: "none",
    border: "none",
    fontSize: 15,
    cursor: "pointer",
    color: "#0c8a56",
    fontWeight: 600,
    padding: 0,
  },
  headerTitle: { fontWeight: 600, fontSize: 16, color: "#1a1a1a" },

  // ── HOME ──
  logoRow: { display: "flex", alignItems: "center", gap: 4 },
  locationRow: { display: "flex", alignItems: "center", gap: 5, marginTop: 2 },
  locationDot: {
    width: 7,
    height: 7,
    borderRadius: "50%",
    background: "#0c8a56",
    display: "inline-block",
  },
  locationText: { fontSize: 11, color: "#555" },
  cartHeaderBtn: {
    background: "none",
    border: "none",
    fontSize: 22,
    cursor: "pointer",
    position: "relative",
    padding: 4,
  },
  cartBadge: {
    position: "absolute",
    top: 0,
    right: 0,
    background: "#0c8a56",
    color: "#fff",
    fontSize: 10,
    fontWeight: 700,
    borderRadius: "50%",
    width: 16,
    height: 16,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  },
  heroBanner: {
    margin: 12,
    background: "#e8f5ef",
    borderRadius: 14,
    padding: "18px 20px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  heroTag: {
    fontSize: 11,
    fontWeight: 600,
    color: "#0c8a56",
    textTransform: "uppercase",
    letterSpacing: "0.5px",
    margin: "0 0 6px",
  },
  heroHeading: {
    fontSize: 22,
    fontWeight: 700,
    color: "#1a1a1a",
    margin: 0,
    lineHeight: 1.3,
  },
  categoryScroll: {
    display: "flex",
    overflowX: "auto",
    gap: 10,
    padding: "10px 14px",
    scrollbarWidth: "none",
  },
  catBtn: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    padding: "10px 14px",
    border: "1.5px solid #e8e8e0",
    borderRadius: 12,
    background: "#fff",
    cursor: "pointer",
    minWidth: 62,
    color: "#555",
    fontWeight: 500,
    whiteSpace: "nowrap",
  },
  catBtnActive: {
    border: "1.5px solid #0c8a56",
    background: "#e8f5ef",
    color: "#0c8a56",
  },
  sectionLabel: {
    padding: "4px 16px 8px",
    fontWeight: 600,
    fontSize: 15,
    color: "#1a1a1a",
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  sectionCount: {
    fontSize: 12,
    fontWeight: 400,
    color: "#999",
  },
  productGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
    padding: "0 12px",
  },
  productCard: {
    background: "#fff",
    borderRadius: 14,
    padding: "14px 12px",
    border: "1px solid #f0f0ea",
    position: "relative",
  },
  productImgWrap: {
    width: "100%",
    height: 90,
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 8,
    background: "#f7f7f2",
    borderRadius: 10,
    overflow: "hidden",
  },
  productImg: {
    width: "100%",
    height: "100%",
    objectFit: "cover",
    borderRadius: 10,
  },
  cartItemImg: {
    width: 52,
    height: 52,
    borderRadius: 10,
    objectFit: "cover",
    background: "#f7f7f2",
    flexShrink: 0,
  },
  badgePill: {
    position: "absolute",
    top: 10,
    right: 10,
    background: "#fff8e6",
    color: "#b07800",
    fontSize: 10,
    fontWeight: 600,
    padding: "3px 7px",
    borderRadius: 20,
    border: "1px solid #f5e4a0",
  },
  productName: {
    fontSize: 13,
    fontWeight: 500,
    color: "#1a1a1a",
    margin: "0 0 10px",
    lineHeight: 1.4,
    minHeight: 36,
  },
  productFooter: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
  },
  productPrice: { fontSize: 14, fontWeight: 700, color: "#1a1a1a" },
  addBtn: {
    background: "#fff",
    border: "1.5px solid #0c8a56",
    color: "#0c8a56",
    borderRadius: 8,
    padding: "5px 14px",
    fontSize: 13,
    fontWeight: 700,
    cursor: "pointer",
    letterSpacing: "0.3px",
  },
  qtyControls: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    background: "#0c8a56",
    borderRadius: 8,
    padding: "4px 8px",
  },
  qtyBtn: {
    background: "none",
    border: "none",
    color: "#fff",
    fontSize: 16,
    fontWeight: 700,
    cursor: "pointer",
    lineHeight: 1,
    padding: 0,
  },
  qtyNum: { color: "#fff", fontWeight: 700, fontSize: 13, minWidth: 14, textAlign: "center" },
  floatingCart: {
    position: "fixed",
    bottom: 20,
    left: "50%",
    transform: "translateX(-50%)",
    background: "#0c8a56",
    color: "#fff",
    padding: "14px 24px",
    borderRadius: 14,
    display: "flex",
    gap: 40,
    fontWeight: 600,
    fontSize: 14,
    cursor: "pointer",
    boxShadow: "0 4px 16px rgba(12,138,86,0.35)",
    zIndex: 100,
    whiteSpace: "nowrap",
  },

  // ── CART ──
  cartBody: { padding: 14 },
  emptyCart: {
    textAlign: "center",
    paddingTop: 80,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    gap: 8,
  },
  deliveryBadge: {
    background: "#e8f5ef",
    color: "#0c8a56",
    fontWeight: 600,
    fontSize: 13,
    padding: "10px 14px",
    borderRadius: 10,
    marginBottom: 12,
  },
  cartItem: {
    background: "#fff",
    borderRadius: 12,
    padding: "12px 14px",
    display: "flex",
    alignItems: "center",
    marginBottom: 8,
    border: "1px solid #f0f0ea",
  },
  cartItemName: { margin: 0, fontWeight: 500, fontSize: 14, color: "#1a1a1a" },
  cartItemPrice: { margin: "3px 0 0", fontSize: 13, color: "#888" },
  billCard: {
    background: "#fff",
    borderRadius: 12,
    padding: "14px 16px",
    marginTop: 16,
    border: "1px solid #f0f0ea",
  },
  billTitle: { fontWeight: 600, fontSize: 14, margin: "0 0 10px", color: "#1a1a1a" },
  billRow: {
    display: "flex",
    justifyContent: "space-between",
    fontSize: 13,
    marginBottom: 7,
    color: "#1a1a1a",
  },
  billDivider: { height: 1, background: "#f0f0ea", margin: "8px 0" },
  checkoutBtn: {
    width: "100%",
    background: "#0c8a56",
    color: "#fff",
    border: "none",
    borderRadius: 12,
    padding: "15px",
    fontSize: 15,
    fontWeight: 700,
    cursor: "pointer",
    marginTop: 16,
  },

  // ── ORDER SUCCESS ──
  orderSuccess: {
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    background: "#f8f8f4",
    textAlign: "center",
  },
};
