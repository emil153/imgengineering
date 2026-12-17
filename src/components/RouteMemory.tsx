"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

declare global {
  interface Window {
    __imgPrevPath?: string;
    __imgCurrPath?: string;
  }
}

/**
 * Remembers the previous page inside the site. Links between pages don't reload the page, so
 * document.referrer keeps pointing at the first page of the visit; the enquiry form uses this instead.
 */
export function RouteMemory() {
  const pathname = usePathname();
  useEffect(() => {
    if (window.__imgCurrPath && window.__imgCurrPath !== pathname) window.__imgPrevPath = window.__imgCurrPath;
    window.__imgCurrPath = pathname;
  }, [pathname]);
  return null;
}
