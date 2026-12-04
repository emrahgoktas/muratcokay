import type { ReactNode } from "react";

import { crossSiteRel, neutralBrandAnchor } from "@muratcokay/content";

export function CrossSiteLink({
  href,
  currentSite,
  className,
  children,
  literal = false,
}: {
  href: string;
  currentSite: string;
  className?: string;
  children: ReactNode;
  /** true: görünen metin olduğu gibi kalır (hedef H1). */
  literal?: boolean;
}) {
  const rel = crossSiteRel(href, currentSite);
  const content =
    !literal && typeof children === "string"
      ? neutralBrandAnchor(children, href)
      : children;

  return (
    <a href={href} rel={rel} className={className}>
      {content}
    </a>
  );
}
