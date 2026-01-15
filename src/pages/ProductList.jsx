import { useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import "./ProductList.css";

const ProductList = () => {
  const products = useSelector((state) => state.products.products);
  const navigate = useNavigate();

  return (
    <div className="product-list-container">
      <div className="header">
        <h1>📦 Product Inventory</h1>
        <Link to="/add" className="add-btn">
          ➕ Add Product
        </Link>
      </div>

      {products.length === 0 && (
        <p className="empty-text">No products added yet.</p>
      )}

      <div className="product-grid">
        {products.map((p) => (
          <div key={p.id} className="product-card">
            {/* Edit Icon */}
            <span
              className="edit-icon"
              title="Edit Product"
              onClick={() => navigate(`/edit/${p.id}`)}
            >
              ✏️
            </span>

            <h3 className="product-name">
              <Link to={`/edit/${p.id}`}>{p.name}</Link>
            </h3>

            <div className="product-info">
              <p>
                <strong>Category:</strong> {p.category}
              </p>
              <p>
                <strong>Unit:</strong> {p.unit}
              </p>
              <p>
                <strong>Expiry Date:</strong> {p.expiry}
              </p>
              <p>
                <strong>Total Cost:</strong> ₹{p.totalCost}
              </p>
              <p>
                <strong>Raw Materials:</strong> {p.materials.length}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProductList;
