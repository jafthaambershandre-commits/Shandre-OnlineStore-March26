import { useEffect, useState } from "react";
import { auth, db } from "../firebase";
import { doc, updateDoc, deleteDoc } from "firebase/firestore";

export default function Product() {
  const [category, setCategory] = useState("All");

  const filtered =
    category === "All"
      ? products
      : products.filter((p) => p.category === category);

  useEffect(() => {
    async function fetchProducts() {
      const snapshot = await getDocs(collection(db, "Product"));

      const items = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setProducts(items);
    }

    fetchProducts();
  }, []);

  async function increaseQty(item) {
    const user = auth.currentUser;

    const ref = doc(db, "users", user.uid, "cart", item.id);

    await updateDoc(ref, {
      quantity: item.quantity + 1,
    });
  }

  async function decreaseQty(item) {
    const user = auth.currentUser;

    const ref = doc(db, "users", user.uid, "cart", item.id);

    if (item.quantity === 1) {
      await deleteDoc(ref);
    } else {
      await updateDoc(ref, {
        quantity: item.quantity - 1,
      });
    }
  }

  async function removeFromCart(item) {
    const user = auth.currentUser;

    const ref = doc(db, "users", user.uid, "cart", item.id);

    await deleteDoc(ref);
  }

  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
        gap: "20px",
      }}
    >
      {products.map((product) => (
        <div
          key={product.id}
          style={{ border: "1px solid #ccc", padding: "10px" }}
        >
          <img
            src={product.imageURL || "placeholder.png"}
            width="150"
            alt={product.name}
          />

          <h3>{product.name}</h3>
          <p>${product.price}</p>

          <button onClick={() => setCategory("All")}>All</button>
          <button onClick={() => setCategory("Hoodies")}>Hoodies</button>
          <button onClick={() => setCategory("T-shirts")}>T-Shirts</button>
          <button onClick={() => setCategory("Sneakers")}>Sneakers</button>
          <button onClick={() => setCategory("Accessories")}>
            Accessories
          </button>
        </div>
      ))}
    </div>
  );
}
