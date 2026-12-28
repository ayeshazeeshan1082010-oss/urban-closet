import { useState } from "react";
import Cart from "./components/Cart";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Categories from "./components/Categories";
import FeaturedProducts from "./components/FeaturedProducts";
import BestSelling from "./components/BestSellers";
import Footer from "./components/Footer";
import "./App.css";

function App() {
  const [cart, setCart] = useState([]);
  const [showCart, setShowCart] = useState(false)

function addToCart(product) {
    const existingProduct = cart.find(
        item => item.name === product.name
    )

    if (existingProduct) {
        setCart(
            cart.map(item =>
                item.name === product.name
                    ? { ...item, quantity: item.quantity + 1 }
                    : item
            )
        )
    } else {
        setCart([...cart, { ...product, quantity: 1 }])
    }
}


function updateQuantity(productName, change) {
    setCart(
        cart.map(item =>
            item.name === productName
                ? { ...item, quantity: item.quantity + change }
                : item
        ).filter(item => item.quantity > 0)
    )
}

  return (
    <>
      <Header
        cartCount={cart.length}
        onCartClick={() => setShowCart(!showCart)}
      />
      <Hero />
      <Categories />
      <FeaturedProducts addToCart={addToCart} />
      <BestSelling addToCart={addToCart} />
      {showCart && (
    <Cart
        cart={cart}
        updateQuantity={updateQuantity}
    />
)}
      <Footer />
    </>
  );
}

export default App;
