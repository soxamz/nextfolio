"use client";

import * as React from "react";
import {
  CursorProvider,
  Cursor,
  CursorFollow,
} from "@/components/animate-ui/primitives/animate/cursor";

export function GlobalCursor({
  children,
}: {
  readonly children: React.ReactNode;
}) {
  const [isPointerFine, setIsPointerFine] = React.useState(false);

  React.useEffect(() => {
    const mq = globalThis.matchMedia("(pointer: fine)");
    setIsPointerFine(mq.matches);
    const handler = (e: MediaQueryListEvent) => setIsPointerFine(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  if (!isPointerFine) return <>{children}</>;

  return (
    <CursorProvider global>
      {children}
      <Cursor>
        <div className="size-3 rounded-full bg-[#baf600]" />
      </Cursor>
      <CursorFollow
        side="bottom"
        sideOffset={15}
        align="end"
        alignOffset={5}
        transition={{ stiffness: 400, damping: 40, bounce: 0 }}
      >
        <div className="size-8 rounded-full border border-[#baf600]/50" />
      </CursorFollow>
    </CursorProvider>
  );
}
