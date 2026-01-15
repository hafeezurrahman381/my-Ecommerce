import NavBar from "../Components/NavBar";
import Footer from "../Components/Footer";
import { useContext, useState } from "react";
import { CartContext } from "../context/CartContext";
import { useNavigate } from "react-router-dom";

import images1 from "../Assest/images1.jpg";
import images2 from "../Assest/images2.png";
import images3 from "../Assest/images3.png";
import images4 from "../Assest/images4.png";
import images5 from "../Assest/images5.jpg";
import images6 from "../Assest/images6.png";
import images7 from "../Assest/images7.png";
import images8 from "../Assest/images8.jpg";
import images13 from "../Assest/images13.png";
import images14 from "../Assest/images14.png";
import images15 from "../Assest/images15.png";
import images16 from "../Assest/images16.png";
import images17 from "../Assest/images17.png";
import images18 from "../Assest/images18.png";
import images19 from "../Assest/images19.png";
import images20 from "../Assest/images20.png";
import images21 from "../Assest/images21.png";
import images22 from "../Assest/images22.png";
import images23 from "../Assest/images23.png";
import images24 from "../Assest/images24.png";
import images25 from "../Assest/images25.png";
import images26 from "../Assest/images26.png";
import images27 from "../Assest/images27.png";
import images28 from "../Assest/images28.png";
import images29 from "../Assest/images29.png";
import images30 from "../Assest/images30.png";
import images31 from "../Assest/images31.png";
import images32 from "../Assest/images32.png";
import images33 from "../Assest/images33.png";
import images34 from "../Assest/images34.png";
import images35 from "../Assest/images35.png";
import images36 from "../Assest/images36.png";
import images37 from "../Assest/images37.png";

import "./Collection.css";

function Collection() {
  const navigate = useNavigate();
  const [category, setCategory] = useState("");
  const [type, setType] = useState("");
  const { addToCart } = useContext(CartContext);

  // SEARCH STATES
  const [showSearch, setShowSearch] = useState(false);
  const [searchTerm, setSearchTerm] = useState("");

  const products = [
    { img: images1, name: "Men's Jacket", price: "$25", category: "men", type: "winterwear" },
    { img: images2, name: "Long Leather Jacket", price: "$35", category: "men", type: "winterwear" },
    { img: images3, name: "Leather Jacket", price: "$20", category: "women", type: "winterwear" },
    { img: images4, name: "Women Jacket", price: "$40", category: "women", type: "winterwear" },
    { img: images5, name: "Stylish Jacket", price: "$45", category: "men", type: "topwear" },
    { img: images6, name: "Child Outfit", price: "$15", category: "kids", type: "topwear" },
    { img: images7, name: "Child Jacket", price: "$17", category: "kids", type: "winterwear" },
    { img: images8, name: "Casual Jacket", price: "$20", category: "kids", type: "winterwear" },
    { img: images13, name: "Shirt", price: "$20", category: "kids", type: "topwear" },
    { img: images14, name: "Hoodies", price: "$23", category: "kids", type: "topwear" },
    { img: images15, name: "Shirt", price: "$22", category: "kids", type: "topwear" },
    { img: images16, name: "Trouser", price: "$24", category: "kids", type: "bottomwear" },
    { img: images17, name: "Jeans", price: "$14", category: "kids", type: "bottomwear" },
    { img: images18, name: "Jeans", price: "$11", category: "kids", type: "bottomwear" },
    { img: images19, name: "6 pocket Trouser", price: "$55", category: "kids", type: "bottomwear" },
    { img: images20, name: "Track Suit", price: "$15", category: "kids", type: "winterwear" },
    { img: images21, name: "Puffer Jacket", price: "$25", category: "kids", type: "winterwear" },
    { img: images22, name: "Track Suit", price: "$26", category: "kids", type: "winterwear" },
    { img: images23, name: "Puffer Jacket", price: "$28", category: "women", type: "winterwear" },
    { img: images24, name: "Long Coat", price: "$60", category: "women", type: "winterwear" },
    { img: images25, name: "Dress for Women", price: "$20", category: "women", type: "bottomwear" },
    { img: images26, name: "Dress for Women", price: "$25", category: "women", type: "bottomwear" },
    { img: images27, name: "Dress for Women", price: "$28", category: "women", type: "bottomwear" },
    { img: images28, name: "Dress for Women", price: "$58", category: "women", type: "bottomwear" },
    { img: images25, name: "Dress for Women", price: "$20", category: "women", type: "topwear" },
    { img: images26, name: "Dress for Women", price: "$25", category: "women", type: "topwear" },
    { img: images27, name: "Dress for Women", price: "$28", category: "women", type: "topwear" },
    { img: images28, name: "Dress for Women", price: "$58", category: "women", type: "topwear" },
    { img: images29, name: "Man", price: "$38", category: "men", type: "topwear" },
    { img: images30, name: "T-Shirt", price: "$32", category: "men", type: "topwear" },
    { img: images31, name: "T-Shirt", price: "$22", category: "men", type: "topwear" },
    { img: images32, name: "Dress Pant", price: "$27", category: "men", type: "bottomwear" },
    { img: images33, name: "Jeans Pant", price: "$29", category: "men", type: "bottomwear" },
    { img: images34, name: "6 Pocket Trouser", price: "$69", category: "men", type: "bottomwear" },
    { img: images35, name: "Slim Fit Trouser", price: "$29", category: "men", type: "bottomwear" },
    { img: images36, name: "Jacket", price: "$22", category: "men", type: "winterwear" },
    { img: images37, name: "Jacket", price: "$26", category: "men", type: "winterwear" },
  ];

  const filteredProducts = products.filter((product) => {
    return (
      (category === "" || product.category === category) &&
      (type === "" || product.type === type)
    );
  });

  const searchedProducts = filteredProducts.filter((product) =>
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  // ✅ Handle Add to Cart with login check
  const handleAddToCart = (product) => {
    const token = localStorage.getItem("token"); // check if logged in
    if (token) {
      addToCart(product);
    } else {
      // redirect to login/signup page with redirect back to collection
      navigate("/login", { state: { redirectTo: "/collection" } });
    }
  };

  return (
    <div>
      <NavBar />

      {/* SEARCH ICON */}
      <div className="search-icon" onClick={() => setShowSearch(true)}>🔍</div>

      {/* SEARCH OVERLAY */}
      {showSearch && (
        <div className="search-overlay">
          <div className="search-box">
            <span className="close-search" onClick={() => setShowSearch(false)}>✖</span>

            <input
              type="text"
              placeholder="Search in collection..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />

            <div className="search-results">
              {searchedProducts.map((item, index) => (
                <div className="search-item" key={index}>
                  <img src={item.img} alt={item.name} />
                  <div>
                    <p>{item.name}</p>
                    <span>{item.price}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      <div className="collection-page">
        <h1 className="title">
          All <span>Collection</span>
        </h1>

        <div className="collection-layout">
          <div className="filter-wrapper">
            <div className="filter-box">
              <h3>Categories</h3>
              <label><input type="checkbox" checked={category==="men"} onChange={()=>setCategory(category==="men"?"":"men")} /> Men</label>
              <label><input type="checkbox" checked={category==="women"} onChange={()=>setCategory(category==="women"?"":"women")} /> Women</label>
              <label><input type="checkbox" checked={category==="kids"} onChange={()=>setCategory(category==="kids"?"":"kids")} /> Kids</label>
            </div>

            <div className="filter-box">
              <h3>Type</h3>
              <label><input type="checkbox" checked={type==="topwear"} onChange={()=>setType(type==="topwear"?"":"topwear")} /> Topwear</label>
              <label><input type="checkbox" checked={type==="bottomwear"} onChange={()=>setType(type==="bottomwear"?"":"bottomwear")} /> Bottomwear</label>
              <label><input type="checkbox" checked={type==="winterwear"} onChange={()=>setType(type==="winterwear"?"":"winterwear")} /> Winterwear</label>
            </div>
          </div>

          <div className="products-grid-1">
            {searchedProducts.map((product, index) => (
              <div className="product-card-1" key={index}>
                <img src={product.img} alt={product.name} />
                <h4>{product.name}</h4>
                <p>{product.price}</p>
                <button
                  className="add-cart-btn"
                  onClick={() => handleAddToCart(product)}
                >
                  Add to Cart
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
}

export default Collection;



