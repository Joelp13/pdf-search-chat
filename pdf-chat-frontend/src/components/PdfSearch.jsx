import { useState } from "react";

export default function PdfSearch({ documentId }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);

  const token = localStorage.getItem("token");

  const handleSearch = async () => {
    if (!query) {
      alert("Enter a query");
      return;
    }

    const res = await fetch("http://127.0.0.1:8080/search", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify({
        document_id: documentId,
        query,
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      alert(data.detail || "Search failed");
      return;
    }

    setResults(data.results || []);
  };

  return (
    <div>
      <h3>Ask a Question</h3>

      <input
        type="text"
        placeholder="Ask something about the PDF..."
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        style={{ width: "60%", padding: "8px" }}
      />

      <button onClick={handleSearch} style={{ marginLeft: "10px" }}>
        Search
      </button>

      <div style={{ marginTop: "20px" }}>
        {results.map((res, idx) => (
          <div
            key={idx}
            style={{
              background: "#f3f4f6",
              padding: "12px",
              borderRadius: "6px",
              marginBottom: "10px",
            }}
          >
            <p>{res.text}</p>
            <small>Score: {res.score}</small>
          </div>
        ))}
      </div>
    </div>
  );
}
