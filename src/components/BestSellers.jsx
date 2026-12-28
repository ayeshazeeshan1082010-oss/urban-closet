import dressImg from "../assets/summer-dress.jpg";
import outfitImg from "../assets/casual-outfit.jpg";
import bagImg from "../assets/leather-bag.jpg";
import sneakersImg from "../assets/premium-sneakers.jpg";

function BestSelling({ addToCart }) {
  return (
    <section className="best-selling" id="best-selling">
      <div className="bestselling-header">
        <h2>Best Selling Products</h2>
        <p>Our customers' most loved products</p>
      </div>

      <div className="bestselling-list">
        <div className="bestselling-card">
          <img src={dressImg} alt="Women's Summer Dress" />
          <h3>Women's Summer Dress</h3>
          <p>$55</p>
          <button
            onClick={() =>
              addToCart({
                name: "Women's Summer Dress",
                price: 55,
              })
            }
          >
            Add to Cart
          </button>
        </div>

        <div className="bestselling-card">
          <img src={outfitImg} alt="Men's Casual Outfit" />
          <h3>Men's Casual Outfit</h3>
          <p>$65</p>
          <button
            onClick={() =>
              addToCart({
                name: "Men's Casual Outfit",
                price: 65,
              })
            }
          >
            Add to Cart
          </button>
        </div>

        <div className="bestselling-card">
          <img src={bagImg} alt="Classic Leather Bag" />
          <h3>Classic Leather Bag</h3>
          <p>$75</p>
          <button
            onClick={() =>
              addToCart({
                name: "Classic Leather Bag",
                price: 75,
              })
            }
          >
            Add to Cart
          </button>
        </div>

        <div className="bestselling-card">
          <img src={sneakersImg} alt="Premium Sneakers" />
          <h3>Premium Sneakers</h3>
          <p>$80</p>
          <button
            onClick={() =>
              addToCart({
                name: "Premium Sneakers",
                price: 80,
              })
            }
          >
            Add to Cart
          </button>
        </div>
      </div>
    </section>
  );
}

export default BestSelling;
