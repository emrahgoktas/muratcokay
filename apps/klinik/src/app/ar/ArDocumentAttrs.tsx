"use client";

import { useEffect } from "react";

/**
 * Sets html lang/dir for the Arabic section without changing the shared root layout.
 * Restores Turkish defaults on leave.
 */
export function ArDocumentAttrs() {
  useEffect(() => {
    const root = document.documentElement;
    const previousLang = root.lang;
    const previousDir = root.getAttribute("dir");

    root.lang = "ar";
    root.setAttribute("dir", "rtl");

    return () => {
      root.lang = previousLang || "tr";
      if (previousDir) {
        root.setAttribute("dir", previousDir);
      } else {
        root.removeAttribute("dir");
      }
    };
  }, []);

  return null;
}
