import { NextResponse, type NextRequest } from "next/server";

import { resolveSquareBookingUrl } from "@/lib/square-booking";

export const dynamic = "force-dynamic";

export async function GET(request: NextRequest) {
  const squareBooking = await resolveSquareBookingUrl();

  if (squareBooking.bookingUrl) {
    return NextResponse.redirect(squareBooking.bookingUrl, 307);
  }

  const fallbackUrl = new URL("/contact", request.url);
  fallbackUrl.searchParams.set("booking", squareBooking.source);
  fallbackUrl.hash = "contact-form";

  return NextResponse.redirect(fallbackUrl, 307);
}
