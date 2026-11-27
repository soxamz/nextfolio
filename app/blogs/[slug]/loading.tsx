import { Skeleton } from "@/components/ui/skeleton";

export default function Loading() {
  return (
    <section className="pt-32 pb-24 px-6 md:px-12 min-h-screen">
      <div className="max-w-3xl mx-auto">
        <Skeleton className="h-10 w-5/6 mb-3 bg-surface-highest" />
        <Skeleton className="h-4 w-32 mt-2 mb-8 bg-surface-highest" />
        <div className="space-y-4">
          <Skeleton className="h-4 w-full bg-surface-highest" />
          <Skeleton className="h-4 w-[95%] bg-surface-highest" />
          <Skeleton className="h-4 w-[90%] bg-surface-highest" />
          <Skeleton className="h-7 w-72 bg-surface-highest" />
          <Skeleton className="h-4 w-full bg-surface-highest" />
          <Skeleton className="h-4 w-[92%] bg-surface-highest" />
          <Skeleton className="h-40 w-full bg-surface-highest" />
          <Skeleton className="h-4 w-full bg-surface-highest" />
          <Skeleton className="h-4 w-[91%] bg-surface-highest" />
          <Skeleton className="h-64 w-full bg-surface-highest" />
          <Skeleton className="h-4 w-[97%] bg-surface-highest" />
          <Skeleton className="h-4 w-[90%] bg-surface-highest" />
        </div>
      </div>
    </section>
  );
}
