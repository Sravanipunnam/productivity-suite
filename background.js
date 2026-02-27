console.log("Background service worker started");
// Create context menu on install
chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "add-to-notes",
    title: "Add page to notes",
    contexts: ["page"]
  });
});

// Context menu click handler
chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "add-to-notes") {
    const textToAdd = `${tab.title} - ${tab.url}\n`;

    chrome.storage.local.get(["notes"], (result) => {
      const existingNotes = result.notes || "";
      const updatedNotes = existingNotes + textToAdd;

      chrome.storage.local.set({ notes: updatedNotes });
    });
  }
});

// Keyboard shortcut handler
chrome.commands.onCommand.addListener((command) => {
  if (command === "save-session-command") {
    chrome.tabs.query({ currentWindow: true }, (tabs) => {
      const urls = tabs.map((tab) => tab.url);
      const sessionName = "quick-save-" + Date.now();

      chrome.storage.local.get(["sessions"], (result) => {
        const sessions = result.sessions || {};
        sessions[sessionName] = urls;

        chrome.storage.local.set({ sessions });
      });
    });
  }
});

// WEBSITE BLOCKER
chrome.tabs.onUpdated.addListener((tabId, changeInfo, tab) => {
  if (changeInfo.status === "loading" && tab.url) {
    try {
      const url = new URL(tab.url);
      const hostname = url.hostname;

      chrome.storage.sync.get(["blockedSites"], (result) => {
        const blockedSites = result.blockedSites || [];

        if (blockedSites.some(site => hostname === site || hostname.endsWith("." + site))) {
          chrome.tabs.update(tabId, {
            url: chrome.runtime.getURL("blocked.html")
          });
        }
      });
    } catch (e) {
      console.log("Invalid URL");
    }
  }
});