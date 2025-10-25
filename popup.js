const btn = document.getElementById('extract');
const countEl = document.getElementById('count');

btn.addEventListener('click', async () => {
  countEl.textContent = 'Collecting...';

  try {
    // Get current active tab
    const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
    if (!tab || !tab.id) {
      countEl.textContent = 'No active tab.';
      return;
    }

    // Inject function into the tab and collect image URLs
    const results = await chrome.scripting.executeScript({
      target: { tabId: tab.id },
      func: collectImagesFromPage
    });

    const imgs = (results && results[0] && results[0].result) || [];

    if (!imgs.length) {
      countEl.textContent = 'No images found.';
      return;
    }

    // Save image URLs to Chrome storage
    await chrome.storage.local.set({ extractedImages: imgs });

    countEl.textContent = `Found ${imgs.length} image(s). Opening gallery...`;

    // Open gallery.html in a new tab
    const url = chrome.runtime.getURL('gallery.html');
    await chrome.tabs.create({ url });
  } catch (err) {
    console.error(err);
    countEl.textContent = 'Error: ' + (err.message || err);
  }
});

// Function runs in the page context to collect image URLs
function collectImagesFromPage() {
  try {
    const urls = new Set();

    // Collect <img> tags
    document.querySelectorAll('img').forEach(img => {
      let src = img.currentSrc || img.src;
      if (src) urls.add(src);
    });

    // Extract URLs from background images
    function extractBackgroundImage(url) {
      if (!url) return null;
      const m = /url\\([\"']?([^\"')]+)[\"']?\\)/.exec(url);
      return m ? m[1] : null;
    }

    // Scan elements for inline and computed background images
    document.querySelectorAll('*').forEach(el => {
      if (el.style && el.style.backgroundImage) {
        const bg = extractBackgroundImage(el.style.backgroundImage);
        if (bg) urls.add(bg);
      }
      try {
        const cs = window.getComputedStyle(el);
        if (cs && cs.backgroundImage && cs.backgroundImage !== 'none') {
          const bg = extractBackgroundImage(cs.backgroundImage);
          if (bg) urls.add(bg);
        }
      } catch (e) {
        // Ignore errors
      }
    });

    // Return cleaned array
    return Array.from(urls).map(u => u.trim()).filter(Boolean);
  } catch (e) {
    return [];
  }
}