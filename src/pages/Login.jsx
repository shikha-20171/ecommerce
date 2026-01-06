import { useState } from "react";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const user = JSON.parse(localStorage.getItem("user"));
    if (user && user.email === form.email && user.password === form.password) {
      alert("Login successful!");
      // You can redirect to home or dashboard here
    } else {
      alert("Invalid credentials. Please try again.");
    }
  };

  return (
    <div className="auth-page">
      <h1 className="auth-heading">Login</h1>
      <div className="auth-box">
        <form onSubmit={handleSubmit}>
          <input
            type="email"
            name="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            className="input"
            required
          />
          <input
            type="password"
            name="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            className="input"
            required
          />
          <button type="submit" className="btn">Login</button>
        </form>
      </div>
    </div>
  );
}
