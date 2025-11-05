import React, { useState } from "react";
import "./login.css"; // we’ll make this next

export default function Login({ onLogin, onSwitch }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!email || !password) return;
    onLogin({ email });
  };

  return (
    <div className="login-container">
      {/* LEFT SIDE - Branding Section */}
      <div className="login-left">
        <h1 className="project-heading">
          🎨 Virtual Art Gallery
        </h1>
        <p className="tagline">Discover, showcase, and connect through art</p>
        <img
          src="https://images.unsplash.com/photo-1535909339361-9b9f2a42b7a1?auto=format&fit=crop&w=1000&q=80"
          alt="Art Display"
          className="gallery-image"
        />
      </div>

      {/* RIGHT SIDE - Login Form */}
      <div className="login-right">
        <div className="login-card">
          <h2>Login</h2>
          <p>Welcome back! Please log in to continue.</p>

          <form onSubmit={handleSubmit}>
            <label>Email</label>
            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />

            <label>Password</label>
            <input
              type="password"
              placeholder="Enter your password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />

            <button type="submit">Login</button>
          </form>

          <p className="switch-text">
            Don’t have an account?{" "}
            <button type="button" onClick={onSwitch}>
              Register here
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
