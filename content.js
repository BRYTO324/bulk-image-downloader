/**
 * PRODUCTION CONTENT SCRIPT
 * Responsibilities: DOM Scanning, Overlay Injection, State Sync
 */

const CONFIG = {
  MIN_SIZE: 50,
  SCAN_INTERVAL: 500
};

// Use a Set to track processed elements to avoid memory leaks
const processedImages = new WeakSet();

const init = () => {
  const observer = new MutationObserver(debounce(scanImages, CONFIG.SCAN_INTERVAL));
  observer.observe(document.body, { childList: true, subtree: true });
  scanImages();
};

async function scanImages() {
  const images = Array.from(document.querySelectorAll('img'));
  const selected = await StorageManager.getSelectedImages();
  
  images.forEach(img => {
    if (processedImages.has(img)) return;
    
    // Check dimensions - standard images usually have naturalWidth once loaded
    if (img.complete) {
      processImage(img, selected);
    } else {
      img.onload = () => processImage(img, selected);
    }
  });
}

function processImage(img, selected) {
  if (img.naturalWidth < CONFIG.MIN_SIZE || img.naturalHeight < CONFIG.MIN_SIZE) return;
  processedImages.add(img);

  // Create Overlay
  const overlay = document.createElement('div');
  overlay.className = 'bid-overlay';
  
  const isSelected = selected.some(s => s.src === img.src);
  overlay.innerHTML = `<button class="bid-btn ${isSelected ? 'added' : ''}">${isSelected ? '✓' : '+'}</button>`;

  // Position logic: Avoid wrapping <img> which breaks many site layouts
  const positionOverlay = () => {
    const rect = img.getBoundingClientRect();
    overlay.style.top = `${rect.top + window.scrollY + 5}px`;
    overlay.style.left = `${rect.left + window.scrollX + 5}px`;
  };

  overlay.querySelector('button').onclick = async (e) => {
    e.preventDefault();
    const btn = e.target;
    if (btn.classList.contains('added')) {
      await StorageManager.removeImage(img.src);
      btn.classList.remove('added');
      btn.innerText = '+';
    } else {
      await StorageManager.addImage({
        src: img.src,
        origin: window.location.hostname,
        alt: img.alt || 'unnamed-image'
      });
      btn.classList.add('added');
      btn.innerText = '✓';
    }
  };

  document.body.appendChild(overlay);
  positionOverlay();
  
  // Re-sync position if window resizes (lazy loading/layout shifts)
  window.addEventListener('resize', positionOverlay);
}

function debounce(func, timeout) {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => { func.apply(this, args); }, timeout);
  };
}

init();