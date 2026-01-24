# Flex Marks Archiver 

A lightweight browser extension designed to archive and export detailed marks from the university Flex portal. This tool solves the problem of data persistence by saving your semester performance including assignments, quizzes, and sessionals before the portal resets.

**Privacy First:** This extension runs entirely on your machine (client-side). No data is sent to any external server.


## JSON Viewer


 **[Open Flex Viewer Dashboard](https://yourusername.github.io/flex-archiver/)**

*Just drag and drop your exported `.json` file to view your transcript.*

## Installation

To use the extension, you need to load it into your browser manually (Developer Mode).

1.  **[Download the latest Extension ZIP](https://github.com/yourusername/flex-archiver/releases)** from the Releases page.
2.  **Unzip** the file to a folder on your computer.
3.  Open **Google Chrome** (or Edge/Brave).
4.  Type `chrome://extensions` in the address bar and press Enter.
5.  Toggle **Developer mode** to **ON** in the top right corner.
6.  Click the **Load unpacked** button (top left).
7.  Select the unzipped folder.

*The "Flex Marks Archiver" icon should now appear in your browser toolbar.*

## How to Use

1.  **Login** to your University Flex Portal.
2.  Navigate to the **Detailed Marks** section for the current semester.
3.  *(Optional)* Click on the tabs for your courses (especially "Grand Total") to ensure the website loads the latest data.
4.  Click the **Flex Archiver** extension icon in your browser toolbar.
5.  Choose your export method:
    * **JSON:** Downloads a file to use with the [Online Dashboard](https://yourusername.github.io/flex-archiver/).
    * **PDF:** Opens a print-ready view.

### Saving as PDF
When you click "PDF", a report window will open.
1.  If the print dialog doesn't open automatically, click the **"Print Report"** button at the top right.
2.  In the print settings, set the **Destination** to **"Save as PDF"**.

## Troubleshooting

* **"No data found" Alert:** Ensure you are exactly on the "Detailed Marks" page where the tabs for subjects are visible. Refresh the page and try again.
* **Grades showing as N/A:** The extension attempts to calculate totals manually by summing up your obtained marks. If a total seems wrong, verify that the individual marks in the portal are not empty.
* **Print Dialog blocked:** If the report opens but you can't print, check if your browser blocked the popup. Allow popups for the extension.

## Disclaimer

This is an unofficial tool created for educational and personal archiving purposes. It is not affiliated with the university or the official Flex system. Always verify your exported data against the official portal.