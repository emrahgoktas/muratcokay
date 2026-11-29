import Link from "next/link";

import { doctor, formatReviewDate } from "@muratcokay/content";

export function HealthReviewNotice({
  updatedOn,
  contactHref = "/iletisim",
}: {
  updatedOn: string;
  contactHref?: string;
}) {
  return (
    <p className="mt-4 text-sm leading-6 text-mutedText">
      <strong>Son güncelleme:</strong>{" "}
      <time dateTime={updatedOn}>{formatReviewDate(updatedOn)}</time>
      {" · "}
      <strong>Editör:</strong> {doctor.name}, {doctor.jobTitle}
      {" · "}
      <Link href={contactHref} className="font-semibold text-primary hover:underline">
        Editör iletişim
      </Link>
    </p>
  );
}
