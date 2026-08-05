// services/api.js
// Centralized Axios instance and API call functions for the User resource.
// All React components talk to the backend exclusively through this file.

import axios from "axios";

const BASE_URL = "http://localhost:8000";

const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// ---- User CRUD API calls ----

/** Fetch all users. */
export const getUsers = () => api.get("/users");

/** Fetch a single user by ID. */
export const getUser = (id) => api.get(`/users/${id}`);

/** Create a new user. `payload` = { name, email, age, phone } */
export const createUser = (payload) => api.post("/users", payload);

/** Update an existing user by ID. */
export const updateUser = (id, payload) => api.put(`/users/${id}`, payload);

/** Delete a user by ID. */
export const deleteUser = (id) => api.delete(`/users/${id}`);

export default api;
