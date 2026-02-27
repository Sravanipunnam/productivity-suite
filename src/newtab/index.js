import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function NewTab() {
  const [notes, setNotes] = useState("");
  const [sessions, setSessions] = useState({});

  useEffect(() => {
    chrome.storage.local.get(["notes", "sessions"], (result) => {
      if (result.notes) setNotes(result.notes);
      if (result.sessions) setSessions(result.sessions);
    });
  }, []);

  return (
    <div style={{ padding: "30px", fontFamily: "sans-serif" }}>
      <h1>Productivity Dashboard</h1>

      <div data-testid="widget-notes">
        <h2>Your Notes</h2>
        <p>{notes || "No notes yet."}</p>
      </div>

      <hr />

      <div data-testid="widget-sessions">
        <h2>Saved Sessions</h2>
        {Object.keys(sessions).length === 0 ? (
          <p>No sessions saved.</p>
        ) : (
          Object.keys(sessions).map((name) => (
            <div key={name}>{name}</div>
          ))
        )}
      </div>
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<NewTab />);