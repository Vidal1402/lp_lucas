"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { navLinks } from "@/content/site";
import { isActivePath } from "@/lib/nav";

export function FooterNav() {
  const pathname = usePathname();
  return [{ label: "Início", href: "/" }, ...navLinks].map((link) => {
    const active = isActivePath(pathname, link.href);
    return (
      <li key={link.href}>
        <Link
          href={link.href}
          aria-current={active ? "page" : undefined}
          className={`transition-colors hover:text-white ${active ? "text-white" : ""}`}
        >
          {link.label}
        </Link>
      </li>
    );
  });
}

const legalLinks = [
  { label: "Política de privacidade", href: "/privacidade" },
  { label: "Termos de uso", href: "/termos" },
];

export function FooterLegalNav() {
  const pathname = usePathname();
  return (
    <div className="flex gap-6 text-white/80">
      {legalLinks.map((link) => {
        const active = isActivePath(pathname, link.href);
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={`transition-colors hover:text-white ${active ? "text-white" : ""}`}
          >
            {link.label}
          </Link>
        );
      })}
    </div>
  );
}
