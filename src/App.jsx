import { useState } from "react";
import "./App.css";
import AssistantFloating from "./AssistantFloating.jsx";

import { CFG } from "./config.js"; // update in production

export default function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const [token, setToken] = useState("");

  async function register() {
    const r = await fetch(`${CFG.BACKEND_BASE}/auth/register`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const j = await r.json();
    setMsg(j.msg || (j.ok ? "registered" : "failed"));
  }

  async function login() {
    const r = await fetch(`${CFG.BACKEND_BASE}/auth/login`, {
      method: "POST", headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password })
    });
    const j = await r.json();
    if (j.ok && j.token) { setToken(j.token); setMsg("login success"); }
    else { setMsg(j.msg || "login failed"); }
  }

  return (
    <div className="neonmoon-bg">
      <div className="neonmoon-container">
        <h1 className="neonmoon-title">🌙 NeonMoon Network</h1>
        <input className="neonmoon-input" value={email} onChange={(e)=>setEmail(e.target.value)} placeholder="Email" />
        <input className="neonmoon-input" type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" />
        <div className="neonmoon-buttons">
          <button className="neonmoon-btn" onClick={register}>Register</button>
          <button className="neonmoon-btn" onClick={login}>Login</button>
        </div>
        <p className="neonmoon-msg">{msg}</p>
      </div>

      <AssistantFloating backendBase={CFG.BACKEND_BASE} token={token} />
    </div>
  );
}
