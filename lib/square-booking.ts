export type SquareBookingResolution = {
  bookingUrl: string | null;
  source: "square-api" | "direct-url" | "missing-config" | "api-error" | "offline";
  message: string;
};

type SquareLocationBookingProfileResponse = {
  location_booking_profile?: {
    location_id?: string;
    online_booking_enabled?: boolean;
    booking_site_url?: string;
  };
  errors?: Array<{
    code?: string;
    detail?: string;
  }>;
};

const DEFAULT_SQUARE_API_VERSION = "2026-01-22";

function getDirectBookingUrl() {
  return normalizeBookingUrl(process.env.SQUARE_BOOKING_URL || process.env.NEXT_PUBLIC_SQUARE_BOOKING_URL);
}

function getSquareApiBaseUrl() {
  return process.env.SQUARE_ENVIRONMENT?.toLowerCase() === "sandbox"
    ? "https://connect.squareupsandbox.com"
    : "https://connect.squareup.com";
}

function normalizeBookingUrl(value?: string) {
  if (!value) {
    return null;
  }

  try {
    const url = new URL(value);

    if (url.protocol !== "https:") {
      return null;
    }

    return url.toString();
  } catch {
    return null;
  }
}

export function hasSquareBookingConfig() {
  return Boolean(getDirectBookingUrl() || (process.env.SQUARE_ACCESS_TOKEN && process.env.SQUARE_LOCATION_ID));
}

export function getSquareBookingEntryHref() {
  return hasSquareBookingConfig() ? "/api/square/book" : "#contact-form";
}

export async function resolveSquareBookingUrl(): Promise<SquareBookingResolution> {
  const directBookingUrl = getDirectBookingUrl();
  const accessToken = process.env.SQUARE_ACCESS_TOKEN;
  const locationId = process.env.SQUARE_LOCATION_ID;

  if (accessToken && locationId) {
    try {
      const response = await fetch(
        `${getSquareApiBaseUrl()}/v2/bookings/location-booking-profiles/${encodeURIComponent(locationId)}`,
        {
          headers: {
            Authorization: `Bearer ${accessToken}`,
            "Content-Type": "application/json",
            "Square-Version": process.env.SQUARE_API_VERSION || DEFAULT_SQUARE_API_VERSION,
          },
          next: { revalidate: 300 },
        },
      );

      const data = (await response.json()) as SquareLocationBookingProfileResponse;

      if (!response.ok) {
        return {
          bookingUrl: directBookingUrl,
          source: directBookingUrl ? "direct-url" : "api-error",
          message:
            data.errors?.[0]?.detail ||
            "Square could not return the booking profile. Check the access token, location ID, and permissions.",
        };
      }

      const profile = data.location_booking_profile;
      const apiBookingUrl = normalizeBookingUrl(profile?.booking_site_url);

      if (profile?.online_booking_enabled && apiBookingUrl) {
        return {
          bookingUrl: apiBookingUrl,
          source: "square-api",
          message: "Square booking profile resolved from the configured location.",
        };
      }

      return {
        bookingUrl: directBookingUrl,
        source: directBookingUrl ? "direct-url" : "api-error",
        message: "Square online booking is not enabled for this location or no booking URL was returned.",
      };
    } catch {
      return {
        bookingUrl: directBookingUrl,
        source: directBookingUrl ? "direct-url" : "offline",
        message: "Square could not be reached. Falling back to the direct booking URL if one is configured.",
      };
    }
  }

  if (directBookingUrl) {
    return {
      bookingUrl: directBookingUrl,
      source: "direct-url",
      message: "Square booking URL resolved from environment configuration.",
    };
  }

  return {
    bookingUrl: null,
    source: "missing-config",
    message: "Add SQUARE_BOOKING_URL or SQUARE_ACCESS_TOKEN plus SQUARE_LOCATION_ID to enable Square booking.",
  };
}
