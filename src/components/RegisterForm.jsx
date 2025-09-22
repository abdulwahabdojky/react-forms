import { useState } from "react";

function RegisterForm() {
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.password) {
      setMessage("All fields are required!");
    } else {
      setMessage("🎉 Registered successfully!");
      console.log("Form Submitted:", form);
    }
  };

  return (
    <div style={containerStyle}>
      <form onSubmit={handleSubmit} style={formStyle}>
        <h2>Register</h2>
        <input type="text" name="name" value={form.name} onChange={handleChange} placeholder="Name" style={inputStyle} />
        <input type="email" name="email" value={form.email} onChange={handleChange} placeholder="Email" style={inputStyle} />
        <input type="password" name="password" value={form.password} onChange={handleChange} placeholder="Password" style={inputStyle} />
        <button type="submit" style={buttonStyle}>Register</button>
        {message && <div style={popupStyle}>{message}</div>}
      </form>
    </div>
  );
}

const containerStyle = { display: "flex", justifyContent: "center", marginTop: "2rem" };
const formStyle = { display: "flex", flexDirection: "column", gap: "1rem", background: "#fff", padding: "2rem", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.1)" };
const inputStyle = { padding: "0.5rem", fontSize: "1rem", borderRadius: "8px", border: "1px solid #ccc" };
const buttonStyle = { padding: "0.7rem", border: "none", borderRadius: "8px", background: "#222", color: "#fff", cursor: "pointer" };
const popupStyle = { marginTop: "1rem", padding: "0.5rem", background: "#4caf50", color: "white", borderRadius: "6px", textAlign: "center" };

export default RegisterForm;
