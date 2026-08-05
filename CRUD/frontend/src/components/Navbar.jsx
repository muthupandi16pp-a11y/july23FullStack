// components/Navbar.jsx
// Top navigation bar showing the project name "CRUD" and page links.

import { NavLink } from "react-router-dom";
import { FaDatabase } from "react-icons/fa";

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg app-navbar py-3 sticky-top">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center gap-2 fs-4" to="/">
          <FaDatabase />
          <span>CRUD</span>
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
          aria-controls="navbarNav"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="navbarNav">
          <ul className="navbar-nav ms-auto gap-2">
            <li className="nav-item">
              <NavLink
                to="/"
                end
                className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
              >
                Home
              </NavLink>
            </li>
            <li className="nav-item">
              <NavLink
                to="/crud"
                className={({ isActive }) => "nav-link" + (isActive ? " active" : "")}
              >
                Manage Records
              </NavLink>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
