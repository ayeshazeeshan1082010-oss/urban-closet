import womenImg from "../assets/women.jpg";
import menImg from "../assets/men.jpg";
import shoesImg from "../assets/shoes.jpg";
import accessoriesImg from "../assets/accessories.jpg";
import bagsImg from "../assets/bags.jpg";

function Categories() {
  return (
    <section className="categories" id="categories">
      <div className="categories-header">
        <h2>Shop by Category</h2>
        <p>Explore our collection</p>
        <div className="category-list">
          <div className="category-card">
            <img src={womenImg} alt="Women's Clothing" />
            <h3>Women's Clothing</h3>
          </div>

          <div className="category-card">
            <img src={menImg} alt="Men's Clothing" />
            <h3>Men's Clothing</h3>
          </div>

          <div className="category-card">
            <img src={shoesImg} alt="Shoes" />
            <h3>Shoes</h3>
          </div>

          <div className="category-card">
            <img src={bagsImg} alt="Bags" />
            <h3>Bags</h3>
          </div>

          <div className="category-card">
            <img src={accessoriesImg} alt="Accessories" />
            <h3>Accessories</h3>
          </div>
        </div>
      </div>
    </section>
  );
}

export default Categories;
