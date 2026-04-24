import { useAuth } from "../context/AuthContext";
import { Navigate, useNavigate } from "react-router-dom";
import {
  collection,
  doc,
  getDocs,
  setDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  onSnapshot,
  serverTimestamp,
  increment,
} from "firebase/firestore";
import { db } from "../firebase";
import { useEffect, useState } from "react";

export default function Cart() {
  const { user, loading: authLoading } = useAuth();
  const navigate = useNavigate();

  const [cart, setCart] = useState([]);
  const [cartLoading, setCartLoading] = useState(true);
  const [updatingId, setUpdatingId] = useState(null);

  // CART LISTENER
  useEffect(() => {
    if (!user) {
      setCart([]);
      setCartLoading(false);
      return;
    }

    const cartRef = collection(db, "users", user.uid, "cart");

    const unsubscribe = onSnapshot(cartRef, (snapshot) => {
      const items = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setCart(items);
      setCartLoading(false);
    });

    return () => unsubscribe();
  }, [user]);

  // AUTH GUARDS
  if (authLoading) return <p>Loading...</p>;
  if (!user) return <Navigate to="/auth" />;

  // TOTAL PRICE
  const total = cart.reduce(
    (sum, item) => sum + (item.price || 0) * (item.quantity || 0),
    0,
  );

  // INCREASE QUANTITY
  async function increaseQty(item) {
    if (updatingId) return;

    setUpdatingId(item.id);

    try {
      const ref = doc(db, "users", user.uid, "cart", item.id);
      await updateDoc(ref, { quantity: increment(1) });
    } catch (err) {
      console.error("Increase failed:", err);
    } finally {
      setUpdatingId(null);
    }
  }

  // DECREASE QUANTITY
  async function decreaseQty(item) {
    if (updatingId) return;
    setUpdatingId(item.id);

    try {
      const ref = doc(db, "users", user.uid, "cart", item.id);

      if (item.quantity === 1) {
        await deleteDoc(ref);
      } else {
        await updateDoc(ref, { quantity: increment(-1) });
      }
    } catch (err) {
      console.error("Decrease failed:", err);
    } finally {
      setUpdatingId(null);
    }
  }

  // REMOVE ITEM
  async function removeFromCart(item) {
    if (updatingId) return;
    setUpdatingId(item.id);

    try {
      const ref = doc(db, "users", user.uid, "cart", item.id);
      await deleteDoc(ref);
    } catch (err) {
      console.error("Remove failed:", err);
    } finally {
      setUpdatingId(null);
    }
  }

  return (
    <div style={{ padding: "20px", maxWidth: "900px", margin: "0 auto" }}>
      <h2 style={{ marginBottom: "20px" }}>🛒 Your Cart</h2>

      {cartLoading ? (
        <p>Loading cart...</p>
      ) : cart.length === 0 ? (
        <div style={{ textAlign: "center", marginTop: "40px" }}>
          <p style={{ opacity: 0.6, marginBottom: "10px" }}>
            Your cart is empty 🛍️
          </p>

          <button onClick={() => navigate("/")}>Go Shopping</button>
        </div>
      ) : (
        <>
          {/* CART ITEMS */}
          <div style={{ display: "grid", gap: "15px" }}>
            {cart.map((item) => (
              <div
                key={item.id}
                className="card-hover"
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr auto auto",
                  alignItems: "center",
                  background: "white",
                  padding: "15px",
                  borderRadius: "12px",
                  boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
                }}
              >
                {/* PRODUCT INFO */}
                <div
                  style={{ display: "flex", gap: "15px", alignItems: "center" }}
                >
                  <img
                    src={item.imageURL || "/placeholder.png"}
                    alt={item.name}
                    style={{
                      width: "60px",
                      height: "60px",
                      objectFit: "cover",
                      borderRadius: "8px",
                    }}
                  />

                  <div>
                    <h4>{item.name}</h4>
                    <p style={{ opacity: 0.6 }}>Qty: {item.quantity}</p>
                  </div>
                </div>

                {/* ACTIONS */}
                <div
                  style={{ display: "flex", alignItems: "center", gap: "10px" }}
                >
                  <button
                    disabled={updatingId === item.id}
                    onClick={() => increaseQty(item)}
                  >
                    +
                  </button>
                  <button
                    disabled={updatingId === item.id}
                    onClick={() => decreaseQty(item)}
                  >
                    -
                  </button>
                  <button
                    disabled={updatingId === item.id}
                    onClick={() => removeFromCart(item)}
                  >
                    ✕
                  </button>
                </div>

                {/* PRICE */}
                <div style={{ fontWeight: "bold" }}>
                  {new Intl.NumberFormat("en-ZA", {
                    style: "currency",
                    currency: "ZAR",
                  }).format((item.price || 0) * (item.quantity || 0))}
                </div>
              </div>
            ))}
          </div>

          {/* TOTAL */}
          <div
            style={{
              marginTop: "30px",
              paddingTop: "20px",
              borderTop: "1px solid #eee",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",

              position: "sticky",
              bottom: 0,
              background: "white",
              padding: "15px",
              zIndex: 10,
            }}
          >
            <h2>
              Total:{" "}
              {new Intl.NumberFormat("en-ZA", {
                style: "currency",
                currency: "ZAR",
              }).format(total)}
            </h2>

            <button
              onClick={() => navigate("/checkout")}
              style={{
                padding: "12px 20px",
                borderRadius: "8px",
                fontWeight: "bold",
              }}
            >
              Checkout →
            </button>
          </div>
        </>
      )}
    </div>
  );
}
