import type { Metadata } from "next";
import { Suspense } from "react";
import { AutoPromotedPassView } from "@/components/tickets";

export const metadata: Metadata = {
  title: "Event Pass — QueuePass",
  description:
    "View your auto-promoted event pass, venue details, and scannable confirmation code.",
};

interface ShowPassPageProps {
  searchParams: Promise<{ code?: string | string[] }>;
}

async function ShowPassContent({ searchParams }: ShowPassPageProps) {
  const params = await searchParams;
  const code = Array.isArray(params.code)
    ? (params.code[0] ?? null)
    : (params.code ?? null);

  return <AutoPromotedPassView code={code} />;
}

export default function ShowPassPage({ searchParams }: ShowPassPageProps) {
  return (
    <Suspense fallback={<AutoPromotedPassView code={null} />}>
      <ShowPassContent searchParams={searchParams} />
    </Suspense>
  );
}
