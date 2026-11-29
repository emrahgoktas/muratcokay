import type { ReactNode } from "react";

import { crossSiteRel, neutralBrandAnchor } from "@muratcokay/content";

export function CrossSiteLink({
  href,
  currentSite,
  className,
  children,
}: {
  href: string;
  currentSite: string;
  className?: string;
  children: ReactNode;
}) {
  const rel = crossSiteRel(href, currentSite);
  const content =
    typeof children === "string" ? neutralBrandAnchor(children, href) : children;

  return (
    <a href={href} rel={rel} className={className}>
      {content}
    </a>
  );
}
