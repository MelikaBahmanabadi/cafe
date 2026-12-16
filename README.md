# Ember & Oak

A cinematic specialty coffee house website featuring an interactive menu, a cohesive cafe gallery, and an online table-request flow. Warm espresso tones, expressive typography, and subtle motion create a welcoming digital experience.

<img src="docs/images/hero-preview.jpg" alt="Ember & Oak hero section with a cinematic espresso video background" width="560" />

*A frame from the site's animated hero, captured from the running application.*

## Features

- **Cinematic video hero** — looping espresso footage, a poster fallback, layered textures, and scroll-driven depth effects.
- **Interactive cafe menu** — 24 drinks and pastries, category filters, product descriptions, prices, and product photography with consistent white backgrounds.
- **Animated ingredient previews** — “What's inside” controls reveal ingredients with lightweight cup, glass, or plate animations.
- **Modern Our Story section** — a photo-led layout, animated counters, and a cafe timeline.
- **Cafe gallery** — coordinated views of the main hall, espresso bar, lounge, terrace, and reserved occasion tables, with a lightbox viewer.
- **Multi-step table requests** — choose a date, time, party size, and seating area, then provide contact details and an occasion. Requests are validated on the server and saved through Lovable Cloud; the cafe still needs to confirm the booking.
- **Newsletter sign-up** — email validation and server-side subscriber storage.
- **Visit information** — address, opening hours, and an open/closed indicator.
- **Mobile-friendly navigation** — an overlay menu, smooth section navigation, and a back-to-top control.
- **Motion-aware presentation** — scroll reveals and reduced-motion handling for key effects.

## Technology

- React 19 and TypeScript
- TanStack Start and TanStack Router
- Vite and Tailwind CSS v4
- Original HTML, CSS, and JavaScript for the cafe presentation
- Lovable Cloud for reservation and newsletter persistence
- Zod for server-side validation
- Vitest and Testing Library for automated tests

## Run locally

Install [Bun](https://bun.sh), then run:

```sh
git clone https://github.com/MelikaBahmanabadi/cafe.git
cd cafe
bun install
bun run dev
```

Open the local URL printed in your terminal.

Reservation and newsletter storage require a configured server environment and the application tables. A local checkout does not automatically inherit Lovable Cloud credentials. Never commit private keys or customer data. Some media references use Lovable-managed asset paths and need to be made available or replaced with local assets when hosting independently.

## Commands

```sh
bun run dev      # Start the development server
bun run build    # Create a production build
bun run preview  # Preview the production build
bun run test     # Run automated tests
bun run lint     # Check code quality
```

## Project structure

```text
src/site/body.html              Cafe page markup
public/css/                    Cafe styles
public/js/main.js              Menu, gallery, motion, and form interactions
public/assets/                 Local fonts, icons, and images
src/routes/index.tsx           Main page and metadata
src/routes/api/public/         Reservation and newsletter endpoints
src/lib/reservation.ts         Reservation validation rules
docs/images/hero-preview.jpg   README hero screenshot
```

## Development notes

This project is developed with [Lovable](https://lovable.dev). The canonical repository is [MelikaBahmanabadi/cafe](https://github.com/MelikaBahmanabadi/cafe).

Keep server credentials outside browser code. Reservation submissions are requests, not availability-checked confirmations; automatic confirmation emails and a booking-management dashboard are not included in this version.
