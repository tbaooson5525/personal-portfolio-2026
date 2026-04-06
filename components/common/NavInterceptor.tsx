"use client";

import { useTransitionRouter } from "next-view-transitions";
import { usePathname } from "next/navigation";
import { useEffect } from "react";

export default function NavInterceptor() {
  const router = useTransitionRouter();
  const pathname = usePathname();

  useEffect(() => {
    const handler = (e: MouseEvent) => {
      // Find the closest anchor from the click target
      const anchor = (e.target as Element).closest("a");
      if (!anchor) return;

      const href = anchor.getAttribute("href");
      if (!href) return;

      const isExternal =
        href.startsWith("http") ||
        href.startsWith("mailto") ||
        href.startsWith("tel") ||
        href.startsWith("blob") ||
        href.startsWith("//");

      if (isExternal) return;

      if (anchor.getAttribute("target") === "_blank") return;

      const normalise = (p: string) =>
        p.length > 1 ? p.replace(/\/$/, "") : p;

      const targetPath = normalise(href.split("?")[0].split("#")[0]);
      const currentPath = normalise(pathname);

      if (targetPath === currentPath) {
        e.preventDefault();
        e.stopPropagation();
        return;
      }

      e.preventDefault();
      router.push(href);
    };

    document.addEventListener("click", handler, true);
    return () => document.removeEventListener("click", handler, true);
  }, [router, pathname]);

  return null;
}
