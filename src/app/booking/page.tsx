import { Suspense } from "react";
import BookingFlow from "@/components/booking-flow";

interface BookingPageProps {
  searchParams: Promise<{ service?: string; package?: string }>;
}

export const metadata = {
  title: "Book Appointment | Dazzling Beauty Salon",
  description: "Reserve your luxury beauty appointment at Dazzling Beauty Salon in Samana, Punjab. Fast, verified OTP booking.",
};

async function BookingContent({ searchParams }: BookingPageProps) {
  const params = await searchParams;
  return <BookingFlow initialServiceId={params.service} initialPackageId={params.package} />;
}

export default function BookingPage(props: BookingPageProps) {
  return (
    <Suspense fallback={<div className="min-h-screen bg-[#faf9f6] flex items-center justify-center">Loading booking system…</div>}>
      <BookingContent searchParams={props.searchParams} />
    </Suspense>
  );
}
