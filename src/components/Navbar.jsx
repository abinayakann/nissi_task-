import { Link } from 'react-router-dom';
import './Navbar.css';

const Navbar = () => {
  return (
    <nav className="navbar">
      <h2>User Dashboard</h2>
      <div className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/display">Display Data</Link>
        <Link to="/input">Input Data</Link>
      </div>
    </nav>
  );
};

export default Navbar;