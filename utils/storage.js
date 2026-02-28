const StorageManager = {
  async getSelectedImages() {
    const data = await chrome.storage.local.get(['selectedImages']);
    return data.selectedImages || [];
  },

  async addImage(imageData) {
    const images = await this.getSelectedImages();
    if (!images.find(img => img.src === imageData.src)) {
      const updated = [...images, imageData];
      await chrome.storage.local.set({ selectedImages: updated });
      return true;
    }
    return false;
  },

  async removeImage(src) {
    const images = await this.getSelectedImages();
    const updated = images.filter(img => img.src !== src);
    await chrome.storage.local.set({ selectedImages: updated });
  },

  async clearAll() {
    await chrome.storage.local.set({ selectedImages: [] });
  }
};