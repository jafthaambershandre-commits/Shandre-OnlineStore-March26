import { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Product from "./components/Product";
import Cart from "./components/Cart";
import Navbar from "./components/Navbar";
import Auth from "./components/Auth";

const App = () => {
  const [page, setPage] = useState("shop");

  return (
    <div>
      <h1>My Store</h1>

      <Navbar setPage={setPage} />

      <Routes>
        <Route path="/" element={<Product />} />
        <Route path="/cart" element={<Cart />} />
      </Routes>
    </div>
  );
};

export default App;
