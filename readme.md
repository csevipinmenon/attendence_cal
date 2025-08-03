# Attendance Percentage Calculator Extension

This Chrome extension calculates your attendance percentage directly from your student portal.

## Features

- Calculates attendance percentage by scanning table cells for "P"/"A"/"PRESENT"/"ABSENT".
- Displays the result in a popup or as an alert on the page.
- Simple and user-friendly interface.

## Installation

1. Clone or download this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable "Developer mode" (top right).
4. Click "Load unpacked" and select this project folder.

## Usage

1. Navigate to your attendance report page (`https://agclms.in/DashBoardStudent/AttendanceReport?...`).
2. Click the extension icon.
3. In the popup, click **Calculate**.
4. Your attendance percentage will be shown.

## File Structure

- `manifest.json` – Extension configuration.
- `popup.html` – Popup UI.
- `popup.js` – Handles popup logic and triggers calculation.
- `content.js` – Scans the attendance table and calculates percentage.
- `styles.css` – Popup styling.
- `icon.png` – Extension icon.

## Permissions

- `scripting`
- `activeTab`

## License

MIT
