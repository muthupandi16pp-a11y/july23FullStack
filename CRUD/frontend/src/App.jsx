// App.jsx
// Root component. Sets up the page layout: Navbar + routed pages,
// plus the global toast notification container.

import { Routes, Route } from "react-router-dom";
import { ToastContainer } from "react-toastify";

import Navbar from "./components/Navbar.jsx";
import Home from "./pages/Home.jsx";
import CRUD from "./pages/CRUD.jsx";

function App() {
  return (
    <div className="d-flex flex-column min-vh-100">
      <Navbar />

      <main className="flex-grow-1 container py-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/crud" element={<CRUD />} />
        </Routes>
      </main>

      <footer className="text-center py-3 text-muted small">
        &copy; {new Date().getFullYear()} CRUD App — Built with React &amp; FastAPI
      </footer>

      {/* Global toast notification container (success/error alerts) */}
      <ToastContainer position="top-right" autoClose={3000} theme="colored" />
    </div>
  );
}

export default App;
