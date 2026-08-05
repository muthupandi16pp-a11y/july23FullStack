// pages/CRUD.jsx
// Main page for managing User records: fetches data from the FastAPI backend
// and wires together the form, search bar, table, and pagination components.

import { useEffect, useMemo, useState } from "react";
import { toast } from "react-toastify";

import UserForm from "../components/UserForm.jsx";
import UserTable from "../components/UserTable.jsx";
import SearchBar from "../components/SearchBar.jsx";
import Pagination from "../components/Pagination.jsx";
import { getUsers, createUser, updateUser, deleteUser } from "../services/api.js";

const PAGE_SIZE = 5;

function CRUD() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [editingUser, setEditingUser] = useState(null);

  const [searchTerm, setSearchTerm] = useState("");
  const [sortField, setSortField] = useState("name");
  const [sortOrder, setSortOrder] = useState("asc");
  const [currentPage, setCurrentPage] = useState(1);

  // ---- Fetch all users from the backend ----
  const fetchUsers = async () => {
    setLoading(true);
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to load records."));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  // ---- Create or Update depending on whether we're editing ----
  const handleSubmit = async (payload) => {
    setSubmitting(true);
    try {
      if (editingUser) {
        await updateUser(editingUser.id, payload);
        toast.success("Record updated successfully!");
        setEditingUser(null);
      } else {
        await createUser(payload);
        toast.success("Record added successfully!");
      }
      await fetchUsers();
    } catch (err) {
      toast.error(getErrorMessage(err, "Something went wrong while saving the record."));
    } finally {
      setSubmitting(false);
    }
  };

  // ---- Delete ----
  const handleDeleteConfirmed = async (id) => {
    try {
      await deleteUser(id);
      toast.success("Record deleted successfully!");
      if (editingUser?.id === id) setEditingUser(null);
      await fetchUsers();
    } catch (err) {
      toast.error(getErrorMessage(err, "Failed to delete record."));
    }
  };

  const handleEdit = (user) => {
    setEditingUser(user);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleCancelEdit = () => setEditingUser(null);

  const handleSortChange = (field, order) => {
    setSortField(field);
    setSortOrder(order);
    setCurrentPage(1);
  };

  const handleSearchChange = (value) => {
    setSearchTerm(value);
    setCurrentPage(1);
  };

  // ---- Derived: filtered + sorted + paginated list ----
  const filteredSortedUsers = useMemo(() => {
    let result = users.filter((u) =>
      u.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
    );

    result = [...result].sort((a, b) => {
      let valA = a[sortField];
      let valB = b[sortField];

      if (typeof valA === "string") {
        valA = valA.toLowerCase();
        valB = valB.toLowerCase();
      }

      if (valA < valB) return sortOrder === "asc" ? -1 : 1;
      if (valA > valB) return sortOrder === "asc" ? 1 : -1;
      return 0;
    });

    return result;
  }, [users, searchTerm, sortField, sortOrder]);

  const totalPages = Math.max(1, Math.ceil(filteredSortedUsers.length / PAGE_SIZE));
  const paginatedUsers = filteredSortedUsers.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  return (
    <div>
      <h2 className="mb-4">Manage Records</h2>

      <UserForm
        editingUser={editingUser}
        onSubmit={handleSubmit}
        onCancelEdit={handleCancelEdit}
        submitting={submitting}
      />

      <SearchBar
        searchTerm={searchTerm}
        onSearchChange={handleSearchChange}
        sortField={sortField}
        sortOrder={sortOrder}
        onSortChange={handleSortChange}
      />

      {loading ? (
        <div className="spinner-container">
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Loading...</span>
          </div>
        </div>
      ) : (
        <>
          <UserTable
            users={paginatedUsers}
            onEdit={handleEdit}
            onDeleteConfirmed={handleDeleteConfirmed}
          />
          <Pagination
            currentPage={currentPage}
            totalPages={totalPages}
            onPageChange={setCurrentPage}
          />
        </>
      )}
    </div>
  );
}

/** Extracts a readable error message from an Axios error, falling back to a default. */
function getErrorMessage(err, fallback) {
  return err?.response?.data?.detail || fallback;
}

export default CRUD;
