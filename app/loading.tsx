import { Loader2 } from "lucide-react";

export default function Loading() {
  return (
    <div className="min-h-[calc(100vh-4rem)] grid place-content-center">
      <Loader2 className="animate-spin size-8 text-acid-dim mx-auto" />
      <span className="font-mono-tight text-sm text-zinc-500 mt-2">
        LOADING
      </span>
    </div>
  );
}
