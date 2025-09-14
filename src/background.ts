let timeoutId: ReturnType<typeof setTimeout> | null = null;

function handleUrlChange(
  tabId: number,
  changeInfo: chrome.tabs.OnUpdatedInfo,
  tab: chrome.tabs.Tab,
): void {
  // const targetUrl = "https://eminus.uv.mx/eminus4/page/course/list";

  // Detectar tanto llegadas como salidas de la URL objetivo
  if (changeInfo.url) {
    console.log("URL change detected:", changeInfo.url);
    scheduleAction(tabId, 1000); // Más delay para SPAs
  } else if (changeInfo.status === "complete" && tab.url) {
    console.log("Page complete:", tab.url);
    scheduleAction(tabId, 500);
  }
}

function scheduleAction(tabId: number, delay: number = 500): void {
  if (timeoutId) {
    clearTimeout(timeoutId);
  }

  timeoutId = setTimeout(() => {
    performAction(tabId);
    timeoutId = null;
  }, delay);
}

function performAction(tabId: number): void {
  chrome.tabs.sendMessage(tabId, { action: "urlChange" }).catch(() => {
    // Reintentar con más delay
    setTimeout(() => {
      chrome.tabs.sendMessage(tabId, { action: "urlChange" }).catch(() => {
        console.log("Failed to send message to content script");
      });
    }, 2000);
  });
}

chrome.tabs.onUpdated.addListener(handleUrlChange);

chrome.tabs.onActivated.addListener(async (activeInfo) => {
  try {
    const tab = await chrome.tabs.get(activeInfo.tabId);
    if (tab.url) {
      scheduleAction(activeInfo.tabId, 500);
    }
  } catch (error) {
    console.error(error);
  }
});
