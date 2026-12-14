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
