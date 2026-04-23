import { onSnapshot, collection } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useEffect, useState } from "react";

export default function Cart() {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    let unsubscribe;

    function listenToCart() {
      const user = auth.currentUser;

      if (!user) return;

      const cartRef = collection(db, "users", user.uid, "cart");

      unsubscribe = onSnapshot(cartRef, snapshot => {
        const items = snapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
        }));
      });
    }

    listenToCart();

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  function updateCart(newCart) {
    setCart(newCart);
    localStorage.setItem("cart", JSON.stringify(newCart));
  }

  function increaseQty(id) {
    const updated = cart.map((item) =>
      item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
    );
    updateCart(updated);
  }

  function decreaseQty(id) {
    const updated = cart
      .map((item) =>
        item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
      )
      .filter((item) => item.quantity > 0);

    updateCart(updated);
  }

  function removeFromCart(id) {
    const updated = cart.filter((item) => item.id !== id);
    updateCart(updated);
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <p>Your cart is empty</p>
      ) : (
        <>
          <div style={{ display: "grid", gap: "15px" }}>
            {cart.map((item) => {
              const subtotal = item.price * item.quantity;

              return (
                <div
                  key={item.id}
                  style={{
                    border: "1px solid #ddd",
                    borderRadius: "10px",
                    padding: "15px",
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <div>
                    <h4>{item.name}</h4>
                    <p>
                      Price:{" "}
                      {new Intl.NumberFormat("en-ZA", {
                        style: "currency",
                        currency: "ZAR",
                      }).format(item.price)}
                    </p>
                    <p>
                      Subtotal:{" "}
                      {new Intl.NumberFormat("en-ZA", {
                        style: "currency",
                        currency: "ZAR",
                      }).format(subtotal)}
                    </p>
                  </div>

                  <div>
                    <p>Qty: {item.quantity}</p>

                    <button onClick={() => increaseQty(item)}>+</button>
                    <button onClick={() => decreaseQty(item)}>-</button>
                    <button onClick={() => removeFromCart(item)}>Remove</button>
                  </div>
                </div>
              );
            })}
          </div>

          <h2 style={{ marginTop: "20px" }}>
            Total: R
            {cart.reduce((sum, item) => sum + item.price * item.quantity, 0)}
          </h2>
        </>
      )}
    </div>
  );
};

export default Cart;
