"use client";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="resume-print-btn"
      aria-label="Save as PDF"
    >
      Save as PDF
    </button>
  );
}
