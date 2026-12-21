import { useState } from "react";
import { apiRequest } from "../api.js";

export default function AuthPanel({ user, onAuthSuccess, onLogout }) {
  const [mode, setMode] = useState("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  if (user) {
    return (
      <div className="auth-badge">
        <span>Signed in as <strong>{user.name}</strong></span>
        <button onClick={onLogout}>Logout</button>
      </div>
    );
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      const endpoint = mode === "signup" ? "/api/auth/signup" : "/api/auth/login";
      const payload = mode === "signup" ? { name, email, password } : { email, password };
      const data = await apiRequest(endpoint, { method: "POST", body: payload });
      onAuthSuccess(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <form className="auth-card" onSubmit={handleSubmit}>
      <div className="auth-tabs">
        <button type="button" onClick={() => setMode("login")} className={mode === "login" ? "active" : ""}>
          Login
        </button>
        <button type="button" onClick={() => setMode("signup")} className={mode === "signup" ? "active" : ""}>
          Signup
        </button>
      </div>

      {mode === "signup" && (
        <input
          type="text"
          placeholder="Full name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      )}
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
      />
      <input
        type="password"
        placeholder="Password (min 6 chars)"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        required
      />
      {error && <p className="error">{error}</p>}
      <button type="submit" disabled={loading}>
        {loading ? "Please wait..." : mode === "signup" ? "Create Account" : "Login"}
      </button>
    </form>
  );
}
