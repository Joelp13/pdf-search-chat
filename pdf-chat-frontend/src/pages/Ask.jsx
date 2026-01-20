import { useParams, useLocation } from "react-router-dom";
import { useState, useRef, useEffect } from "react";
import "./Ask.css";

export default function Ask() {
  const { documentId } = useParams();
  const location = useLocation();
  const token = localStorage.getItem("token");

  // ✅ Get document name from navigation state
  const documentName =
    location.state?.documentName || "Selected PDF";

  const [query, setQuery] = useState("");
  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  const handleAsk = async () => {
    if (!query.trim()) return;

    const userMessage = {
      type: "user",
      text: query,
    };

    setMessages((prev) => [...prev, userMessage]);
    setQuery("");
    setLoading(true);

    const res = await fetch("http://127.0.0.1:8080/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        document_id: documentId,
        query: userMessage.text,
      }),
    });

    const data = await res.json();

    const botMessage = {
      type: "bot",
      text:
        data.results?.[0]?.text ||
        "No relevant answer found in this document.",
    };

    setMessages((prev) => [...prev, botMessage]);
    setLoading(false);
  };

  return (
    <div className="ask-wrapper">
      <h1 className="ask-title">Ask Questions</h1>

      {/* ✅ CLEAN CONTEXT */}
      <p className="ask-subtitle">
        Chatting with <strong>{documentName}</strong>
      </p>

      {/* CHAT WINDOW */}
      <div className="chat-window">
        {messages.length === 0 && !loading && (
          <div className="chat-empty">
            Ask a question to start chatting with your PDF 📄💬
          </div>
        )}

        {messages.map((msg, i) => (
          <div
            key={i}
            className={`chat-bubble ${
              msg.type === "user" ? "user" : "bot"
            }`}
          >
            {msg.text}
          </div>
        ))}

        {loading && (
          <div className="chat-bubble bot typing">
            Thinking…
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* INPUT */}
      <div className="chat-input">
        <input
          placeholder="Ask something about this PDF..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleAsk()}
        />
        <button onClick={handleAsk}>Ask</button>
      </div>
    </div>
  );
}
