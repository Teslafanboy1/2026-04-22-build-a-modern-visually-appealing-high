# Quality Handyman Services

A premium, conversion-focused marketing website built with Next.js, Tailwind CSS, and Framer Motion for a local service business in Tampa Bay, Florida.

## Run locally

Dependencies are already installed for this workspace. This project also includes a local Node + npm toolchain because the environment did not have `npm` available globally.

Start the development server with:

```bash
./npmw run dev
```

Useful commands:

```bash
./npmw run dev
./npmw run build
./npmw run start
```

## Square Appointments

The contact page includes a Square Appointments booking card. The button goes through `GET /api/square/book`, which keeps Square credentials on the server and redirects customers to the Square-hosted booking flow.

For the fastest production setup, configure:

```bash
SQUARE_BOOKING_URL="https://square.site/book/YOUR_LOCATION_ID/YOUR_BUSINESS"
```

For API lookup, configure:

```bash
SQUARE_ACCESS_TOKEN="YOUR_SQUARE_ACCESS_TOKEN"
SQUARE_LOCATION_ID="YOUR_SQUARE_LOCATION_ID"
SQUARE_ENVIRONMENT="production"
SQUARE_API_VERSION="2026-01-22"
```

The Square token needs `APPOINTMENTS_BUSINESS_SETTINGS_READ` so the app can retrieve the location booking profile. Configure deposits, prepayment, and no-show protection inside Square Appointments so Square handles the payment policy during booking.
