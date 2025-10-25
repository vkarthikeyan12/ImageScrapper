# Image Extractor Chrome Extension

A simple Chrome extension that extracts all images from the current webpage and displays them in a gallery in a new tab.

## Features
- Collects all `<img>` tags on the page.
- Extracts CSS background images (both inline and computed styles).
- Displays all images in a clean gallery view.
- Opens images in full size when clicked.
- Option to clear the gallery.

## File Structure
```
chrome-image-extractor-extension/
├── manifest.json
├── popup.html
├── popup.js
├── gallery.html
├── gallery.js
└── styles.css
```

## Installation (Developer Mode)
1. Clone or download this repository.
2. Open Chrome and go to `chrome://extensions/`.
3. Enable **Developer mode** (top-right corner).
4. Click **Load unpacked** and select the folder `chrome-image-extractor-extension`.
5. Click the extension icon and press **Extract images**.

## Usage
1. Navigate to any webpage (except Chrome internal pages or the Chrome Web Store).
2. Click the extension icon in the toolbar.
3. Click **Extract images**.
4. A new tab will open showing all extracted images in a gallery.
5. Click **Clear** in the gallery to remove saved images.

## Manifest Permissions
- `scripting` — to inject scripts into the active tab.
- `activeTab` — to access the currently active tab.
- `storage` — to store extracted image URLs.
- `<all_urls>` — to allow image extraction from any website.

## Notes
- Some websites use lazy-loaded images. Scroll the page before extracting to catch more images.
- The extension cannot extract images from Chrome internal pages (`chrome://`), the Chrome Web Store, or other extensions.
- No icons are required; Chrome uses the default puzzle icon.

## Troubleshooting
- If nothing happens when you click **Extract images**, open the popup console (right-click → Inspect) to check for errors.
- Make sure you are on a normal website, not a restricted Chrome page.
- Reload the extension from `chrome://extensions/` after any code changes.