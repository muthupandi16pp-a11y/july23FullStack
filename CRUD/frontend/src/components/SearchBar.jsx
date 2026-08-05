// components/SearchBar.jsx
// Search input for filtering records by name, plus sort controls.

import { FaSearch, FaSort } from "react-icons/fa";

function SearchBar({ searchTerm, onSearchChange, sortField, sortOrder, onSortChange }) {
  const handleSortFieldChange = (e) => {
    onSortChange(e.target.value, sortOrder);
  };

  const toggleSortOrder = () => {
    onSortChange(sortField, sortOrder === "asc" ? "desc" : "asc");
  };

  return (
    <div className="app-card mb-4 d-flex flex-wrap gap-3 align-items-center justify-content-between">
      <div className="input-group" style={{ maxWidth: "320px" }}>
        <span className="input-group-text bg-white">
          <FaSearch className="text-muted" />
        </span>
        <input
          type="text"
          className="form-control"
          placeholder="Search by name..."
          value={searchTerm}
          onChange={(e) => onSearchChange(e.target.value)}
        />
      </div>

      <div className="d-flex align-items-center gap-2">
        <label className="form-label mb-0 text-muted small">Sort by:</label>
        <select className="form-select form-select-sm" value={sortField} onChange={handleSortFieldChange}>
          <option value="name">Name</option>
          <option value="age">Age</option>
        </select>
        <button
          type="button"
          className="btn btn-outline-primary btn-sm d-flex align-items-center gap-1"
          onClick={toggleSortOrder}
          title="Toggle sort order"
        >
          <FaSort /> {sortOrder === "asc" ? "Asc" : "Desc"}
        </button>
      </div>
    </div>
  );
}

export default SearchBar;
