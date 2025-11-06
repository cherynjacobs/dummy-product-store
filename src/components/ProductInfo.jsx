import { useParams } from "react-router-dom";
import Shimmer from "./Shimmer";
import useRestaurantMenu from "../utils/useRestaurantMenu";

function ProductInfo() {
  const { pid } = useParams();
  const productInfos = useRestaurantMenu(pid);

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
