# Client Helper - Google Sheets (Read-Only)

### 📌 Overview
This version connects your extension to a public Google Sheet using Google Apps Script.  
It fetches data (username, password, notes, status) for each domain automatically.

---

### ⚙️ Features
- Fetches credentials and notes from Google Sheets.
- Domain-based auto-detection.
- Secure read-only access via a published Apps Script web app.
- Clean sidebar design for quick client info lookup.

---

### 🧰 Requirements
- A Google Sheet with these columns: Link | Username | Password | Notes | Status
- Apps Script deployed as a **Web App**:
- **Execute as:** Me
- **Access:** Anyone with link
- Copy the Web App URL and replace `YOUR_WEB_APP_URL_HERE` in `sidebar.js`

---

### 🧩 Installation
1. Deploy your Apps Script web app.
2. Paste your web app URL inside `sidebar.js`
3. Load the extension via `chrome://extensions → Load unpacked`
4. Open a site whose domain matches a `Link` in your sheet.

---

### 🔒 Notes
This version is **read-only** — you can view but not edit.  
Use Version 3 if you want two-way updates.

---

### 🧠 Ideal Use
When your team just needs quick client logins or project notes without editing permissions.
