import type { Metadata } from "next";
import { Suspense } from "react";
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
  const code = Array.isArray(params.code)
    ? (params.code[0] ?? null)
    : (params.code ?? null);

  return <TicketQrView code={code} />;
}

export default function ShowTicketQrPage({
  searchParams,
}: ShowTicketQrPageProps) {
  return (
    <Suspense fallback={<TicketQrView code={null} />}>
      <ShowTicketQrContent searchParams={searchParams} />
    </Suspense>
  );
}
