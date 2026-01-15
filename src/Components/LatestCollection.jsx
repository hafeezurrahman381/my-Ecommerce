import React from "react";
import images1 from "../Assest/images1.jpg";
import images2 from "../Assest/images2.png";
import images3 from "../Assest/images3.png";
import images4 from "../Assest/images4.png";
import images5 from "../Assest/images5.jpg";
import images6 from "../Assest/images6.png";
import images7 from "../Assest/images7.png";
import images8 from "../Assest/images8.jpg";
import "./LatestCollection.css";

function LatestCollection() {
  const products = [
    { img: images1, name: "Men's Jacket", price: "$25" },
    { img: images2, name: "Long Lather Jacket", price: "$35" },
    { img: images3, name: "Leather Jacket", price: "$20" },
    { img: images4, name: "Women Jacket", price: "$40" },
    { img: images5, name: "Jacket", price: "$45" },
    { img: images6, name: "Child Outfit", price: "$15" },
    { img: images7, name: "Child Jacket", price: "$17" },
    { img: images8, name: " Jacket", price: "$20" },
  ];

  return (
    <div className="latest-collection">
      <h1>
        Latest <span>Collection</span>
      </h1>
      <p className="subtitle">New vibes, new styles!</p>
      <div className="product-grid">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <img src={product.img} alt={product.name} className="product-image" />
            <p className="product-name">{product.name}</p>
            <p className="product-price">{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default LatestCollection;
