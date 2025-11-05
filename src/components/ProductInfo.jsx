import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Shimmer from "./Shimmer";

function ProductInfo() {
  const [productInfos, setProductInfo] = useState(null);
  const { pid } = useParams();
  const fetchProductInfo = async () => {
    const data = await fetch("https://dummyjson.com/products/" + pid);
    const json = await data.json();
    setProductInfo(json);
  };

  useEffect(() => {
    fetchProductInfo();
  }, []);
  if (!productInfos) {
    return <Shimmer />;
  }

  return (
    <div className="products-info">
      <img src={productInfos.thumbnail} alt={productInfos.title} />
      <h1>{productInfos.title}</h1>
      <h3>{productInfos.price}</h3>
      <h4>{productInfos.description}</h4>
    </div>
  );
}

export default ProductInfo;
