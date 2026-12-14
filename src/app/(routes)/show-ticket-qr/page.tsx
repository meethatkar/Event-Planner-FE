import type { Metadata } from "next";
import { Suspense } from "react";
import { getTicketPassDetails } from "@/app/api/_data/attendeeDashboardStore";
import { TicketQrView } from "@/components/tickets";

export const metadata: Metadata = {
  title: "Show Ticket / QR — QueuePass",
  description:
    "Present your high-contrast venue entry QR code and confirmation code at the gate.",
};

interface ShowTicketQrPageProps {
  searchParams: Promise<{ code?: string | string[] }>;
}

async function ShowTicketQrContent({ searchParams }: ShowTicketQrPageProps) {
  const params = await searchParams;
  const code = Array.isArray(params.code) ? params.code[0] : params.code;
  const pass = getTicketPassDetails({
    code,
    defaultCode: "EVT-2026-8F4A2",
  });

  return <TicketQrView pass={pass} />;
}

export default function ShowTicketQrPage({
  searchParams,
}: ShowTicketQrPageProps) {
  const fallbackPass = getTicketPassDetails({
    defaultCode: "EVT-2026-8F4A2",
  });

  return (
    <Suspense fallback={<TicketQrView pass={fallbackPass} />}>
      <ShowTicketQrContent searchParams={searchParams} />
    </Suspense>
  );
}

