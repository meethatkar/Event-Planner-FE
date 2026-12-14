import type { Metadata } from "next";
import { Suspense } from "react";
import { getTicketPassDetails } from "@/app/api/_data/attendeeDashboardStore";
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
  const code = Array.isArray(params.code) ? params.code[0] : params.code;
  const pass = getTicketPassDetails({
    code,
    defaultCode: "EVT-2026-4C9B1",
  });

  return <AutoPromotedPassView pass={pass} />;
}

export default function ShowPassPage({ searchParams }: ShowPassPageProps) {
  const fallbackPass = getTicketPassDetails({
    defaultCode: "EVT-2026-4C9B1",
  });

  return (
    <Suspense fallback={<AutoPromotedPassView pass={fallbackPass} />}>
      <ShowPassContent searchParams={searchParams} />
    </Suspense>
  );
}

