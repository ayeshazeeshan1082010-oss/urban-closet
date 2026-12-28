import logo from '../assets/urban-closet-logo-footer.png'
function Footer() {
    return (
        <footer className="footer">
            <div className="footer-content">

                <div className="footer-brand">
                    <div className="footer-logo">
  <img src={logo} alt="Urban Closet Logo" />
</div>
                    <p>Your style, your choice. Discover quality fashion for everyday living.</p>
                </div>

                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><a href="/">Home</a></li>
                        <li><a href="/shop">Shop</a></li>
                        <li><a href="/about">About</a></li>
                    </ul>
                </div>

                <div className="footer-support">
                    <h3>Customer Support</h3>
                    <ul>
                        <li><a href="#">FAQs</a></li>
                        <li><a href="#">Shipping Policy</a></li>
                        <li><a href="#">Return Policy</a></li>
                    </ul>
                </div>

                <div className="footer-contact">
                    <h3>Contact Us</h3>
                    <p>Email: support@cartcraft.com</p>
                    <p>Phone: +92 300 1234567</p>
                </div>

            </div>

            <div className="footer-bottom">
                <p>© 2026 CartCraft. All Rights Reserved.</p>
            </div>
        </footer>
    )
}

export default Footer