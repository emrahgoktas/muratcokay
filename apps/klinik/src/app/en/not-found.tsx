import Link from "next/link";

import { buttonVariants } from "@/components/ui/button";
import { enSite } from "@/lib/en/content";

export default function EnglishNotFound() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-24 sm:px-6">
      <p className="text-sm font-semibold tracking-wide text-secondary uppercase">
        404
      </p>
      <h1 className="mt-3 text-4xl font-bold tracking-tight text-primary">
        This English page was not found
      </h1>
      <p className="mt-4 leading-7 text-mutedText">
        The address may have changed. You can return to the English overview or
        open the Turkish site. These pages are for general information only.
      </p>
      <div className="mt-8 flex flex-col gap-3 sm:flex-row">
        <Link href="/en" className={buttonVariants()}>
          English overview
        </Link>
        <Link href="/" className={buttonVariants({ variant: "outline" })}>
          {enSite.turkishSiteLink}
        </Link>
      </div>
    </section>
  );
}
