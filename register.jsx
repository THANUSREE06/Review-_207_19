import React, { useState } from "react";

export default function Register({ onRegister, onSwitch }) {
  const [role, setRole] = useState("customer");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = (e) => {
    e.preventDefault();
    if (name && email && password) {
      onRegister({ name, role });
    }
  };

  return (
    <div className="auth-container">
      <h2>🖌️ Register for Virtual Art Gallery</h2>
      <form onSubmit={handleRegister}>
        <input
          type="text"
          placeholder="Full Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Create Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <select value={role} onChange={(e) => setRole(e.target.value)}>
          <option value="artist">Artist</option>
          <option value="customer">Customer</option>
        </select>
        <button type="submit">Register</button>
      </form>
      <p>
        Already have an account?{" "}
        <button onClick={onSwitch} className="link-btn">Login</button>
      </p>
    </div>
  );
}
