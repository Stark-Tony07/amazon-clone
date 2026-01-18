import React from "react";
import "./ProductCard.css";

const ProductCard = ({ title, price, gst, image }) => {
  const gstAmount = (price * gst) / 100;
  const finalPrice = price + gstAmount;

  return (
    <div className="product">
      <p className="product__title">{title}</p>

      <img src={image} alt={title} />

      <div className="product__price">
        <p>Base Price: ₹{price}</p>
        <p>GST ({gst}%): ₹{gstAmount.toFixed(2)}</p>
        <strong>Total: ₹{finalPrice.toFixed(2)}</strong>
      </div>

      <button>Add to Cart</button>
    </div>
  );
};

export default ProductCard;
