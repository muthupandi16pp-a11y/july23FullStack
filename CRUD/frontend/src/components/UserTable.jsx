// components/UserTable.jsx
// Renders the responsive data table of users with Edit/Delete actions.
// Delete shows a confirmation dialog (via a Bootstrap modal) before proceeding.

import { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";

function UserTable({ users, onEdit, onDeleteConfirmed }) {
  const [userToDelete, setUserToDelete] = useState(null);

  const requestDelete = (user) => setUserToDelete(user);
  const cancelDelete = () => setUserToDelete(null);
  const confirmDelete = () => {
    if (userToDelete) {
      onDeleteConfirmed(userToDelete.id);
      setUserToDelete(null);
    }
  };

  if (users.length === 0) {
    return (
      <div className="app-card text-center text-muted py-5">
        No records found. Try adjusting your search or add a new record above.
      </div>
    );
  }

  return (
    <>
      <div className="table-responsive-wrapper">
        <table className="table table-hover align-middle mb-0 crud-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Age</th>
              <th>Phone</th>
              <th className="text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.id}>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.age}</td>
                <td>{user.phone}</td>
                <td>
                  <div className="d-flex justify-content-center gap-2">
                    <button
                      className="btn btn-sm btn-outline-primary"
                      onClick={() => onEdit(user)}
                      title="Edit"
                    >
                      <FaEdit />
                    </button>
                    <button
                      className="btn btn-sm btn-outline-danger"
                      onClick={() => requestDelete(user)}
                      title="Delete"
                    >
                      <FaTrash />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* ---- Delete confirmation modal ---- */}
      {userToDelete && (
        <div
          className="modal d-block"
          tabIndex="-1"
          style={{ background: "rgba(0,0,0,0.5)" }}
          onClick={cancelDelete}
        >
          <div className="modal-dialog modal-dialog-centered" onClick={(e) => e.stopPropagation()}>
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Confirm Deletion</h5>
                <button type="button" className="btn-close" onClick={cancelDelete}></button>
              </div>
              <div className="modal-body">
                Are you sure you want to delete <strong>{userToDelete.name}</strong>? This
                action cannot be undone.
              </div>
              <div className="modal-footer">
                <button className="btn btn-outline-secondary" onClick={cancelDelete}>
                  Cancel
                </button>
                <button className="btn btn-danger" onClick={confirmDelete}>
                  Delete
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export default UserTable;
