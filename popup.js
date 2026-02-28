const list = document.getElementById('image-list');
const countDisplay = document.getElementById('count');

async function updateUI() {
  const images = await StorageManager.getSelectedImages();
  countDisplay.innerText = images.length;
  list.innerHTML = '';

  if (images.length === 0) {
    list.innerHTML = '<p class="empty">No images selected.</p>';
    return;
  }

  images.forEach(img => {
    const div = document.createElement('div');
    div.className = 'image-card';
    div.innerHTML = `
      <img src="${img.src}">
      <div class="info">
        <span class="url">${img.origin}</span>
      </div>
      <button class="remove" data-src="${img.src}">✕</button>
    `;
    list.appendChild(div);
  });
}

document.getElementById('download-all').onclick = async () => {
  const images = await StorageManager.getSelectedImages();
  if (images.length > 0) {
    chrome.runtime.sendMessage({ type: 'EXECUTE_DOWNLOAD', images });
  }
};

document.getElementById('clear-all').onclick = async () => {
  await StorageManager.clearAll();
  updateUI();
};

list.onclick = async (e) => {
  if (e.target.classList.contains('remove')) {
    await StorageManager.removeImage(e.target.dataset.src);
    updateUI();
  }
};

updateUI();