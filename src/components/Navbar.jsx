import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav style={styles.nav}>
      <div style={styles.left}>
        <span style={styles.title}>📦 Vibeosys Inventory</span>
      </div>

      <div style={styles.right}>
        <Link to="/" style={styles.link}>
          Product List
        </Link>
        <Link to="/add" style={styles.link}>
          Add Product
        </Link>
      </div>
    </nav>
  );
};

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "12px 24px",
    backgroundColor: "#1e293b",
    color: "#fff",
  },
  title: {
    fontSize: "18px",
    fontWeight: "bold",
  },
  link: {
    color: "#fff",
    textDecoration: "none",
    marginLeft: "20px",
    fontSize: "14px",
  },
};

export default Navbar;
