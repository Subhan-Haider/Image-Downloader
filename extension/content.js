(function() {
  function extractImages() {
    const images = new Set();
    
    // Get all img elements
    const imgElements = document.querySelectorAll('img');
    
    imgElements.forEach(img => {
      // Skip very small rendered images (likely icons or tracking pixels)
      if (img.clientWidth > 0 && img.clientHeight > 0 && (img.clientWidth < 50 || img.clientHeight < 50)) {
        return;
      }

      let bestUrl = null;
      
      // Check lazy-load attributes first, they usually contain the high-res/real image
      const attributesToCheck = [
        'data-src',
        'data-original',
        'data-lazy-src',
        'data-bg'
      ];
      
      for (const attr of attributesToCheck) {
        const val = img.getAttribute(attr);
        if (val) {
          if (val.startsWith('http')) {
            bestUrl = val;
            break;
          } else if (val.startsWith('/')) {
            bestUrl = window.location.origin + val;
            break;
          }
        }
      }

      // Check srcset if no data-src was found
      if (!bestUrl) {
        const srcset = img.getAttribute('srcset') || img.srcset;
        if (srcset) {
          // Grab the last one in srcset as it's usually the highest resolution
          const parts = srcset.split(',');
          if (parts.length > 0) {
            let url = parts[parts.length - 1].trim().split(' ')[0];
            if (url.startsWith('http')) {
              bestUrl = url;
            } else if (url.startsWith('/')) {
              bestUrl = window.location.origin + url;
            }
          }
        }
      }

      // Fallback to standard src
      if (!bestUrl && img.src && img.src.startsWith('http')) {
        bestUrl = img.src;
      }

      if (bestUrl) {
        images.add(bestUrl);
      }
    });
    
    // Check picture sources
    const sourceElements = document.querySelectorAll('picture source');
    sourceElements.forEach(source => {
      const srcset = source.getAttribute('srcset');
      if (srcset) {
        const parts = srcset.split(',');
        if (parts.length > 0) {
          let url = parts[parts.length - 1].trim().split(' ')[0];
          if (url && url.startsWith('http')) {
            images.add(url);
          } else if (url && url.startsWith('/')) {
            images.add(window.location.origin + url);
          }
        }
      }
    });
    
    return Array.from(images);
  }

  return extractImages();
})();
