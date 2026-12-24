"use client";

import { useEffect } from "react";

/** Sets document language for the English informational section without forcing the root layout dynamic. */
export function HtmlLang({ lang }: { lang: "en" | "tr" }) {
  useEffect(() => {
    const previous = document.documentElement.lang;
    document.documentElement.lang = lang;
    return () => {
      document.documentElement.lang = previous || "tr";
    };
  }, [lang]);

  return null;
}
