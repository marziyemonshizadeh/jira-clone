"use client";

export default function BoardError({ reset }: { reset: () => void }) {
  return (
    <div className="space-y-3 p-6" role="alert">
      <p>Unable to load your board.</p>
      <button
        className="rounded border px-4 py-2 focus-visible:outline-2"
        onClick={reset}
      >
        Try again
      </button>
    </div>
  );
}
