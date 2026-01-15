import { useParams } from "react-router-dom";
import { useSelector } from "react-redux";
import ProductForm from "../components/ProductForm";

const EditProduct = () => {
  const { id } = useParams();
  const product = useSelector((state) =>
    state.products.products.find((p) => p.id === id)
  );

  return <ProductForm existingProduct={product} />;
};

export default EditProduct;
