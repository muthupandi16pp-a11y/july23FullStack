// components/UserForm.jsx
// Form used to both ADD a new record and EDIT an existing one.
// `editingUser` (if provided) pre-fills the form and switches it to "update" mode.

import { useEffect, useState } from "react";
import { FaPlus, FaSave, FaTimes } from "react-icons/fa";

const EMPTY_FORM = { name: "", email: "", age: "", phone: "" };

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function UserForm({ editingUser, onSubmit, onCancelEdit, submitting }) {
  const [form, setForm] = useState(EMPTY_FORM);
  const [errors, setErrors] = useState({});

  // When a record is selected for editing, populate the form with its values.
  useEffect(() => {
    if (editingUser) {
      setForm({
        name: editingUser.name,
        email: editingUser.email,
        age: String(editingUser.age),
        phone: editingUser.phone,
      });
      setErrors({});
    } else {
      setForm(EMPTY_FORM);
    }
  }, [editingUser]);

  const validate = () => {
    const newErrors = {};

    if (!form.name.trim()) newErrors.name = "Name is required";

    if (!form.email.trim()) {
      newErrors.email = "Email is required";
    } else if (!EMAIL_REGEX.test(form.email.trim())) {
      newErrors.email = "Enter a valid email address";
    }

    if (!form.age || Number(form.age) <= 0) {
      newErrors.age = "Age must be greater than 0";
    }

    if (!form.phone.trim()) newErrors.phone = "Phone number is required";

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onSubmit({
      name: form.name.trim(),
      email: form.email.trim(),
      age: Number(form.age),
      phone: form.phone.trim(),
    });

    if (!editingUser) setForm(EMPTY_FORM);
  };

  return (
    <form className="app-card mb-4" onSubmit={handleSubmit} noValidate>
      <h5 className="mb-3">{editingUser ? "Edit Record" : "Add New Record"}</h5>

      <div className="row g-3">
        <div className="col-md-6">
          <label className="form-label">Name</label>
          <input
            type="text"
            name="name"
            className={`form-control ${errors.name ? "is-invalid" : ""}`}
            value={form.name}
            onChange={handleChange}
            placeholder="e.g. Jane Doe"
          />
          {errors.name && <div className="invalid-feedback">{errors.name}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label">Email</label>
          <input
            type="email"
            name="email"
            className={`form-control ${errors.email ? "is-invalid" : ""}`}
            value={form.email}
            onChange={handleChange}
            placeholder="e.g. jane@example.com"
          />
          {errors.email && <div className="invalid-feedback">{errors.email}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label">Age</label>
          <input
            type="number"
            name="age"
            min="1"
            className={`form-control ${errors.age ? "is-invalid" : ""}`}
            value={form.age}
            onChange={handleChange}
            placeholder="e.g. 28"
          />
          {errors.age && <div className="invalid-feedback">{errors.age}</div>}
        </div>

        <div className="col-md-6">
          <label className="form-label">Phone</label>
          <input
            type="text"
            name="phone"
            className={`form-control ${errors.phone ? "is-invalid" : ""}`}
            value={form.phone}
            onChange={handleChange}
            placeholder="e.g. +1 555 123 4567"
          />
          {errors.phone && <div className="invalid-feedback">{errors.phone}</div>}
        </div>
      </div>

      <div className="mt-4 d-flex gap-2">
        <button type="submit" className="btn btn-primary-custom" disabled={submitting}>
          {editingUser ? <FaSave className="me-2" /> : <FaPlus className="me-2" />}
          {editingUser ? "Update Record" : "Add Record"}
        </button>

        {editingUser && (
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={onCancelEdit}
            disabled={submitting}
          >
            <FaTimes className="me-2" />
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default UserForm;
