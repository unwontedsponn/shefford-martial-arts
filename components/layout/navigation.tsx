"use client";

import { useRef } from "react";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useSelectedLayoutSegment } from "next/navigation";
import { Brand } from "../ui/brand";

const items = [
  { label: "Home", href: "/" },
  { label: "Disciplines", href: "/disciplines" },
  { label: "Clubs", href: "/clubs" },
  { label: "Timetable", href: "/timetable" },
  { label: "Getting started", href: "/getting-started" },
];

export function SiteHeader() {
  const segment = useSelectedLayoutSegment();
  const current = segment ? "/" + segment : "/";
  const menu = useRef<HTMLDetailsElement>(null);
  const links = items.map(({ label, href }) => (
    <Link
      key={href}
      href={href}
      aria-current={current === href ? "page" : undefined}
      onClick={() => {
        if (menu.current) menu.current.open = false;
      }}
    >
      {label}
    </Link>
  ));
  return (
    <header className="masthead wrap">
      <Link href="/" aria-label="Shefford & Clifton Martial Arts home">
        <Brand />
      </Link>
      <nav className="desktop" aria-label="Main">
        {links}
      </nav>
      <details
        ref={menu}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget))
            event.currentTarget.open = false;
        }}
        onKeyDown={(event) => {
          if (event.key === "Escape") {
            event.currentTarget.open = false;
            event.currentTarget.querySelector("summary")?.focus();
          }
        }}
      >
        <summary>
          Menu <Menu aria-hidden />
          <X aria-hidden />
        </summary>
        <nav aria-label="Main">{links}</nav>
      </details>
    </header>
  );
}
