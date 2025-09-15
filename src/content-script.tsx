import { createRoot, type Root } from "react-dom/client";
import App from "./App";
import { hideChangeViewButton } from "@utils/hide-change-view-button";
import { forceListView } from "@utils/force-vist-view";

let root: Root | null = null;
let isInitialized = false;
let currentUrl = window.location.href;

// Cleanup everything
function cleanup() {
  if (root) root.unmount();
  root = null;

  const extensionRoot = document.getElementById("extension-root");
  const mainContainer = document.querySelector(".main-container");
  if (extensionRoot) extensionRoot.remove();
  if (mainContainer) mainContainer.remove();

  isInitialized = false;
}

// Determine if we should initialize on this URL
function shouldInitialize() {
  return window.location.href.includes(
    "https://eminus.uv.mx/eminus4/page/course/list",
  );
}

// Initialize extension
function initializeExtension() {
  if (isInitialized || !shouldInitialize()) return;

  const targetContainer = document.querySelector(
    ".d-flex.flex-column.align-items-center.mt-3",
  ) as HTMLElement | null;

  if (!targetContainer) {
    setTimeout(initializeExtension, 500); // Retry if container not ready
    return;
  }

  cleanup();
  isInitialized = true;

  // Adjust target container style
  targetContainer.style.flex = "2";

  // Force list view & hide the change view button
  forceListView();
  hideChangeViewButton();

  // Observe DOM for changes (to keep list view forced)
  const observer = new MutationObserver(() => forceListView());
  observer.observe(document.body, { childList: true, subtree: true });

  // Create main wrapper
  const mainContainer = document.createElement("div");
  mainContainer.className = "main-container";
  Object.assign(mainContainer.style, {
    display: "flex",
    flexDirection: "row",
    gap: "5px",
    visibility: "hidden", // hide until React mounts
  });

  // Insert wrapper before the course list
  targetContainer.parentNode!.insertBefore(mainContainer, targetContainer);
  mainContainer.appendChild(targetContainer);

  // Create React container
  const container = document.createElement("div");
  container.id = "extension-root";
  mainContainer.appendChild(container);

  container.style.flex = "0.9";

  root = createRoot(container);
  root.render(<App />);

  // Reveal all together after React mounts
  requestAnimationFrame(() => {
    mainContainer.style.visibility = "visible";
  });
}

// Watch for URL changes using MutationObserver
const urlObserver = new MutationObserver(() => {
  if (currentUrl !== window.location.href) {
    currentUrl = window.location.href;
    if (shouldInitialize()) {
      initializeExtension();
    } else {
      cleanup();
    }
  }
});
urlObserver.observe(document.body, { childList: true, subtree: true });

// Initialize on page load
if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeExtension);
} else {
  initializeExtension();
}

// Also handle messages from background script
chrome.runtime.onMessage.addListener((message) => {
  if (message.action === "urlChange") {
    if (shouldInitialize()) initializeExtension();
    else cleanup();
  }
});
