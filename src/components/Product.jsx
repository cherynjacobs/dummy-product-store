import React from "react";

function Product({ products }) {
  const { title, price, thumbnail, rating } = products;
  return (
    <div className="product">
      <img src={thumbnail} alt={title} />
      <h2>{title}</h2>
      <h3>${price}</h3>
      <h3>{rating} stars</h3>
      <h3></h3>
    </div>
  );
}

export default Product;
