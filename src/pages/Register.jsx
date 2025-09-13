import React, { useState } from "react";
import { register } from "../api/users";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({ username: "", email: "", password: "" });
  const navigate = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    try {
      await register(form);
      alert("Registered successfully! Please login.");
      navigate("/login");
    } catch {
      alert("Registration failed");
    }
  };

  return (
    <form onSubmit={submit} className="max-w-md mx-auto p-4 border rounded">
      <h2 className="text-xl font-semibold mb-3">Register</h2>
      <input
        className="w-full p-2 mb-2 border"
        placeholder="Username"
        value={form.username}
        onChange={(e) => setForm({ ...form, username: e.target.value })}
      />
      <input
        className="w-full p-2 mb-2 border"
        placeholder="Email"
        value={form.email}
        onChange={(e) => setForm({ ...form, email: e.target.value })}
      />
      <input
        className="w-full p-2 mb-2 border"
        placeholder="Password"
        type="password"
        value={form.password}
        onChange={(e) => setForm({ ...form, password: e.target.value })}
      />
      <button className="w-full px-4 py-2 bg-green-600 text-white rounded">
        Register
      </button>
    </form>
  );
}
