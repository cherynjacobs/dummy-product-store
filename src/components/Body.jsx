import React, { useEffect, useState } from "react";
import Product from "./Product";
import Shimmer from "./Shimmer";
import { Link } from "react-router-dom";

function Body() {
  const [product, setProduct] = useState([]);
  const [searchText, setSearchText] = useState("");
  const [copyProduct, setCopyProduct] = useState([]);

  const fetchProduct = async () => {
    const data = await fetch("https://dummyjson.com/products");
    const json = await data.json();
    setProduct(json.products);
    setCopyProduct(json.products);
  };

  useEffect(() => {
    fetchProduct();
  }, []);

  const handlefilter = () => {
    const filteredProduct = product.filter((pro) => pro.rating > 4);
    setCopyProduct(filteredProduct);
  };
  if (product.length === 0) {
    return <Shimmer />;
  }

  const handleSearch = () => {
    const searchProduct = product.filter((pro) =>
      pro.title.toLowerCase().includes(searchText.toLowerCase())
    );
    setCopyProduct(searchProduct);
  };

  return (
    <div className="body">
      <div className="filter-container">
        <button
          className="filter"
          onClick={() => {
            handlefilter();
          }}
        >
          Top Rated Restaurant
        </button>
        <div className="search">
          <input
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
          <button className="searchBtn" onClick={() => handleSearch()}>
            Search
          </button>
        </div>
      </div>
      <div className="product-container">
        {copyProduct.map((pro) => {
          return (
            <Link to={`/products/${pro.id}`}>
              {" "}
              <Product key={pro.id} products={pro} />;
            </Link>
          );
        })}
      </div>
    </div>
  );
}

export default Body;
