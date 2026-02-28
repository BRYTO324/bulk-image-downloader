chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.type === 'EXECUTE_DOWNLOAD') {
    handleBatchDownload(request.images);
  }
});

async function handleBatchDownload(images) {
  for (let i = 0; i < images.length; i++) {
    const img = images[i];
    
    // Handle base64 images
    let extension = 'jpg';
    if (img.src.startsWith('data:image/')) {
      const match = img.src.match(/data:image\/(\w+);/);
      extension = match ? match[1] : 'jpg';
    } else {
      extension = img.src.split('.').pop().split(/[?#]/)[0] || 'jpg';
    }
    
    // Sanitize origin for filename (remove invalid characters)
    const sanitizedOrigin = (img.origin || 'images').replace(/[^a-zA-Z0-9-_]/g, '_');
    
    try {
      await chrome.downloads.download({
        url: img.src,
        filename: `BulkDownloads/${sanitizedOrigin}/img-${i+1}.${extension}`,
        conflictAction: 'uniquify'
      });
      
      // 100ms rate limit to prevent browser lag
      await new Promise(r => setTimeout(r, 100));
    } catch (e) {
      console.error("Download failed for", img.src, "Error:", e);
    }
  }
}

// Update icon badge dynamically
chrome.storage.onChanged.addListener((changes) => {
  if (changes.selectedImages) {
    const count = changes.selectedImages.newValue.length;
    chrome.action.setBadgeText({ text: count > 0 ? count.toString() : "" });
    chrome.action.setBadgeBackgroundColor({ color: "#4CAF50" });
  }
});