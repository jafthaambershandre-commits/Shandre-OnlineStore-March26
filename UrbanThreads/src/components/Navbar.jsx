import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";

const { user } = useAuth();

{
  user && <span>{user.email}</span>;
}

const Navbar = () => {
  const [count, setCount] = useState(0);

  useEffect(() => {
    updateCount();
    window.addEventListener("storage", updateCount);

    return () => window.removeEventListener("storage", updateCount);
  }, []);

  function updateCount() {
    const cart = JSON.parse(localStorage.getItem("cart")) || [];

    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);

    setCount(totalItems);
  }

  return (
    <div style={{ display: "flex", gap: "20px", marginBottom: "20px" }}>
      <Link to="/">Shop</Link>
      <Link to="/cart">Cart ({count})</Link>
      <Link to="/auth">Account</Link>
    </div>
  );
};

export default Navbar;
