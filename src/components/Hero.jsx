import heroImg from '../assets/hero-img.jpg'

function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h2 className="hero-title">Style That Speaks for You</h2>
        <h4 className="hero-subtitle">Discover Your Everyday Essentials</h4>
        <p className="hero-description">
          Explore our curated collection of fashion and lifestyle essentials,
          where timeless style meets everyday comfort.
        </p>
        <a href="#" className="cta-button">
          Shop Now
        </a>
      </div>

      <div className="hero-image">
        <img src={heroImg} alt="Fashion Collection" />
      </div>
    </section>
  )
}

export default Hero