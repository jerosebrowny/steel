import { useState } from "react";
import Slider from "react-slick";
import "slick-carousel/slick/slick.css";   // ✅ Required
import "slick-carousel/slick/slick-theme.css"; // ✅ Required
import "./App.css";

function App() {
  const [nav, setNav] = useState("home");

  const productImages = [
    "/slide1.jpeg",
    "/slide2.jpeg",
    "/slide1.jpeg",
    "/slide2.jpeg",
  ];

  const testimonials = [
    { name: "Rahul Sharma", feedback: "Best quality steel products I’ve ever used!" },
    { name: "Anita Singh", feedback: "Reliable company with excellent customer support." },
    { name: "Vikram Patel", feedback: "Affordable pricing and top-notch service." },
  ];

  const heroSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
  };

  const productSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2500,
    responsive: [
      { breakpoint: 768, settings: { slidesToShow: 2 } },
      { breakpoint: 480, settings: { slidesToShow: 1 } },
    ],
  };

  return (
    <div>
      {/* Navbar */}
      <nav className="navbar">
        <h1>NATIONAL METAL Co.</h1>
        <ul>
          <li onClick={() => setNav("home")}>Home</li>
          <li onClick={() => setNav("products")}>Products</li>
          <li onClick={() => setNav("contact")}>Contact</li>
        </ul>
      </nav>

      {/* ================= HOME PAGE ================= */}
      {nav === "home" && (
        <>
         {/* Hero Slider */}
<div className="hero-slider">
  <Slider {...heroSettings}>
    {/* Slide 1 */}
    <div className="slide">
      <img src="/slide4.jpg" alt="slide1" />
      <div className="slide-text">Forging Strength, Building Trust</div>
    </div>

    {/* Slide 2 */}
    <div className="slide">
      <img src="/slide3.jpg" alt="slide2" />
      <div className="slide-text">Steel That Lasts, Strength That Endures</div>
    </div>

    {/* Slide 3 */}
    <div className="slide">
      <img src="/slide5.jpg" alt="slide3" />
      <div className="slide-text">Power in Every Piece</div>
    </div>
  </Slider>
</div>


          {/* About Section */}
          <section className="about">
            <img src="/company.jpeg" alt="Company" />
            <div>
              <h2>About Our Company</h2>
              <p>
                Indian Steel Co. is one of the leading manufacturers and suppliers of
                high-quality steel products across India. With decades of experience,
                we ensure durability, strength, and trust in every product we deliver.
              </p>
            </div>
          </section>

          {/* Products Carousel */}
          <section className="products">
            <h2>Our Products</h2>
            <Slider {...productSettings}>
              {productImages.map((img, i) => (
                <div key={i} className="product-card">
                  <img src={img} alt={`product-${i}`} />
                </div>
              ))}
            </Slider> 

            <br />
            <br />
            <div className="see-more-container">
              <button className="see-more-btn" onClick={() => setNav("products")}>
                See More
              </button>
            </div>
          </section>

          {/* Testimonials */}
          <section className="testimonials">
            <h2>What Our Clients Say</h2>
            <div className="testimonial-list">
              {testimonials.map((t, i) => (
                <div key={i} className="testimonial-card">
                  <div className="testimonial-avatar">
                    <img src={`https://i.pravatar.cc/100?img=${i + 10}`} alt={t.name} />
                  </div>
                  <p className="testimonial-text">“{t.feedback}”</p>
                  <div className="stars">⭐⭐⭐⭐⭐</div>
                  <h4 className="testimonial-name">- {t.name}</h4>
                </div>
              ))}
            </div>
          </section>
        </>
      )}

      {/* ================= PRODUCTS PAGE ================= */}
      {nav === "products" && (
        <div className="products-page">
          <h2>Our Steel Products</h2>
          <div className="products-grid">
            {[
              { name: "Stainless Steel Pipes", img: "/slide1.jpeg" },
              { name: "Steel Rods", img: "/slide2.jpeg" },
              { name: "Steel Sheets", img: "/slide1.jpeg" },
              { name: "Steel Coils", img: "/slide2.jpeg" },
              { name: "Industrial Beams", img: "/slide1.jpeg" },
              { name: "Custom Fabrications", img: "/slide2.jpeg" },
            ].map((p, i) => (
              <div key={i} className="fancy-card">
                <div className="fancy-card-img">
                  <img src={p.img} alt={p.name} />
                </div>
                <div className="fancy-card-body">
                  <h3>{p.name}</h3>
                  <p>
                    Premium quality {p.name} available for industries, construction,
                    and custom projects.
                  </p>
                  <button className="buy-btn">Enquire Now</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* ================= CONTACT MODAL ================= */}
      {nav === "contact" && (
        <div className="modal-overlay">
          <div className="modal">
            <button className="close-btn" onClick={() => setNav("home")}>
              ✖
            </button>
            <h2>Contact Us</h2>
            <p>Choose an option to reach us quickly:</p>
            <div className="contact-options">
              <a
                href="mailto:info@indiansteel.com?subject=Product Inquiry"
                className="contact-btn email"
              >
                📧 Send Email
              </a>
              <a href="tel:+919876543210" className="contact-btn call">
                📞 Call the Company
              </a>
              <a
                href="https://wa.me/919876543210?text=Hello National Metal Co."
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn whatsapp"
              >
                💬 WhatsApp Us
              </a>
            </div>
          </div>
        </div>
      )}

      {/* ================= FOOTER ================= */}
      <footer className="footer">
        <div>
          <h3>NATIONAL METAL Co.</h3>
          <p>Leading steel manufacturers in India.</p>
          <h4>Our Branches</h4>
          <ul>
            <li>Mumbai</li>
            <li>Delhi</li>
            <li>Chennai</li>
            <li>Kolkata</li>
          </ul>
        </div>
        <div className="footer-map">
  <h3 style={{ textAlign: "center" }}>Our Location</h3>
  <iframe
    title="company-map"
    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d120576.64817910941!2d72.7766496!3d19.0821978!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7b63f96dfba21%3A0x6f3c3b899ec2e8b5!2sMumbai%2C%20Maharashtra%2C%20India!5e0!3m2!1sen!2sin!4v1695993560787!5m2!1sen!2sin"
    width="100%"
    height="200"
    style={{ border: 0 }}
    allowFullScreen=""
    loading="lazy"
    referrerPolicy="no-referrer-when-downgrade"
  ></iframe>
</div>

        <div>
          <h3>Contact Us</h3>
          <p>📞 +91 98765 43210</p>
          <p>✉ info@indiansteel.com</p>
          <p>📍 Mumbai, India</p>
        </div>
      </footer>

      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919876543210"
        target="_blank"
        rel="noopener noreferrer"
        className="whatsapp-btn"
      >
        💬
      </a>
    </div>
  );
}

export default App;
