import React from "react";

export default function Dashboard({ token, logout }) {
  if (!token)
    return (
      <div className="alert alert-warning text-center mt-4">
        Please login first
      </div>
    );

  return (
    <div className="d-flex justify-content-center mt-5">
      <div className="card shadow-lg p-4" style={{ width: "30rem" }}>
        <h2 className="text-primary text-center">Dashboard</h2>
        <p className="text-center mt-3">You are logged in successfully 🎉</p>

        <button className="btn btn-danger w-100 mt-3" onClick={logout}>
          Logout
        </button>
      </div>
    </div>
  );
}
