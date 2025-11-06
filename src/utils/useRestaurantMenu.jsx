import React, { useEffect, useState } from "react";

function useRestaurantMenu(pid) {
  const [productInfos, setProductInfo] = useState(null);
  const fetchProductInfo = async () => {
    const data = await fetch("https://dummyjson.com/products/" + pid);
    const json = await data.json();
    setProductInfo(json);
  };

  useEffect(() => {
    fetchProductInfo();
  }, []);
  return productInfos;
}

export default useRestaurantMenu;
