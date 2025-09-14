export function hideChangeViewButton() {
  const bttn = document.querySelector(
    ".mat-stroked-button.mat-stroked-button-green-inline.g-rounded-4.d-flex.justify-content-center.align-items-center.ng-star-inserted",
  );

  if (bttn instanceof HTMLElement) {
    bttn.style.setProperty("display", "none", "important");
  } else {
    setTimeout(hideChangeViewButton, 500); // retry each 5 secs
  }
}
