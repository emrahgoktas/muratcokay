import type { ArJsonLdSchema } from "@/lib/ar/schema";

export function ArJsonLd({ data }: { data: ArJsonLdSchema }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(data).replace(/</g, "\\u003c"),
      }}
    />
  );
}
