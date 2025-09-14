export function forceListView() {
  const hasMatCard = document.querySelector(
    ".CourseList.col-12.d-flex.p-3.mb-3.mat-card.ng-star-inserted",
  );
  const toggleBtn = document.querySelector(
    ".mat-stroked-button.mat-stroked-button-green-inline.g-rounded-4.d-flex.justify-content-center.align-items-center.ng-star-inserted",
  );

  if (!hasMatCard && toggleBtn instanceof HTMLElement) {
    toggleBtn.click();
  }
}
