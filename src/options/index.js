import React, { useEffect, useState } from "react";
import { createRoot } from "react-dom/client";

function Options() {
  const [hostname, setHostname] = useState("");
  const [blockedSites, setBlockedSites] = useState([]);

  useEffect(() => {
    chrome.storage.sync.get(["blockedSites"], (result) => {
      if (result.blockedSites) {
        setBlockedSites(result.blockedSites);
      }
    });
  }, []);

  const addBlockedSite = () => {
    if (!hostname) return;

    const updatedSites = [...blockedSites, hostname];

    chrome.storage.sync.set({ blockedSites: updatedSites }, () => {
      setBlockedSites(updatedSites);
      setHostname("");
    });
  };

  const exportData = () => {
    chrome.storage.local.get(["sessions", "notes"], (localData) => {
      chrome.storage.sync.get(["blockedSites"], (syncData) => {
        const exportObject = {
          sessions: localData.sessions || {},
          notes: localData.notes || "",
          blockedSites: syncData.blockedSites || []
        };

        const blob = new Blob([JSON.stringify(exportObject, null, 2)], {
          type: "application/json"
        });

        const url = URL.createObjectURL(blob);

        const a = document.createElement("a");
        a.href = url;
        a.download = "productivity_suite_export.json";
        a.click();

        URL.revokeObjectURL(url);
      });
    });
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Website Blocker</h2>

      <input
        data-testid="block-hostname-input"
        value={hostname}
        onChange={(e) => setHostname(e.target.value)}
        placeholder="Enter hostname (example.com)"
      />

      <button data-testid="add-block-btn" onClick={addBlockedSite}>
        Add
      </button>

      <div data-testid="blocked-sites-list">
        {blockedSites.map((site, index) => (
          <div key={index}>{site}</div>
        ))}
      </div>

      <hr />

      <button data-testid="export-data-btn" onClick={exportData}>
        Export Data
      </button>
    </div>
  );
}

const root = createRoot(document.getElementById("root"));
root.render(<Options />);