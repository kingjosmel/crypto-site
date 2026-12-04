"use client";

export default function GlobalError({
  reset,
}: {
  error?: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#faf9f6] flex items-center justify-center p-6 font-sans text-neutral-900">
        <div className="max-w-md w-full bg-white border border-[#ece8e1] p-8 text-center rounded-xs shadow-xs">
          <h2 className="text-xl font-serif font-medium mb-3">Something went wrong</h2>
          <p className="text-sm text-neutral-500 mb-6">
            An unexpected error occurred while processing this page.
          </p>
          <button
            type="button"
            onClick={() => reset()}
            className="px-6 py-2.5 bg-neutral-950 text-white text-xs uppercase tracking-wider font-semibold rounded-xs hover:bg-neutral-800 transition-colors"
          >
            Try again
          </button>
        </div>
      </body>
    </html>
  );
}
