import React, { useState } from "react";
import Login from "./components/login.jsx";
import Register from "./components/register.jsx";
import StateSelector from "./components/stateSelector.jsx";
import ArtistList from "./components/artistList.jsx";
import ArtGallery from "./components/artGallery.jsx";
import "./App.css";

export default function App() {
  const [user, setUser] = useState(null);
  const [isRegister, setIsRegister] = useState(false);
  const [selectedState, setSelectedState] = useState("");
  const [selectedArtist, setSelectedArtist] = useState(null);
  const [step, setStep] = useState(1); // 1=Login, 2=State, 3=Artist, 4=Gallery

  // handle next and back
  const nextStep = () => setStep((prev) => prev + 1);
  const prevStep = () => setStep((prev) => prev - 1);

  // login/register pages
  if (!user) {
    return isRegister ? (
      <Register
        onRegister={(u) => {
          setUser(u);
          setStep(2);
        }}
        onSwitch={() => setIsRegister(false)}
      />
    ) : (
      <Login
        onLogin={(u) => {
          setUser(u);
          setStep(2);
        }}
        onSwitch={() => setIsRegister(true)}
      />
    );
  }

  // choose state
  if (step === 2) {
    return (
      <div>
        <StateSelector
          onSelectState={(state) => {
            setSelectedState(state);
            setStep(3);
          }}
        />
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <button className="back-btn" onClick={() => { setUser(null); setStep(1); }}>
            ← Back to Login
          </button>
        </div>
      </div>
    );
  }

  // list artists
  if (step === 3) {
    return (
      <div>
        <ArtistList
          state={selectedState}
          onSelectArtist={(artist) => {
            setSelectedArtist(artist);
            setStep(4);
          }}
        />
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <button className="back-btn" onClick={() => setStep(2)}>
            ← Back
          </button>
        </div>
      </div>
    );
  }

  // show gallery
  if (step === 4 && selectedArtist) {
    return (
      <div>
        <ArtGallery artist={selectedArtist} />
        <div style={{ textAlign: "center", marginTop: 20 }}>
          <button className="back-btn" onClick={() => setStep(3)}>
            ← Back
          </button>
          <button
            className="next-btn"
            style={{ marginLeft: 10 }}
            onClick={() => {
              alert("This is the last page! You can go back or log out.");
            }}
          >
            Next →
          </button>
        </div>
      </div>
    );
  }

  return null;
}
