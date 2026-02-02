import { BrowserRouter, Routes, Route, Link } from "react-router-dom";

function App() {
return (
<BrowserRouter>
<div>
<nav>
<Link to="/">Home</Link> |{" "}
<Link to="/about">About</Link> |{" "}
<Link to="/contact">Contact</Link>
</nav>

<Routes>
<Route path="/" element={<Home />} />
<Route path="/about" element={<About />} />
<Route path="/contact" element={<Contact />} />
</Routes>
</div>
</BrowserRouter>
);
}

function Home() {
return (
<div>
<h2>Tria Restaurant</h2>
<p>Welcome to Tria Restaurant, your premier destination for exquisite dining experiences.</p>
</div>
);
}

function About() {
return (
<div className="page">
<h2>About Tria Restaurant</h2>
<p>
Tria Restaurant has been serving our community with fresh, flavorful dishes made from high-quality ingredients.
Our mission is to provide a memorable dining experience for everyone who walks through our doors.
</p>
<p>
We pride ourselves on our cozy atmosphere, friendly staff, and carefully crafted menu that includes a wide range of appetizers, main courses, and desserts.
</p>

<h3>Our Menu</h3>
<ul>
<li><strong>Appetizers:</strong> Garlic Bread, Caesar Salad, Spring Rolls</li>
<li><strong>Main Courses:</strong> Grilled Salmon, Chicken Alfredo Pasta, Beef Steak</li>
<li><strong>Pizzas:</strong> Margherita, Pepperoni, Veggie Delight</li>
<li><strong>Desserts:</strong> Chocolate Lava Cake, Cheesecake, Ice Cream Sundae</li>
<li><strong>Beverages:</strong> Fresh Juice, Coffee, Soft Drinks</li>
</ul>

<p>
Sustainability and local sourcing are at the heart of our philosophy. We partner with local farmers and suppliers to ensure that our ingredients are fresh, seasonal, and responsibly sourced.
</p>
</div>
);
}


function Contact() {
return (
<div className="page">
<h2>Contact Us</h2>
<p>Visit us at Mulawin Sta. Cruz Occidental Mindoro.</p>
<p>Call us: 09934752473</p>
<p>Email: info@triarestaurant.com</p>
</div>
);
}

export default App;
