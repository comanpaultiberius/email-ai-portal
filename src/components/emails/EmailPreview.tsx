
import * as React from "react";

export function EmailPreview({ html }: { html: string }) {
  // Uses sandboxed iframe for rendering HTML email to avoid CSS or layout conflicts
  // Responsive height: grow to at least 320px, max 540px, scroll if overflow
  return (
    <div className="w-full h-[400px] min-h-[320px] bg-white">
      <iframe
        srcDoc={html}
        sandbox="allow-same-origin"
        title="Email Content"
        className="w-full h-full border-0 rounded-b"
        style={{ minHeight: 320, maxHeight: 540, background: "white" }}
      />
    </div>
  );
}
