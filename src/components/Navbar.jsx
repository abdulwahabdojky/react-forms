import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav style={{
      display: "flex",
      justifyContent: "space-around",
      padding: "1rem",
      backgroundColor: "#222",
      color: "#fff",
      fontFamily: "Arial, sans-serif"
    }}>
      <Link to="/" style={{ color: "#fff", textDecoration: "none" }}>Home</Link>
      <Link to="/register" style={{ color: "#fff", textDecoration: "none" }}>Register</Link>
      <Link to="/preferences" style={{ color: "#fff", textDecoration: "none" }}>Preferences</Link>
      <Link to="/login" style={{ color: "#fff", textDecoration: "none" }}>Login</Link>
    </nav>
  );
}
export default Navbar;
