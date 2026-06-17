import { useCallback, useState, useEffect } from "react";
import Editor from "@monaco-editor/react";
import Auth from "./Auth";

const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3000";

function App() {
  const [token, setToken] = useState(() => localStorage.getItem("token"));

  // 🔒 If not logged in → show Auth page
  const [code, setCode] = useState("// Write your code here...");
  const [response, setResponse] = useState("");
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  // 🔥 Fetch history
  const fetchHistory = useCallback(async () => {
    if (!token) {
      setHistory([]);
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/ai/reviews`, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      const data = await res.json();
      setHistory(data.data || []);
    } catch (err) {
      console.error(err);
    }
  }, [token]);

  // 🔥 Load history on page load
  useEffect(() => {
    fetchHistory();
  }, [fetchHistory]);

  const handleReview = async () => {
    if (!code.trim()) {
      alert("Please write some code");
      return;
    }

    setLoading(true);

    try {
      const res = await fetch(`${API_BASE_URL}/ai/get-review`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}` // 🔐 future use
        },
        body: JSON.stringify({ code })
      });

      const data = await res.json();

      setResponse(data.data.review);

      // 🔄 refresh history
      await fetchHistory();

    } catch (error) {
      setResponse("Error connecting to backend");
    }

    setLoading(false);
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    setToken(null);
  };

  if (!token) {
    return (
      <Auth
        onAuthSuccess={({ token: newToken }) => {
          localStorage.setItem("token", newToken);
          setToken(newToken);
        }}
      />
    );
  }

  return (
    <div style={{ display: "flex", height: "100vh" }}>
      
      {/* LEFT SIDE */}
      <div style={{ width: "50%" }}>
        <h2 style={{ textAlign: "center" }}>Code Editor</h2>

        <Editor
          height="85%"
          defaultLanguage="javascript"
          theme="vs-dark"
          value={code}
          onChange={(value) => setCode(value || "")}
        />

        <button
          onClick={handleReview}
          style={{
            width: "100%",
            padding: "10px",
            fontSize: "16px",
            background: "#007bff",
            color: "white",
            border: "none"
          }}
        >
          {loading ? "Reviewing..." : "Review Code"}
        </button>

        <button
          onClick={handleLogout}
          style={{
            width: "100%",
            padding: "10px",
            marginTop: "10px",
            background: "red",
            color: "white",
            border: "none"
          }}
        >
          Logout
        </button>
      </div>

      {/* RIGHT SIDE */}
      <div
        style={{
          width: "50%",
          padding: "20px",
          background: "#1e1e1e",
          color: "white",
          overflow: "auto"
        }}
      >
        <h2>AI Review</h2>

        <pre style={{ whiteSpace: "pre-wrap" }}>
          {response}
        </pre>

        <hr />

        <h3>History</h3>

        {history.length === 0 ? (
          <p>No history yet</p>
        ) : (
          history.map((item, index) => (
            <div key={index} style={{ marginBottom: "15px" }}>
              <strong>Code:</strong>
              <pre style={{ whiteSpace: "pre-wrap" }}>{item.code}</pre>

              <strong>Review:</strong>
              <pre style={{ whiteSpace: "pre-wrap" }}>{item.review}</pre>

              <hr />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

export default App;
