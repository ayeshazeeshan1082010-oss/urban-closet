import dressImg from "../assets/dress.jpg";
import shirtImg from "../assets/shirt.jpg";
import sneakersImg from "../assets/sneakers.jpg";
import handbagImg from "../assets/handbag.jpg";

function FeaturedProducts({ addToCart }) {
  return (
    <section className="featured-products" id="featured">
      <div className="products-header">
        <h2>Featured Products</h2>
        <p>Explore our most popular picks</p>
        <div className="products-list">
          <div className="product-card">
            <img src={dressImg} alt="Classic Women's Dress" />
            <h3>Classic Women's Dress</h3>
            <p>$49</p>
            <button
              onClick={() =>
                addToCart({
                  name: "Classic Women's Dress",
                  price: 49,
                })
              }
            >
              Add to Cart
            </button>
          </div>

          <div className="product-card">
            <img src={shirtImg} alt="Premium Men's Shirt" />
            <h3>Premium Men's Shirt</h3>
            <p>$39</p>
            <button
              onClick={() =>
                addToCart({
                  name: "Premium Men's Shirt",
                  price: 39,
                })
              }
            >
              Add to Cart
            </button>
          </div>

          <div className="product-card">
            <img src={sneakersImg} alt="Everyday Sneakers" />
            <h3>Everyday Sneakers</h3>
            <p>$59</p>
            <button
              onClick={() =>
                addToCart({
                  name: "Everyday Sneakers",
                  price: 59,
                })
              }
            >
              Add to Cart
            </button>
          </div>

          <div className="product-card">
            <img src={handbagImg} alt="Elegant Handbag" />
            <h3>Elegant Handbag</h3>
            <p>$45</p>
            <button
              onClick={() =>
                addToCart({
                  name: "Elegant Handbag",
                  price: 45,
                })
              }
            >
              Add to Cart
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default FeaturedProducts;
