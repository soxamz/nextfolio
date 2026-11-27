import Link from "next/link";
import { emailLink, freelanceEnabled, metaData } from "../lib/config";

const navItems = {
  "/projects": { name: "Projects" },
  "/blogs": { name: "Blogs" },
};

export function Navbar() {
  const contactHref = freelanceEnabled ? "/freelance" : emailLink;

  return (
    <nav
      aria-label="Main navigation"
      className="md:grid md:grid-cols-3 sticky top-0 w-full z-50 flex justify-between items-center px-4 sm:px-6 lg:px-8 py-6 bg-surface/95 backdrop-blur-sm"
    >
      <div className="hidden md:flex gap-10">
        {Object.entries(navItems).map(([path, { name }]) => (
          <Link
            key={path}
            href={path}
            className="text-zinc-400 hover:text-primary transition-colors duration-200 font-headline uppercase tracking-widest text-sm"
          >
            {name}
          </Link>
        ))}
      </div>
      <Link
        href="/"
        className="font-light font-mono text-2xl text-primary uppercase flex md:justify-center"
      >
        {metaData.title}
      </Link>
      {contactHref && (
        <Link
          href={contactHref}
          className="bg-primary text-primary-foreground px-6 py-2 font-headline uppercase tracking-widest text-sm font-bold hover:bg-acid-dim transition-all w-fit ml-auto"
        >
          {freelanceEnabled ? "Hire me" : "Contact"}
        </Link>
      )}
    </nav>
  );
}
