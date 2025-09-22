import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import ControlledInput from "./components/ControlledInput";
import RegisterForm from "./components/RegisterForm";
import PreferencesForm from "./components/PreferencesForm";
import LoginForm from "./components/LoginForm";
import reactLogo from "./assets/react.svg"; // correct path use karo

function App() {
  return (
    <div
      style={{
        background: "#121212", // premium black bg
        minHeight: "100vh",
        position: "relative",
        color: "#e0e0e0", // light grey text
      }}
    >
      {/* Watermark */}
      <img
        src={reactLogo}
        alt="React Logo"
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          width: "400px",
          opacity: 0.08, // faint watermark
          pointerEvents: "none",
        }}
      />

      {/* Navbar */}
      <Navbar />

      {/* Routes */}
      <Routes>
        {/* Home page centered */}
        <Route
          path="/"
          element={
            <div
              style={{
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                height: "80vh",
              }}
            >
              <ControlledInput />
            </div>
          }
        />

        {/* Other pages with padding */}
        <Route
          path="/register"
          element={
            <div style={{ padding: "2rem" }}>
              <RegisterForm />
            </div>
          }
        />
        <Route
          path="/preferences"
          element={
            <div style={{ padding: "2rem" }}>
              <PreferencesForm />
            </div>
          }
        />
        <Route
          path="/login"
          element={
            <div style={{ padding: "2rem" }}>
              <LoginForm />
            </div>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
