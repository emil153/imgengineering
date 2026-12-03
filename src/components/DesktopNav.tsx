"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import type { NavItem } from "@/content/site";

const linkCls =
  "relative py-2 font-medium text-img-grey-dark transition-colors hover:text-img-green-ink aria-[current=page]:text-img-black aria-[current=page]:after:absolute aria-[current=page]:after:inset-x-0 aria-[current=page]:after:-bottom-px aria-[current=page]:after:h-0.5 aria-[current=page]:after:bg-img-green";

/**
 * Submenu (disclosure pattern): opens on hover, on keyboard focus and with the arrow button;
 * Escape closes it and returns focus. The parent link still goes to the overview page.
 */
function NavGroup({ item, active, pathname }: { item: NavItem; active: boolean; pathname: string }) {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLLIElement>(null);
  const btnRef = useRef<HTMLButtonElement>(null);
  const id = `submenu-${item.href.replace(/\W/g, "")}`;

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        btnRef.current?.focus();
      }
    };
    const onDown = (e: PointerEvent) => !ref.current?.contains(e.target as Node) && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onDown);
    };
  }, [open]);

  return (
    <li
      ref={ref}
      className="relative flex items-center gap-1"
      onMouseEnter={() => setOpen(true)}
      onMouseLeave={() => setOpen(false)}
      onBlur={(e) => !ref.current?.contains(e.relatedTarget as Node) && setOpen(false)}
    >
      <Link href={item.href} aria-current={active ? "page" : undefined} className={linkCls}>
        {item.label}
        {item.href === "/oferti/" && <span aria-hidden="true" className="absolute -right-2 top-1 h-1.5 w-1.5 rounded-full bg-img-red" />}
      </Link>
      <button
        ref={btnRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        onClick={() => setOpen((v) => !v)}
        className="ml-1.5 inline-flex h-7 w-6 items-center justify-center text-img-grey-dark transition-colors hover:text-img-black"
      >
        <span className="sr-only">{`${item.label}: подменю`}</span>
        <svg aria-hidden="true" viewBox="0 0 20 20" className={"h-3.5 w-3.5 transition-transform " + (open ? "rotate-180" : "")} fill="none" stroke="currentColor" strokeWidth="2">
          <path d="M5 8l5 5 5-5" />
        </svg>
      </button>
      {/* pt-3 bridges the gap so the pointer can travel into the panel */}
      <div id={id} hidden={!open} className="absolute left-1/2 top-full z-50 w-80 -translate-x-1/2 pt-3">
        <ul className="border border-black/10 bg-white p-2 shadow-[0_24px_48px_-24px_rgb(0_0_0/0.35)]">
          {item.children!.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                aria-current={pathname.startsWith(c.href) ? "page" : undefined}
                className="block px-4 py-3 transition-colors hover:bg-img-green-soft aria-[current=page]:bg-img-green-soft"
              >
                <span className="block text-[15px] font-semibold text-img-black">{c.label}</span>
                {c.note && <span className="mt-0.5 block text-sm text-img-grey-dark">{c.note}</span>}
              </Link>
            </li>
          ))}
          <li className="mt-1 border-t border-black/10">
            <Link href={item.href} className="block px-4 py-3 text-sm font-medium text-img-grey-dark transition-colors hover:text-img-green-ink">
              Всички оферти →
            </Link>
          </li>
        </ul>
      </div>
    </li>
  );
}

/** Desktop primary navigation with active state derived from the current route. */
export function DesktopNav({ items }: { items: NavItem[] }) {
  const pathname = usePathname();
  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <nav aria-label="Основна навигация" className="hidden lg:block">
      <ul className="flex items-center gap-x-5 text-[14px] xl:gap-x-7 xl:text-[15px]">
        {items
          .filter((item) => item.href !== "/")
          .map((item) => {
            const active = isActive(item.href);
            if (item.children?.length) return <NavGroup key={item.href} item={item} active={active} pathname={pathname} />;
            return (
              <li key={item.href}>
                <Link href={item.href} aria-current={active ? "page" : undefined} className={linkCls}>
                  {item.label}
                </Link>
              </li>
            );
          })}
      </ul>
    </nav>
  );
}
