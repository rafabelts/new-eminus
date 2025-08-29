import { createRoot } from "react-dom/client";

import App from "./App";
import { hideChangeViewButton } from "@utils/hideChangeViewButton";
import { forceListView } from "@utils/forceListView";

const targetContainer = document.querySelector(
  ".d-flex.flex-column.align-items-center.mt-3",
);

if (targetContainer instanceof HTMLElement) {
  Object.assign(targetContainer.style, {
    flex: "2",
  });
}

if (targetContainer) {
  // observes body for DOM changes
  const observer = new MutationObserver(() => {
    forceListView();
  });

  // observes for changes
  observer.observe(document.body, {
    childList: true,
    subtree: true,
  });

  // run inmediatly on load as well
  window.addEventListener("load", () => {
    forceListView();
  });

  hideChangeViewButton();

  const mainContainer = document.createElement("div");
  mainContainer.classList.add("main-container");

  targetContainer.parentNode!.insertBefore(mainContainer, targetContainer);
  mainContainer.appendChild(targetContainer);

  Object.assign(mainContainer.style, {
    display: "flex",
    flexDirection: "row",
    gap: "5px",
  });

  const container = document.createElement("div");
  container.id = "extension-root";
  document.body.appendChild(container);

  mainContainer.appendChild(container);

  const root = createRoot(container);
  root.render(<App />);
}
