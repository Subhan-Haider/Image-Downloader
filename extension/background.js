chrome.runtime.onInstalled.addListener(() => {
  chrome.contextMenus.create({
    id: "downloadImageContext",
    title: "Download Image (Scanner)",
    contexts: ["image"]
  });
});

chrome.contextMenus.onClicked.addListener((info, tab) => {
  if (info.menuItemId === "downloadImageContext" && info.srcUrl) {
    const url = info.srcUrl;
    let filename = url.split('/').pop().split('?')[0];
    if (!filename || filename === '') {
      filename = `downloaded_image.jpg`;
    }
    
    chrome.downloads.download({
      url: url,
      filename: `ImageScanner/${filename}`,
      conflictAction: 'uniquify'
    });
  }
});
