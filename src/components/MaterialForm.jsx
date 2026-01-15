import { calculateMaterialAmounts } from "../utils/calculations";
import "./MaterialForm.css";

const MaterialForm = ({ material, index, materials, setMaterials }) => {
  const handleChange = (field, value) => {
    const updated = materials.map((mat, i) => {
      if (i !== index) return mat;

      const updatedMaterial = {
        ...mat,
        [field]: value,
      };

      const qty = Number(updatedMaterial.quantity) || 0;
      const price = Number(updatedMaterial.price) || 0;

      const { totalPrice, tax, totalAmount } = calculateMaterialAmounts(
        qty,
        price
      );

      return {
        ...updatedMaterial,
        totalPrice,
        tax,
        totalAmount,
      };
    });

    setMaterials(updated);
  };

  return (
    <div className="material-card">
      <h4>Raw Material {index + 1}</h4>

      <div className="form-group">
        <label>Material ID</label>
        <input
          type="text"
          value={material.materialId}
          onChange={(e) => handleChange("materialId", e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Material Name</label>
        <input
          type="text"
          value={material.name}
          onChange={(e) => handleChange("name", e.target.value)}
        />
      </div>

      <div className="form-group">
        <label>Unit of Measure</label>
        <select
          value={material.unit}
          onChange={(e) => handleChange("unit", e.target.value)}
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
      </div>

      <div className="row">
        <div className="form-group">
          <label>Quantity</label>
          <input
            type="number"
            value={material.quantity}
            onChange={(e) => handleChange("quantity", e.target.value)}
          />
        </div>

        <div className="form-group">
          <label>Price / Unit (₹)</label>
          <input
            type="number"
            value={material.price}
            onChange={(e) => handleChange("price", e.target.value)}
          />
        </div>
      </div>

      <div className="amounts">
        <p>Total Price: ₹{material.totalPrice}</p>
        <p>Tax (10%): ₹{material.tax}</p>
        <p>
          <strong>Total Amount: ₹{material.totalAmount}</strong>
        </p>
      </div>
    </div>
  );
};

export default MaterialForm;
