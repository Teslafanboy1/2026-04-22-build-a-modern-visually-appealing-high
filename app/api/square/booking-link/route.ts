import { NextResponse } from "next/server";

import { resolveSquareBookingUrl } from "@/lib/square-booking";

export const dynamic = "force-dynamic";

export async function GET() {
  const squareBooking = await resolveSquareBookingUrl();

  return NextResponse.json(
    {
      configured: Boolean(squareBooking.bookingUrl),
      bookingUrl: squareBooking.bookingUrl,
      source: squareBooking.source,
      message: squareBooking.message,
    },
    { status: squareBooking.bookingUrl ? 200 : 503 },
  );
}
