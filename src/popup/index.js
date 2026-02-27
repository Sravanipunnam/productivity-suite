import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function Popup() {
  const [notes, setNotes] = useState("");
  const [sessions, setSessions] = useState({});

  // Load notes + sessions on mount
  useEffect(() => {
    chrome.storage.local.get(["notes", "sessions"], (result) => {
      if (result.notes) setNotes(result.notes);
      if (result.sessions) setSessions(result.sessions);
    });
  }, []);

  // Save Notes
  const saveNotes = () => {
    chrome.storage.local.set({ notes }, () => {
      console.log("Notes saved");
    });
  };

  // Save Current Session
  const saveSession = () => {
    const sessionName = prompt("Enter session name:");
    if (!sessionName) return;

    chrome.tabs.query({ currentWindow: true }, (tabs) => {
      const urls = tabs.map((tab) => tab.url);

      chrome.storage.local.get(["sessions"], (result) => {
        const existingSessions = result.sessions || {};
        existingSessions[sessionName] = urls;

        chrome.storage.local.set({ sessions: existingSessions }, () => {
          setSessions(existingSessions);
        });
      });
    });
  };

  // Restore Session
 const restoreSession = (name) => {
  const urls = sessions[name];

  if (!urls || urls.length === 0) return;

  chrome.windows.create({ url: urls[0] }, (newWindow) => {
    urls.slice(1).forEach((url) => {
      chrome.tabs.create({
        windowId: newWindow.id,
        url: url
      });
    });
  });
};

  return (
    <div style={{ padding: "10px", width: "300px" }}>
      <h2>Productivity Suite</h2>

      <button data-testid="save-session-btn" onClick={saveSession}>
        Save Session
      </button>

      <div data-testid="sessions-list">
        {Object.keys(sessions).map((name) => (
          <div key={name}>
            <span>{name}</span>
            <button
              data-testid={`restore-session-${name}`}
              onClick={() => restoreSession(name)}
            >
              Restore
            </button>
          </div>
        ))}
      </div>

      <hr />

      <textarea
        data-testid="notes-textarea"
        value={notes}
        onChange={(e) => setNotes(e.target.value)}
        placeholder="Write notes here..."
        style={{ width: "100%", height: "80px" }}
      />

      <button data-testid="save-notes-btn" onClick={saveNotes}>
        Save Notes
      </button>

      <hr />

      <button
        data-testid="open-options-btn"
        onClick={() => chrome.runtime.openOptionsPage()}
      >
        Open Options
      </button>
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<Popup />);