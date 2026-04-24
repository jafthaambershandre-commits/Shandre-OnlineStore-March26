import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../firebase";

const Navbar = () => {
  const [count, setCount] = useState(0);
  const { user, loading } = useAuth();

  useEffect(() => {
    if (loading) return;
    if (!user) {
      setCount(0);
      return;
    }

    const cartRef = collection(db, "users", user.uid, "cart");

    const unsubscribe = onSnapshot(cartRef, (snapshot) => {
      const totalItems = snapshot.docs.reduce(
        (sum, doc) => sum + (doc.data().quantity || 0),
        0,
      );

      setCount(totalItems);
    });

    return () => unsubscribe();
  }, [user, loading]);

  return (
    <div
      style={{
        display: "flex",
        justifyContent: "space-between",
        padding: "15px 25px",
        background: "white",
        borderBottom: "1px solid #eee",
        position: "sticky",
        top: 0,
        zIndex: 100,
      }}
    >
      <h2>URBAN THREADS</h2>

      <div style={{ display: "flex", gap: "20px", alignItems: "center" }}>
        <Link to="/">Shop</Link>
        <Link to="/cart" style={{ position: "relative" }}>
          Cart
          {user && count > 0 && (
            <span
              style={{
                position: "absolute",
                top: "-8px",
                right: "-10px",
                background: count > 0 ? "red" : "transparent",
                color: "white",
                borderRadius: "50%",
                width: "18px",
                height: "18px",
                fontSize: "11px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              {count}
            </span>
          )}
        </Link>
        <Link to="/auth">Account</Link>

        {user && (
          <span style={{ fontSize: "14px", color: "#555" }}>{user.email}</span>
        )}
      </div>
    </div>
  );
};

export default Navbar;
