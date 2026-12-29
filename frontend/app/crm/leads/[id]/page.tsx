"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { ReviewScreen } from "../../../../components/requirements";

export default function LeadDetail() {
  const { id } = useParams<{id: string}>();
  return <main className="mx-auto max-w-3xl space-y-5 px-5 py-10">
    <Link href="/crm#requirements" className="font-semibold text-blue-700">← Requirements</Link>
    <ReviewScreen key={id} id={id} />
  </main>;
}
