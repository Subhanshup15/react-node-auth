import React, { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function OAuthCallback({ onAuth }) {
  const navigate = useNavigate();
  const query = new URLSearchParams(useLocation().search);

  useEffect(() => {
    const token = query.get("token");
    if (token) onAuth(token);
    else navigate("/login");
  }, []);

  return (
    <div className="d-flex justify-content-center align-items-center vh-100">
      <div className="spinner-border text-primary" role="status"></div>
      <span className="ms-3 fs-5">Redirecting...</span>
    </div>
  );
}
