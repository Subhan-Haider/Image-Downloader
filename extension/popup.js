document.addEventListener('DOMContentLoaded', async () => {
  const statsEl = document.getElementById('stats');
  const imageGrid = document.getElementById('imageGrid');
  const downloadBtn = document.getElementById('downloadBtn');
  const actionHeader = document.getElementById('actionHeader');
  const selectAllBtn = document.getElementById('selectAllBtn');
  const deselectAllBtn = document.getElementById('deselectAllBtn');
  
  let extractedImages = [];
  let selectedImages = new Set();

  // Get current active tab
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });

  if (!tab || !tab.url || tab.url.startsWith('chrome://') || tab.url.startsWith('edge://')) {
    statsEl.textContent = 'Cannot scan this type of page.';
    return;
  }

  // Inject the content script to extract images
  chrome.scripting.executeScript({
    target: { tabId: tab.id },
    files: ['content.js']
  }, (results) => {
    if (chrome.runtime.lastError) {
      statsEl.textContent = 'Error: ' + chrome.runtime.lastError.message;
      return;
    }

    if (results && results[0] && results[0].result) {
      extractedImages = results[0].result;
      renderImages();
    } else {
      statsEl.textContent = 'Failed to extract images.';
    }
  });

  function renderImages() {
    if (extractedImages.length === 0) {
      statsEl.textContent = 'No images found on this page.';
      imageGrid.innerHTML = '<div class="no-images">No images found</div>';
      return;
    }

    statsEl.textContent = `Found ${extractedImages.length} images`;
    downloadBtn.disabled = false;
    actionHeader.style.display = 'flex';
    imageGrid.innerHTML = '';

    // Select all by default
    extractedImages.forEach((url) => selectedImages.add(url));
    updateDownloadButton();

    extractedImages.forEach((url, index) => {
      const container = document.createElement('div');
      container.className = 'img-container selected';
      
      const img = document.createElement('img');
      img.src = url;
      img.alt = `Image ${index + 1}`;
      img.loading = 'lazy';
      
      // Handle image load error
      img.onerror = () => {
        container.style.display = 'none'; // hide broken images
        selectedImages.delete(url);
        updateDownloadButton();
      };

      container.addEventListener('click', () => {
        if (selectedImages.has(url)) {
          selectedImages.delete(url);
          container.classList.remove('selected');
        } else {
          selectedImages.add(url);
          container.classList.add('selected');
        }
        updateDownloadButton();
      });

      container.appendChild(img);
      imageGrid.appendChild(container);
    });
  }

  function updateDownloadButton() {
    downloadBtn.textContent = `Download ${selectedImages.size} Image${selectedImages.size !== 1 ? 's' : ''}`;
    downloadBtn.disabled = selectedImages.size === 0;
  }

  selectAllBtn.addEventListener('click', () => {
    selectedImages.clear();
    extractedImages.forEach(url => selectedImages.add(url));
    document.querySelectorAll('.img-container').forEach(el => el.classList.add('selected'));
    updateDownloadButton();
  });

  deselectAllBtn.addEventListener('click', () => {
    selectedImages.clear();
    document.querySelectorAll('.img-container').forEach(el => el.classList.remove('selected'));
    updateDownloadButton();
  });

  downloadBtn.addEventListener('click', async () => {
    if (selectedImages.size === 0) return;
    
    downloadBtn.disabled = true;
    downloadBtn.textContent = 'Downloading...';
    
    const imagesToDownload = Array.from(selectedImages);
    
    if (imagesToDownload.length > 5) {
      downloadBtn.textContent = 'Creating ZIP...';
      const zip = new JSZip();
      const folder = zip.folder("ImageScanner");
      
      for (let i = 0; i < imagesToDownload.length; i++) {
        const url = imagesToDownload[i];
        let filename = url.split('/').pop().split('?')[0];
        if (!filename || filename === '') {
          filename = `image_${i + 1}.jpg`;
        }
        
        try {
          const response = await fetch(url);
          const blob = await response.blob();
          folder.file(filename, blob);
        } catch (err) {
          console.error("Failed to fetch image:", url, err);
        }
      }
      
      downloadBtn.textContent = 'Saving ZIP...';
      const content = await zip.generateAsync({ type: "blob" });
      const objectUrl = URL.createObjectURL(content);
      
      chrome.downloads.download({
        url: objectUrl,
        filename: `ImageScanner_Bulk.zip`,
        saveAs: false
      }, () => {
        downloadBtn.textContent = 'Downloaded!';
        setTimeout(() => {
          updateDownloadButton();
          URL.revokeObjectURL(objectUrl);
        }, 2000);
      });
    } else {
      let downloadedCount = 0;
      
      imagesToDownload.forEach((url, index) => {
        let filename = url.split('/').pop().split('?')[0];
        if (!filename || filename === '') {
          filename = `image_${index + 1}.jpg`;
        }
        
        chrome.downloads.download({
          url: url,
          filename: `ImageScanner/${filename}`,
          conflictAction: 'uniquify'
        }, () => {
          downloadedCount++;
          if (downloadedCount === imagesToDownload.length) {
            downloadBtn.textContent = 'Downloaded!';
            setTimeout(() => {
              updateDownloadButton();
            }, 2000);
          }
        });
      });
    }
  });
});
