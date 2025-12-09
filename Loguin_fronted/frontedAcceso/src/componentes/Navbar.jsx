import { Link } from "react-router-dom";
import "../App.css";

function Navbar() {
  return (
    <header className="nav-container">
      <nav className="nav-content">
        <Link to="/" className="nav-logo">GxNova</Link>

        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/login">Login</Link></li>
          <li><Link to="/register" className="btn-register">Register</Link></li>
        </ul>
      </nav>
    </header>
  );
}

export default Navbar;
