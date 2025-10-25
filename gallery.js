(async function() {
const gallery = document.getElementById('gallery');
const clearBtn = document.getElementById('clear');


const { extractedImages } = await chrome.storage.local.get('extractedImages');
const imgs = extractedImages || [];


if (!imgs.length) {
gallery.innerHTML = '<p>No images found. Use the extension popup to extract images.</p>';
return;
}


imgs.forEach((src, i) => {
const wrap = document.createElement('div');
wrap.className = 'thumb';


const a = document.createElement('a');
a.href = src;
a.target = '_blank';
a.rel = 'noopener noreferrer';


const img = document.createElement('img');
img.src = src;
img.alt = `Image ${i + 1}`;
img.loading = 'lazy';


a.appendChild(img);
wrap.appendChild(a);
gallery.appendChild(wrap);
});


clearBtn.addEventListener('click', async () => {
await chrome.storage.local.remove('extractedImages');
gallery.innerHTML = '<p>Cleared.</p>';
});
})();