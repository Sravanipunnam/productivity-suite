# Productivity Suite - Chrome Extension (Manifest V3)

## 📌 Overview

Productivity Suite is a multi-feature Chrome extension built using Manifest V3 and React.  
It enhances user productivity through tab session management, website blocking, note-taking, and a customizable new tab dashboard.

This extension demonstrates practical use of modern Chrome APIs including:
- chrome.storage (local & sync)
- chrome.tabs
- chrome.scripting
- chrome.contextMenus
- chrome.commands
- Service Workers (Manifest V3)

---

## 🚀 Features

### 🗂 Tab Session Management
- Save all tabs in the current window as a named session
- Restore saved sessions in a new window
- Stored using `chrome.storage.local`

### 📝 Persistent Notes
- Take quick notes from popup
- Notes persist across popup reloads
- Displayed in New Tab dashboard

### 🔒 Website Blocker
- Add hostnames to blocklist
- Stored using `chrome.storage.sync`
- Automatically redirects blocked websites to a custom "Page Blocked" screen

### 🖥 Custom New Tab Dashboard
- Overrides Chrome default new tab
- Displays saved notes
- Displays saved sessions

### 📤 Data Export
- Export all extension data as `productivity_suite_export.json`
- Includes sessions, notes, and blocked sites

### 🖱 Context Menu Integration
- Right-click → "Add page to notes"
- Appends page title and URL to notes

### ⌨ Keyboard Shortcuts
- Ctrl + Shift + P → Open Popup
- Ctrl + Shift + S → Quick Save Session

---

## 🛠 Tech Stack

- React
- JavaScript (ES6+)
- Webpack
- Babel
- Chrome Extension APIs (Manifest V3)

---

## 📂 Project Structure
productivity-suite/
│
├── manifest.json
├── background.js
├── popup.html
├── options.html
├── newtab.html
├── blocked.html
│
├── src/
├── dist/
│
├── package.json
├── webpack.config.js
├── README.md
└── .env.example

---

## ⚙ Installation & Build

### 1️⃣ Install Dependencies
- npm install

### 2️⃣ Build Project
- npm run build


---

## 🔌 Load Extension in Chrome

1. Open Chrome
2. Go to `chrome://extensions`
3. Enable **Developer Mode**
4. Click **Load Unpacked**
5. Select the root project folder

---

## 🧪 Testing Core Functionalities

- Save session → Confirm storage.local
- Add blocked site → Confirm storage.sync
- Visit blocked website → Redirect to blocked.html
- Open new tab → Confirm dashboard loads stored data
- Export data → Confirm JSON structure

---

## 📦 Data Storage Design

- `chrome.storage.local`
  - sessions
  - notes

- `chrome.storage.sync`
  - blockedSites

---

## 🔐 Security & Best Practices

- Uses Manifest V3 service worker architecture
- Uses chrome.scripting API
- Minimal required permissions
- No external API keys
- No secrets included

---

## 📄 License

This project was developed as part of a Frontend Development assignment.