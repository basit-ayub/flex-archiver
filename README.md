# Flex Marks Archiver 

A lightweight browser extension designed to archive and export detailed marks from the university Flex portal. This tool solves the problem of data persistence by saving your semester performance—including assignments, quizzes, and sessionals—before the portal resets for the next semester.

**Privacy First:**  
This extension runs entirely on your machine (client-side). No data is sent to any external server.

---

## Installation

1. Download or clone this repository to your computer.
2. Unzip the folder (if you downloaded a `.zip` file).  
   You should see files like `manifest.json`, `popup.html`, etc.
3. Open **Google Chrome** (or Edge / Brave).
4. Type `chrome://extensions` in the address bar and press **Enter**.
5. Toggle **Developer mode** to **ON** (top right corner).
6. Click **Load unpacked**.
7. Select the folder containing the extension files.
8. The **Flex Marks Archiver** icon should now appear in your browser toolbar.

---

## How to Use

1. Log in to your **University Flex Portal**.
2. Navigate to the **Detailed Marks** section for the current semester.
3. *(Optional)* Click on the tabs for your courses to ensure all data is loaded by the webpage.
4. Click the **Flex Archiver** extension icon in your browser toolbar.
5. Choose your export method:
   - Click **JSON** to download a `.json` file.
   - Click **PDF** to open a print-ready view.

---

## Saving as PDF

1. When you click **PDF**, a printable report opens in a new window.
2. The browser’s **Print** dialog should open automatically.
3. If it doesn’t, click the **Print Report** button at the top right.
4. In print settings, set **Destination** to **Save as PDF**.

---

## 🔧 Troubleshooting

- **“No data found” Alert:**  
  Ensure you are on the **Detailed Marks** page where subject tabs are visible. Refresh the page and try again.

- **Grades showing as N/A:**  
  The extension calculates totals by summing obtained marks. If something looks wrong, verify that individual marks are not empty in the portal.

- **Print dialog blocked:**  
  If the print window opens but the dialog doesn’t appear, check your browser’s popup blocker. Click the popup icon in the URL bar and allow it.

---

## 📝 Disclaimer

This is an **unofficial tool** created for educational and personal archiving purposes.  
It is **not affiliated** with the university or the official Flex system.

Always verify exported data against the official portal.
