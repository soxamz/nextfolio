import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "404",
  description: "Error 404",
};

export default function NotFound() {
  return (
    <section className="pt-32 pb-24 px-6 md:px-12 min-h-screen flex flex-col items-center justify-center">
      <h1 className="font-headline font-black text-6xl uppercase mb-4 text-primary">
        404
      </h1>
      <p className="font-mono-tight text-zinc-500 text-sm">PAGE NOT FOUND</p>
    </section>
  );
}
