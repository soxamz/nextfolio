import { metaData, socialLinks } from "@/app/lib/config";
import Link from "next/link";
import { FaGithub, FaInstagram, FaLinkedin, FaXTwitter } from "react-icons/fa6";

const YEAR = new Date().getFullYear();
const socials = [
  { label: "GitHub", href: socialLinks.github, Icon: FaGithub },
  { label: "LinkedIn", href: socialLinks.linkedin, Icon: FaLinkedin },
  { label: "Twitter", href: socialLinks.twitter, Icon: FaXTwitter },
  { label: "Instagram", href: socialLinks.instagram, Icon: FaInstagram },
].filter(({ href }) => href);

export default function Footer() {
  return (
    <footer className="w-full py-12 px-4 sm:px-6 lg:px-8 flex flex-col-reverse md:flex-row md:justify-between md:items-center gap-8 bg-surface-lowest border-t border-outline-variant/20">
      <p className="font-mono-tight text-xs text-zinc-500 text-center md:text-left">
        ©{YEAR} {metaData.name.toUpperCase()}. All rights reserved.
      </p>
      {socials.length > 0 && (
        <div className="flex flex-wrap justify-center gap-8">
          {socials.map(({ label, href, Icon }) => (
            <Link
              key={label}
              className="font-mono-tight text-xs text-zinc-500 hover:text-primary transition-all duration-300"
              href={href}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span className="sr-only">{label}</span>
              <Icon className="size-6" aria-hidden="true" />
            </Link>
          ))}
        </div>
      )}
    </footer>
  );
}
