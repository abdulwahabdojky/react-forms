import { useState } from "react";

function PreferencesForm() {
  const [newsletter, setNewsletter] = useState(false);
  const [gender, setGender] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setMessage("✔ Preferences saved!");
    console.log({ newsletter, gender });
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2>Preferences</h2>
        <label>
          <input type="checkbox" checked={newsletter} onChange={(e) => setNewsletter(e.target.checked)} />
          Subscribe to newsletter
        </label>
        <div>
          <label>
            <input type="radio" value="Male" checked={gender === "Male"} onChange={(e) => setGender(e.target.value)} />
            Male
          </label>
          <label>
            <input type="radio" value="Female" checked={gender === "Female"} onChange={(e) => setGender(e.target.value)} />
            Female
          </label>
        </div>
        <button type="submit" style={buttonStyle}>Save</button>
        {message && <div style={popupStyle}>{message}</div>}
      </form>
    </div>
  );
}

const containerStyle = { display: "flex", justifyContent: "center", marginTop: "2rem" };
const formStyle = { display: "flex", flexDirection: "column", gap: "1rem", background: "#fff", padding: "2rem", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" };
const buttonStyle = { padding: "0.7rem", border: "none", borderRadius: "8px", background: "#222", color: "#fff", cursor: "pointer" };
const popupStyle = { marginTop: "1rem", padding: "0.5rem", background: "#673ab7", color: "white", borderRadius: "6px", textAlign: "center" };

export default PreferencesForm;
