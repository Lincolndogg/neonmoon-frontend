import { useState } from "react";

export default function AssistantFloating({ backendBase, token }) {
  const [open, setOpen] = useState(false);
  const [log, setLog] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  async function send() {
    if (!input.trim()) return;
    setSending(true);
    const you = { you: input };
    try {
      const r = await fetch(`${backendBase}/ai/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input, token })
      });
      const j = await r.json();
      const ai = { ai: j.reply || "No reply" };
      setLog(prev => [...prev, you, ai]);
    } catch {
      setLog(prev => [...prev, you, { ai: "Error contacting AI" }]);
    } finally {
      setInput("");
      setSending(false);
    }
  }

  return (
    <>
      <button className="assistant-fab" onClick={()=>setOpen(!open)}>🌙</button>
      {open && (
        <div className="assistant-panel">
          <div className="assistant-log">
            {log.map((m,i)=>(
              <div key={i} className={m.you ? "msg-you" : "msg-ai"}>{m.you || m.ai}</div>
            ))}
          </div>
          <div className="assistant-input">
            <input value={input} onChange={(e)=>setInput(e.target.value)} placeholder="Ask NeonMoon…" />
            <button onClick={send} disabled={sending}>{sending ? "…" : "Send"}</button>
          </div>
        </div>
      )}
    </>
  );
}
