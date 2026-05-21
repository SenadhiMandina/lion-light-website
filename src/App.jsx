import { useState } from "react";
import "./App.css";

import logo from "./assets/logo.jpeg";

import dashboard1 from "./assets/dashboard-1.jpeg";
import dashboard2 from "./assets/dashboard-2.jpeg";
import dashboard3 from "./assets/dashboard-3.jpeg";
import dashboard4 from "./assets/dashboard-4.jpeg";

import babyDiaper1 from "./assets/Baby_1.jpeg";
import babyDiaper2 from "./assets/Baby_2.jpeg";
import babyDiaper3 from "./assets/Baby_3.jpeg";
import babyDiaper4 from "./assets/Baby_4.jpeg";
import babyDiaper5 from "./assets/Baby_5.jpeg";

import cleaning1 from "./assets/Dishwasher_1.jpeg";
import cleaning2 from "./assets/Dishwasher_2.jpeg";
import cleaning3 from "./assets/Dishwasher_3.jpeg";
import cleaning4 from "./assets/Dishwasher_4.jpeg";


function App() {
    const products = [
        {
            id: 1,
            name: "Lion Light Car Wash",
            category: "Car Wash",
            price: "Rs. 1299",
            image: cleaning1,
            description: "Lion Light Car Wash is a premium car cleaning solution for a spotless shine.",
        },
        {
            id: 2,
            name: "Lion Light Dish Wash",
            category: "Dish Wash",
            price: "Rs. 999",
            image: cleaning2,
            description: "Lion Light Dish Wash is a premium dish cleaning solution for a spotless shine.",
        },
        {
            id: 3,
            name: "Lion Light Hand Wash",
            category: "Hand Wash",
            price: "Rs. 1099",
            image: cleaning3,
            description: "Lion Light Hand Wash is a premium hand cleaning solution for a spotless shine.",
        },
        {
            id: 4,
            name: "Lion Light Laundry Liquid",
            category: "Laundry Liquid",
            price: "Rs. 1099",
            image: cleaning4,
            description: "Lion Light Laundry Liquid is a premium laundry cleaning solution with rose fragrent.",
        },
        {
            id: 5,
            name: "Royal Baby Diaper Pack",
            category: "Baby Care",
            price: "Rs. 1980",
            image: babyDiaper1,
            description: "Royal Baby diaper pack suitable for daily baby care.",
        },
        {
            id: 6,
            name: "Royal Baby Diaper Pack",
            category: "Baby Care",
            price: "Rs. 4,800",
            image: babyDiaper2,
            description: "Royal Baby diaper pack suitable for daily baby care.",
        },
        {
            id: 7,
            name: "Royal Baby Diaper Pack",
            category: "Baby Care",
            price: "Rs. 1950",
            image: babyDiaper3,
            description: "Royal Baby diaper pack suitable for daily baby care.",
        },
        {
            id: 8,
            name: "Royal Baby Diaper Pack",
            category: "Baby Care",
            price: "Rs. 4,650",
            image: babyDiaper4,
            description: "Royal Baby diaper pack suitable for daily baby care.",
        },
        {
            id: 9,
            name: "Royal Baby Diaper Pack",
            category: "Baby Care",
            price: "Rs. 4,600",
            image: babyDiaper5,
            description: "Royal Baby diaper pack suitable for daily baby care.",
        },
    ];

    const [search, setSearch] = useState("");

    const filteredProducts = products.filter((product) =>
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase())
    );

    const orderProduct = (productName) => {
        alert(`You selected: ${productName}\nPlease fill the contact form to place your Lion Light order.`);

        setTimeout(() => {
            document.getElementById("contact")?.scrollIntoView({
                behavior: "smooth",
            });
        }, 300);
    };

    return (
        <div className="app">
            <header className="navbar">
                <div className="logo">
                    <img src={logo} alt="Lion Light" />
                    <span>Lion Light</span>
                </div>

                <nav>
                    <a href="#products">Products</a>
                    <a href="#dashboard">Dashboard</a>
                    <a href="#features">Features</a>
                    <a href="#faq">FAQ</a>
                    <a href="#contact" className="nav-btn">Contact</a>
                </nav>
            </header>

            <section className="hero">
                <div className="hero-content">
                    <p className="tag">Clean Living Simplified</p>
                    <h1>
                        Cleaning products for a <span>fresh and safe home.</span>
                    </h1>
                    <p className="hero-text">
                        Lion Light provides hand wash, detergent, cleaning sprays, napkins,
                        floor cleaners and daily cleaning essentials for homes, offices,
                        shops and restaurants.
                    </p>

                    <div className="hero-buttons">
                        <a href="#products" className="btn">Explore Products</a>
                        <a href="#contact" className="btn secondary">Order Now</a>
                    </div>
                </div>

                <div className="hero-card">
                    <div className="product-phone">
                        <div className="phone-top"></div>
                        <h3>Lion Light Store</h3>
                        <p className="status">Lion Light Product Dashboard</p>

                        <div className="phone-grid">
                            <div>🧴<span>Hand Wash</span></div>
                            <div>🫧<span>Detergent</span></div>
                            <div>🧽<span>Sprays</span></div>
                            <div>🧻<span>Napkins</span></div>
                        </div>
                    </div>

                    <div className="float-label label-one">Lion Light</div>
                    <div className="float-label label-two">Easy Ordering</div>
                    <div className="float-label label-three">Product Search</div>
                </div>
            </section>

            <div className="marquee">
                <span>
                    LION LIGHT · HAND WASH · CAR WASH · DETERGENT · CLEANING SPRAYS · NAPKINS · FLOOR CLEANER · DISH WASH · BULK ORDERS ·
                </span>
            </div>


            <section id="products" className="section">
                <div className="section-title">
                    <p>Products</p>
                    <h2>Our Cleaning Products</h2>
                    <span>
                        Search and view Lion Light cleaning products easily.
                    </span>
                </div>

                <div className="search-box">
                    <input
                        type="text"
                        placeholder="Search product by name or category..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                    />
                </div>

                <div className="product-grid">
                    {filteredProducts.map((product) => (
                        <div className="product-card" key={product.id}>
                            <div className="product-image-box">
                                <img src={product.image} alt={product.name} />
                            </div>
                            <p className="category">{product.category}</p>
                            <h3>{product.name}</h3>
                            <p className="description">{product.description}</p>
                            <h4>{product.price}</h4>
                            <button onClick={() => orderProduct(product.name)}>
                                Order Now
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            <section id="dashboard" className="dashboard-section">
                <div className="section-title">
                    <p>Lion Light</p>
                    <h2>Lion Light Business Products</h2>
                </div>

                <div className="dashboard-area">
                    <div className="phone phone-left">
                        <div className="phone-top"></div>
                        <div className="phone-split-layout">
                            <div className="phone-split-image">
                                <img src={dashboard1} alt="Lion Light product 1" className="phone-image" />
                            </div>
                            <div className="phone-split-image">
                                <img src={dashboard2} alt="Lion Light product 2" className="phone-image" />
                            </div>
                        </div>
                    </div>

                    <div className="phone phone-right">
                        <div className="phone-top"></div>
                        <div className="phone-split-layout">
                            <div className="phone-split-image">
                                <img src={dashboard3} alt="Lion Light product 3" className="phone-image" />
                            </div>
                            <div className="phone-split-image">
                                <img src={dashboard4} alt="Lion Light product 4" className="phone-image" />
                            </div>
                        </div>
                    </div>

                    <div className="dash-label d1">Search Products</div>
                    <div className="dash-label d2">Order Products</div>
                    <div className="dash-label d3">Customer Support</div>
                    <div className="dash-label d4">Lion Light Products</div>
                </div>
            </section>

            <section id="features" className="section features-section">
                <div className="section-title">
                    <p>Features</p>
                    <h2>Why Choose Lion Light?</h2>
                    <span>
                        Reliable cleaning products made for homes, offices, shops and everyday business needs.
                    </span>
                </div>

                <div className="feature-grid">
                    <div className="feature-card">
                        <div className="feature-icon">✨</div>
                        <h3>Quality Products</h3>
                        <p>Useful cleaning products for daily home and business use.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">💰</div>
                        <h3>Affordable Prices</h3>
                        <p>Good product value with reasonable prices for customers.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">📦</div>
                        <h3>Bulk Orders</h3>
                        <p>Suitable for shops, offices, restaurants and institutions.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">📱</div>
                        <h3>Easy Ordering</h3>
                        <p>Customers can contact quickly through phone, email or the form.</p>
                    </div>

                    <div className="feature-card">
                        <div className="feature-icon">🏠</div>
                        <h3>Home & Business</h3>
                        <p>Products can be used for both personal and commercial needs.</p>
                    </div>
                </div>
            </section>

            <section id="faq" className="faq-section">
                <div className="section-title">
                    <p>FAQ</p>
                    <h2>Frequently Asked Questions</h2>
                </div>

                <div className="faq-list">
                    <div className="faq-item">
                        <h3>How can I order products?</h3>
                        <p>You can contact us using the contact form or phone number.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Can I buy products in bulk?</h3>
                        <p>Yes, bulk orders are available for shops, offices and restaurants.</p>
                    </div>

                    <div className="faq-item">
                        <h3>Are the prices fixed?</h3>
                        <p>The prices are sample prices. You can change them later.</p>
                    </div>
                </div>
            </section>

            <section id="contact" className="contact-section">
                <div className="contact-content">
                    <div>
                        <p className="tag">Contact</p>
                        <h2>Ready to order products?</h2>
                        <p>
                            Send us a message and we will contact you with product details,
                            prices and delivery information.
                        </p>

                        <div className="contact-info">
                            <p>📞 +94 77 392 9189</p>
                            <p>✉️ lionlight609@gmail.com</p>
                            <p>📍 80 Sri Somarathna MW, Bellanwila, Boralasgamuwa</p>
                        </div>
                    </div>

                    <form
                        action="https://formsubmit.co/lionlight609@gmail.com"
                        method="POST"
                    >
                        <input
                            type="text"
                            name="name"
                            placeholder="Your Name"
                            required
                            minLength="2"
                        />

                        <input
                            type="email"
                            name="email"
                            placeholder="Your Email"
                            required
                        />

                        <textarea
                            name="message"
                            placeholder="Your Message"
                            required
                            minLength="10"
                        ></textarea>

                        <label className="privacy-check">
                            <input type="checkbox" name="privacy_agreement" required />
                            <span>
                                I agree that Lion Light can use my details to contact me about my message.
                            </span>
                        </label>

                        <p className="privacy-note">
                            Your information is kept private and will only be used to respond to your inquiry.
                        </p>

                        <input
                            type="hidden"
                            name="_subject"
                            value="New message from Lion Light website"
                        />

                        <input
                            type="hidden"
                            name="_captcha"
                            value="false"
                        />

                        <button type="submit">
                            Send Message
                        </button>
                    </form>
                </div>
            </section>

            <footer>
                <p>Copyright © 2026 Lion Light. All rights reserved.</p>
            </footer>
        </div>
    );
}

export default App;