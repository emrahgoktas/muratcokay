import { ArrowRight } from "lucide-react";
import Link from "next/link";

import { homeTopicBlocks } from "@/lib/content";

export function HomeTopicBlocks() {
  return (
    <section
      aria-labelledby="home-topic-blocks-title"
      className="bg-gradient-to-b from-white/40 to-white/70 py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-sm font-semibold tracking-wide text-secondary uppercase">
          Bilgilendirme notları
        </p>
        <p
          id="home-topic-blocks-title"
          className="mt-2 max-w-2xl text-sm leading-6 text-mutedText"
        >
          Ana başlıkların tanımı ve sınırı. Tanı veya sonuç vaadi yoktur.
        </p>
        <div className="mt-10 grid gap-8 md:grid-cols-3">
          {homeTopicBlocks.map((block) => (
            <article key={block.href} className="flex min-w-0 flex-col">
              <h2 className="font-serif text-xl font-medium tracking-tight text-primary">
                {block.title}
              </h2>
              <p className="mt-3 flex-1 text-sm leading-7 text-mutedText">
                {block.summary}
              </p>
              <Link
                href={block.href}
                className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-secondary"
              >
                {block.anchor}
                <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
