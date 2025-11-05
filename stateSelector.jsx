import React from "react";
import "./stateSelector.css";

export default function StateSelector({ onSelectState, onBack }) {
  const states = [
    "Andhra Pradesh",
    "Tamil Nadu",
    "Kerala",
    "Karnataka",
    "Maharashtra",
    "Rajasthan",
    "Gujarat",
    "West Bengal",
    "Punjab",
    "Uttar Pradesh",
  ];

  return (
    <div className="state-container">
      <h2 className="state-heading">
        Select Your State 📍
      </h2>

      <div className="state-list">
        {states.map((state, index) => (
          <button
            key={index}
            className="state-btn"
            onClick={() => onSelectState(state)}
          >
            {state}
          </button>
        ))}
      </div>

      <button className="back-btn" onClick={onBack}>
        ← Back to Login
      </button>
    </div>
  );
}
