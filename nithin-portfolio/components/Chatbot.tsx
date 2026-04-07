"use client";

import { useState } from "react";

export default function Chatbot() {
  const [msg, setMsg] = useState("");
  const [reply, setReply] = useState("");

  const sendMessage = async () => {
    const res = await fetch("/api/chat", {
      method: "POST",
      body: JSON.stringify({ message: msg }),
    });

    const data = await res.json();
    setReply(data.reply);
  };

  return (
    <div className="fixed bottom-5 right-5 bg-white p-4 shadow-lg rounded-lg">
      <input
        value={msg}
        onChange={(e) => setMsg(e.target.value)}
        placeholder="Ask about me..."
        className="border p-2"
      />
      <button onClick={sendMessage}>Send</button>

      <p className="mt-2 text-sm">{reply}</p>
    </div>
  );
}