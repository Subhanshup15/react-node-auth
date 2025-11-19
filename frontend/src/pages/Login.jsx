import React, { useState } from "react";
import API from "../services/api";

export default function Login({ onAuth }) {
  const [form, setForm] = useState({ email: "", password: "" });

  const submit = async (e) => {
    e.preventDefault();
    const res = await API.post("/auth/login", form);
    onAuth(res.data.token);
  };

  return (
    <div className="d-flex justify-content-center">
      <div className="card shadow-lg p-4 mt-4" style={{ width: "28rem" }}>
        <h3 className="text-center text-primary">Login</h3>

        <form onSubmit={submit}>
          <div className="mt-3">
            <label>Email</label>
            <input
              className="form-control"
              placeholder="Enter email"
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <div className="mt-3">
            <label>Password</label>
            <input
              className="form-control"
              type="password"
              placeholder="Enter password"
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
          </div>

          <button className="btn btn-primary w-100 mt-4">Login</button>
        </form>

        <hr />

        <a
          href="http://localhost:4000/auth/google"
          className="btn btn-danger w-100 mb-2"
        >
          Login with Google
        </a>

        <a
          href="http://localhost:4000/auth/github"
          className="btn btn-dark w-100"
        >
          Login with GitHub
        </a>
      </div>
    </div>
  );
}
