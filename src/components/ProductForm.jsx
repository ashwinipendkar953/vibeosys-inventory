import { useState, useEffect } from "react";
import { useDispatch } from "react-redux";
import { addProduct, updateProduct } from "../redux/productSlice";
import { calculateProductTotal } from "../utils/calculations";
import { isFutureDate } from "../utils/dateUtils";
import MaterialForm from "./MaterialForm";
import { v4 as uuid } from "uuid";
import { useNavigate } from "react-router-dom";
import "./ProductForm.css";

const ProductForm = ({ existingProduct }) => {
  const [name, setName] = useState(existingProduct?.name || "");
  const [unit, setUnit] = useState(existingProduct?.unit || "");
  const [category, setCategory] = useState(existingProduct?.category || "");
  const [expiry, setExpiry] = useState(existingProduct?.expiry || "");
  const [materials, setMaterials] = useState(existingProduct?.materials || []);
  const [totalCost, setTotalCost] = useState(0);

  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    setTotalCost(calculateProductTotal(materials));
  }, [materials]);

  const addMaterial = () => {
    setMaterials([
      ...materials,
      {
        materialId: "",
        name: "",
        unit: "",
        quantity: 0,
        price: 0,
        totalPrice: 0,
        tax: 0,
        totalAmount: 0,
      },
    ]);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Product name is required";
    }

    if (!unit) {
      newErrors.unit = "Unit of measure is required";
    }

    if (!category) {
      newErrors.category = "Category is required";
    }

    if (!expiry) {
      newErrors.expiry = "Expiry date is required";
    } else if (!isFutureDate(expiry)) {
      newErrors.expiry = "Expiry date must be a future date";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) return;

    const product = {
      id: existingProduct?.id || uuid(),
      name,
      unit,
      category,
      expiry,
      materials,
      totalCost,
    };

    existingProduct
      ? dispatch(updateProduct(product))
      : dispatch(addProduct(product));

    navigate("/");
  };

  return (
    <div className="product-form">
      <div className="form-header">
        <h2>{existingProduct ? "Update Product" : "Add Product"}</h2>
        <button className="save-btn" onClick={handleSubmit}>
          {existingProduct ? "Update" : "Save"}
        </button>
      </div>

      <div className="form-group">
        <label>Product Name *</label>
        <input
          type="text"
          value={name}
          onChange={(e) => {
            setName(e.target.value);
            setErrors({ ...errors, name: "" });
          }}
        />
        {errors.name && <span className="error-text">{errors.name}</span>}
      </div>

      <div className="row">
        <div className="form-group">
          <label>Unit of Measure *</label>
          <select
            value={unit}
            onChange={(e) => {
              setUnit(e.target.value);
              setErrors({ ...errors, unit: "" });
            }}
          >
            <option value="">Select</option>
            <option>ml</option>
            <option>ltr</option>
            <option>gm</option>
            <option>kg</option>
            <option>mtr</option>
            <option>mm</option>
            <option>box</option>
            <option>units</option>
          </select>
          {errors.unit && <span className="error-text">{errors.unit}</span>}
        </div>

        <div className="form-group">
          <label>Category *</label>
          <select
            value={category}
            onChange={(e) => {
              setCategory(e.target.value);
              setErrors({ ...errors, category: "" });
            }}
          >
            <option value="">Select</option>
            <option>Finished</option>
            <option>Semi Finished</option>
            <option>Subsidiary</option>
          </select>
          {errors.category && (
            <span className="error-text">{errors.category}</span>
          )}
        </div>
      </div>

      <div className="form-group">
        <label>Expiry Date *</label>
        <input
          type="date"
          value={expiry}
          onChange={(e) => {
            setExpiry(e.target.value);
            setErrors({ ...errors, expiry: "" });
          }}
        />
        {errors.expiry && <span className="error-text">{errors.expiry}</span>}
      </div>

      <button className="add-material-btn" onClick={addMaterial}>
        + Add Raw Material
      </button>

      {materials.map((m, i) => (
        <MaterialForm
          key={i}
          material={m}
          index={i}
          materials={materials}
          setMaterials={setMaterials}
        />
      ))}

      <div className="total-cost">
        <strong>Product Total Cost: ₹{totalCost}</strong>
      </div>
    </div>
  );
};

export default ProductForm;
