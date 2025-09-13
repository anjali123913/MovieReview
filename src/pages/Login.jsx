import React, { useState } from "react";
import { login } from "../api/users";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const navigate = useNavigate();
  const { login: saveLogin } = useAuth();

  const submit = async (e) => {
    e.preventDefault();
    try {
      const res = await login(form);
      saveLogin(res.data.user, res.data.token);
      navigate("/movies");
    } catch {
      alert("Login failed");
    }
  };

  return (
    <form onSubmit={submit} className="max-w-md mx-auto p-4 border rounded">
      <h2 className="text-xl font-semibold mb-3">Login</h2>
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
      <button className="w-full px-4 py-2 bg-blue-600 text-white rounded">
        Login
      </button>
    </form>
  );
}
