import { useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginPage() {
  const { login, signup } = useAuth();
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [mode, setMode] = useState("login"); // 'login' | 'signup'
  const [err, setErr] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setErr("");
    try {
      if (mode === "login") await login(email, pw);
      else await signup(email, pw);
      nav("/");
    } catch (e) { setErr(e.message); }
  }

  return (
    <div className="card" style={{ maxWidth: 420, margin: "24px auto" }}>
      <h2 style={{ marginTop: 0 }}>{mode === "login" ? "Login" : "Create Account"}</h2>
      <form onSubmit={handleSubmit} className="row">
        <label>Email</label>
        <input className="input" value={email} onChange={e=>setEmail(e.target.value)} />
        <label>Password</label>
        <input className="input" type="password" value={pw} onChange={e=>setPw(e.target.value)} />
        {err && <div className="small" style={{ color: "tomato" }}>{err}</div>}
        <button type="submit">{mode === "login" ? "Login" : "Sign up"}</button>
        <button type="button" className="ghost" onClick={() => setMode(m => m==="login"?"signup":"login")}>
          {mode === "login" ? "Need an account? Sign up" : "Have an account? Login"}
        </button>
      </form>
    </div>
  );
}