import React, { useState } from "react";
import { Routes, Route, Link, useNavigate } from "react-router-dom";
import Register from "./pages/Register";
import Login from "./pages/Login";
import OAuthCallback from "./pages/OAuthCallback";
import Dashboard from "./pages/Dashboard";

export default function App() {
  const [token, setToken] = useState(localStorage.getItem("token"));
  const navigate = useNavigate();

  const handleAuth = (t) => {
    localStorage.setItem("token", t);
    setToken(t);
    navigate("/dashboard");
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  return (
    <>
      {/* Bootstrap Navbar */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-primary shadow">
        <div className="container">
          <Link className="navbar-brand fw-bold" to="/">
            Auth App
          </Link>

          <div className="collapse navbar-collapse">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/register">Register</Link>
              </li>

              <li className="nav-item">
                <Link className="nav-link" to="/login">Login</Link>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="http://localhost:4000/auth/google">
                  Google
                </a>
              </li>

              <li className="nav-item">
                <a className="nav-link" href="http://localhost:4000/auth/github">
                  GitHub
                </a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Pages */}
      <div className="container py-4">
        <Routes>
          <Route path="/" element={<h3 className="text-center">Welcome</h3>} />
          <Route path="/register" element={<Register onAuth={handleAuth} />} />
          <Route path="/login" element={<Login onAuth={handleAuth} />} />
          <Route path="/oauth-callback" element={<OAuthCallback onAuth={handleAuth} />} />
          <Route path="/dashboard" element={<Dashboard token={token} logout={logout} />} />
        </Routes>
      </div>
    </>
  );
}
