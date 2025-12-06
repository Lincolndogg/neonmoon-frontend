import { useState } from "react";

export default function Chat({ backendBase, token }) {
  const [chat, setChat] = useState([]);
  const [input, setInput] = useState("");
  const [sending, setSending] = useState(false);

  async function sendAI() {
    if (!input.trim()) return;
    setSending(true);
    const youMsg = { you: input };
    try {
      const r = await fetch(`${backendBase}/ai/query`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ prompt: input, token })
      });
      const j = await r.json();
      const aiMsg = { ai: j.reply || "No reply" };
      setChat(prev => [...prev, youMsg, aiMsg]);
    } catch (e) {
      setChat(prev => [...prev, youMsg, { ai: "Error contacting AI" }]);
    } finally {
      setInput("");
      setSending(false);
    }
  }

  return (
    <div className="neonmoon-chat">
      <div className="neonmoon-chat-log">
        {chat.map((m, i) => (
          <div key={i} className={m.you ? "msg-you" : "msg-ai"}>
            {m.you || m.ai}
          </div>
        ))}
      </div>
      <div className="neonmoon-chat-input">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask NeonMoon…"
        />
        <button onClick={sendAI} disabled={sending}>
          {sending ? "Sending…" : "Send"}
        </button>
      </div>
    </div>
  );
}
