import React from "react";
import images9 from "../Assest/images9.png";
import images10 from "../Assest/images10.png";
import images11 from "../Assest/images11.png";
import images12 from "../Assest/images12.png";
import "./BestSeller.css"; // We'll create this CSS file

function BestSeller() {
  const products = [
    { img: images9, name: "Formal Dress  Man", price: "$25" },
    { img: images10, name: "Formal Dress  Woman", price: "$65" },
    { img: images11, name: "Formal Dress  Child", price: "$25" },
    { img: images12, name: "Woman", price: "$55" },
  ];

  return (
    <div className="best-seller">
      <h1>
        Best <span>Sellers</span>
      </h1>
      <p className="para">Discover our top picks that everyone’s loving!</p>

      <div className="products">
        {products.map((product, index) => (
          <div className="product-card" key={index}>
            <img src={product.img} alt={product.name} />
            <p className="product-name">{product.name}</p>
            <p className="product-price">{product.price}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default BestSeller;
