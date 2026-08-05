// pages/Home.jsx
// Landing page introducing the CRUD app with a call-to-action to the CRUD page.

import { Link } from "react-router-dom";
import { FaArrowRight, FaBolt, FaShieldAlt, FaSearch } from "react-icons/fa";

function Home() {
  return (
    <div>
      <section className="hero-section mb-5">
        <h1 className="display-5 fw-bold mb-3">Welcome to CRUD</h1>
        <p className="lead mb-4">
          A modern full-stack CRUD application built with React, Vite and FastAPI.
          Create, read, update and delete user records with a clean, responsive interface.
        </p>
        <Link to="/crud" className="btn btn-light btn-lg fw-semibold">
          Manage Records <FaArrowRight className="ms-2" />
        </Link>
      </section>

      <div className="row g-4">
        <div className="col-md-4">
          <div className="app-card h-100 text-center">
            <FaBolt size={32} className="text-primary mb-3" />
            <h5>Fast &amp; Modern</h5>
            <p className="text-muted mb-0">
              Powered by React + Vite on the frontend and FastAPI on the backend for a
              snappy experience.
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="app-card h-100 text-center">
            <FaShieldAlt size={32} className="text-primary mb-3" />
            <h5>Validated &amp; Reliable</h5>
            <p className="text-muted mb-0">
              Robust form validation on both frontend and backend keeps your data clean.
            </p>
          </div>
        </div>
        <div className="col-md-4">
          <div className="app-card h-100 text-center">
            <FaSearch size={32} className="text-primary mb-3" />
            <h5>Search, Sort &amp; Paginate</h5>
            <p className="text-muted mb-0">
              Quickly find records with search, sorting and pagination built right in.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
