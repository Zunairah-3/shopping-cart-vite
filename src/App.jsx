// src/App.jsx
import { useState } from "react";
import ProductCard from "./components/ProductCard";
import "./App.css";
import longhornLogo from "./assets/longhorn logo.png"; 

function App() {
  const [cart, setCart] = useState([]);

  const handleAddToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div>
      <header className="app-header">
        <img src={longhornLogo} alt="Longhorn Logo" className="logo" />
        <h1>Shopping Cart Demo</h1>
        <span className="cart-count">Cart Items: {cart.length}</span>
      </header>

      <div className="product-list">
        <ProductCard product={{ id: 1, name: "Product 1", price: 10 }} onAddToCart={handleAddToCart} />
        <ProductCard product={{ id: 2, name: "Product 2", price: 20 }} onAddToCart={handleAddToCart} />
        <ProductCard product={{ id: 3, name: "Product 3", price: 30 }} onAddToCart={handleAddToCart} />
      </div>
    </div>
  );
}

export default App;
