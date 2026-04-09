import { Link } from 'react-router-dom';

const Navbar = () => (
  <nav className="navbar">
    <div className="nav-logo">Sourabh Nath</div>
    <div className="nav-links">
      <Link to="/">Home</Link>
      <Link to="/education">Education</Link>
      <Link to="/skills">Skills</Link>
      <Link to="/weather">Weather</Link>
      <Link to="/contact">Contact</Link>
    </div>
  </nav>
);

export default Navbar;