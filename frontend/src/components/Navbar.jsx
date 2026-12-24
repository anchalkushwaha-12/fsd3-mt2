import { NavLink, Link } from 'react-router-dom';

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <Link to="/" className="brand">
          Campus Facility Complaints
        </Link>
        <nav aria-label="Primary navigation">
          <ul className="nav-links">
            <li>
              <NavLink to="/" end className="nav-link">
                Dashboard
              </NavLink>
            </li>
            <li>
              <NavLink to="/submit" className="nav-link">
                Submit Complaint
              </NavLink>
            </li>
            <li>
              <NavLink to="/complaints" className="nav-link">
                All Complaints
              </NavLink>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
