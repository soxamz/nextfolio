"use client";

import { useEffect } from "react";

export default function Error({
  error,
  reset,
}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="pt-32 pb-24 px-6 md:px-12 min-h-screen flex flex-col items-center justify-center">
      <h1 className="font-headline font-black text-4xl uppercase mb-4 text-primary">
        ERROR
      </h1>
      <p className="font-mono-tight text-zinc-500 text-sm mb-8">
        SOMETHING WENT WRONG — MAYBE TRY REFRESHING?
      </p>
      <button
        onClick={() => reset()}
        className="bg-primary text-primary-foreground px-6 py-2 font-headline uppercase tracking-widest text-sm font-bold hover:bg-acid-dim transition-all"
      >
        RETRY
      </button>
    </div>
  );
}
