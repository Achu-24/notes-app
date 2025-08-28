/* eslint-disable no-unused-vars */
import React, { useState } from "react";

function Dashboard() {
  const [mode, setMode] = useState("login"); // "login" or "signup"
  const [loggedIn, setLoggedIn] = useState(false);

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [title, setTitle] = useState("");
  const [notes, setNotes] = useState([]);

  // handle login
  const handleLogin = () => {
    if (email.trim() && password.trim()) {
      setLoggedIn(true);
    } else {
      alert("Enter email and password!");
    }
  };

  // handle signup
  const handleSignup = () => {
    if (!email.trim() || !password.trim() || !confirmPassword.trim()) {
      alert("Fill all fields!");
      return;
    }
    if (password !== confirmPassword) {
      alert("Passwords do not match!");
      return;
    }
    setLoggedIn(true);
  };

  // add note
  const addNote = () => {
    if (!title.trim()) return;
    setNotes([...notes, title]);
    setTitle("");
  };

  // delete note
  const deleteNote = (index) => {
    setNotes(notes.filter((_, i) => i !== index));
  };

  // logout
  const logout = () => {
    setLoggedIn(false);
    setEmail("");
    setPassword("");
    setConfirmPassword("");
  };

  return (
    <div
      style={{
        height: "100vh",
        backgroundColor: "#1e1e1e",
        color: "#fff",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        flexDirection: "column",
      }}
    >
      <h1 style={{ marginBottom: "20px" }}>Dashboard</h1>

      {!loggedIn ? (
        // LOGIN / SIGNUP FORM
        <div
          style={{
            background: "#2c2c2c",
            padding: "20px",
            borderRadius: "8px",
            width: "300px",
          }}
        >
          {/* Switcher */}
          <div style={{ display: "flex", marginBottom: "15px" }}>
            <button
              onClick={() => setMode("login")}
              style={{
                flex: 1,
                padding: "10px",
                border: "none",
                background: mode === "login" ? "#000" : "#444",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Login
            </button>
            <button
              onClick={() => setMode("signup")}
              style={{
                flex: 1,
                padding: "10px",
                border: "none",
                background: mode === "signup" ? "#000" : "#444",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Signup
            </button>
          </div>

          {/* Email */}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "4px",
              border: "1px solid #444",
              background: "#111",
              color: "#fff",
            }}
          />

          {/* Password */}
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={{
              width: "100%",
              padding: "10px",
              marginBottom: "10px",
              borderRadius: "4px",
              border: "1px solid #444",
              background: "#111",
              color: "#fff",
            }}
          />

          {/* Confirm Password (only for signup) */}
          {mode === "signup" && (
            <input
              type="password"
              placeholder="Confirm Password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              style={{
                width: "100%",
                padding: "10px",
                marginBottom: "10px",
                borderRadius: "4px",
                border: "1px solid #444",
                background: "#111",
                color: "#fff",
              }}
            />
          )}

          {/* Button */}
          <button
            onClick={mode === "login" ? handleLogin : handleSignup}
            style={{
              width: "100%",
              padding: "10px",
              borderRadius: "4px",
              border: "none",
              background: "#000",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            {mode === "login" ? "Login" : "Signup"}
          </button>
        </div>
      ) : (
        // NOTES DASHBOARD
        <div
          style={{
            background: "#2c2c2c",
            padding: "20px",
            borderRadius: "8px",
            width: "350px",
          }}
        >
          <div style={{ display: "flex", marginBottom: "15px" }}>
            <input
              type="text"
              placeholder="Enter note title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              style={{
                flex: 1,
                padding: "10px",
                borderRadius: "4px",
                border: "1px solid #444",
                background: "#111",
                color: "#fff",
              }}
            />
            <button
              onClick={addNote}
              style={{
                marginLeft: "10px",
                padding: "10px 15px",
                borderRadius: "4px",
                border: "none",
                background: "#000",
                color: "#fff",
                cursor: "pointer",
              }}
            >
              Add
            </button>
          </div>

          <ul style={{ listStyle: "none", padding: 0 }}>
            {notes.map((note, index) => (
              <li
                key={index}
                style={{
                  background: "#444",
                  padding: "10px",
                  borderRadius: "4px",
                  marginBottom: "8px",
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  color: "#fff",
                }}
              >
                {note}
                <button
                  onClick={() => deleteNote(index)}
                  style={{
                    background: "transparent",
                    border: "none",
                    color: "red",
                    cursor: "pointer",
                    fontSize: "16px",
                  }}
                >
                  ❌
                </button>
              </li>
            ))}
          </ul>

          <button
            onClick={logout}
            style={{
              marginTop: "10px",
              width: "100%",
              padding: "10px",
              borderRadius: "4px",
              border: "none",
              background: "#000",
              color: "#fff",
              cursor: "pointer",
            }}
          >
            Logout
          </button>
        </div>
      )}
    </div>
  );
}

export default Dashboard;
