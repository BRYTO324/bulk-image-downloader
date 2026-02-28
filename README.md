# Bulk Image Downloader - Smart Overlay

Enterprise-level bulk image downloader Chrome extension with smart DOM detection.

## Features

- Bulk download images from any webpage
- Smart overlay interface for image selection
- Automatic folder organization by image origin
- Support for base64 and regular image URLs
- Rate-limited downloads to prevent browser lag

## Installation

1. Download or clone this repository
2. Open Chrome and go to `chrome://extensions/`
3. Enable "Developer mode" (toggle in top right)
4. Click "Load unpacked"
5. Select the folder containing this extension

## Usage

1. Navigate to any webpage with images
2. Click the extension icon in your browser toolbar
3. Select images you want to download
4. Click "Download Selected Images"
5. Images will be saved to your Downloads folder in `BulkDownloads/[origin]/`

## File Structure

```
├── manifest.json          # Extension configuration
├── background.js          # Background service worker
├── content.js            # Content script for page interaction
├── content.css           # Styles for overlay interface
├── popup.html            # Extension popup interface
├── popup.js              # Popup logic
├── popup.css             # Popup styles
├── utils/
│   └── storage.js        # Storage utilities
└── icons/                # Extension icons
```

## Permissions

- `storage`: Save user preferences
- `downloads`: Download images to disk
- `activeTab`: Access current tab content

## License

MIT License - Feel free to use and modify
