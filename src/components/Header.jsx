import logo from '../assets/urban-closet-logo.png'
function Header({ cartCount, onCartClick }) {
  return (
    <header>
      <div className="header-content">
        <div className="logo">
  <img src={logo} alt="Urban Closet Logo" />
</div>
        <nav>
          <ul>
            <li>
              <a href="#home">Home</a>
            </li>
            <li>
              <a href="#categories">Categories</a>
            </li>
            <li>
              <a href="#featured">Featured</a>
            </li>
            <li>
              <a href="#best-selling">Best Sellers</a>
            </li>
          </ul>
        </nav>
        <div className="header-search">
          <div className="search-bar">
            <input type="text" placeholder="Search products..." />
            <button type="submit">Search</button>
          </div>
          <div className="header-cart">
            <button className="cart-btn" onClick={onCartClick}>
              Cart ({cartCount})
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Header;
